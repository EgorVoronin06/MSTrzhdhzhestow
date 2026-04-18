<script lang="ts">
import { goto, invalidateAll } from "$app/navigation";
import { page } from "$app/state";
import { getSupabaseBrowserClient } from "$lib/supabase/client";

let email = $state("");
let password = $state("");
let fullName = $state("");
let username = $state("");
let loading = $state(false);
let errorMessage = $state<string | null>(null);
let infoMessage = $state<string | null>(null);

const redirectAfterRegister = $derived.by(() => {
  const raw = page.url.searchParams.get("redirect");
  if (raw?.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/learn";
});

async function handleRegister(event: SubmitEvent) {
  event.preventDefault();
  loading = true;
  errorMessage = null;
  infoMessage = null;

  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        full_name: fullName.trim() || undefined,
        username: username.trim() || undefined,
      },
    },
  });

  if (error) {
    errorMessage = error.message;
    loading = false;
    return;
  }

  // При включённом подтверждении email сессии может не быть — профиль всё равно создаст триггер после подтверждения.
  if (data.session) {
    await invalidateAll();
    await goto(redirectAfterRegister);
  } else {
    infoMessage =
      "Аккаунт создан. Если в проекте включено подтверждение email, проверьте почту и перейдите по ссылке, затем войдите.";
  }

  loading = false;
}
</script>

<svelte:head> <title>Регистрация — Месторождение жестов</title> </svelte:head>

<section class="auth-page container">
  <div class="auth-card surface">
    <h1 class="auth-card__title">Регистрация</h1>
    <p class="auth-card__lead">
      Создайте учётную запись, чтобы сохранять прогресс и открывать курсы под
      своим именем.
    </p>

    {#if errorMessage}
      <p class="auth-card__error" role="alert">{errorMessage}</p>
    {/if}
    {#if infoMessage}
      <p class="auth-card__info" role="status">{infoMessage}</p>
    {/if}

    <form class="auth-form" onsubmit={handleRegister}>
      <label class="auth-form__field">
        <span>Электронная почта</span>
        <input
          type="email"
          name="email"
          autocomplete="email"
          bind:value={email}
          required
          disabled={loading}
        >
      </label>
      <label class="auth-form__field">
        <span>Пароль</span>
        <input
          type="password"
          name="password"
          autocomplete="new-password"
          bind:value={password}
          required
          minlength="6"
          disabled={loading}
        >
      </label>
      <label class="auth-form__field">
        <span>Имя (необязательно)</span>
        <input
          type="text"
          name="full_name"
          autocomplete="name"
          bind:value={fullName}
          disabled={loading}
        >
      </label>
      <label class="auth-form__field">
        <span>Имя пользователя (необязательно)</span>
        <input
          type="text"
          name="username"
          autocomplete="username"
          bind:value={username}
          disabled={loading}
        >
      </label>
      <button type="submit" class="auth-form__submit" disabled={loading}>
        {loading ? "Создаём…" : "Зарегистрироваться"}
      </button>
    </form>

    <p class="auth-card__footer">
      Уже есть аккаунт?
      <a href="/login?redirect={encodeURIComponent(redirectAfterRegister)}"
        >Войти</a
      >
    </p>
  </div>
</section>

<style>
.auth-page {
  display: flex;
  justify-content: center;
  padding: 2.5rem 1rem 3rem;
}

.auth-card {
  width: min(440px, 100%);
  padding: 1.75rem 1.5rem;
  border-radius: 1.25rem;
  display: grid;
  gap: 1rem;
}

.auth-card__title {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 1.85rem);
}

.auth-card__lead {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.45;
}

.auth-card__error {
  margin: 0;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  background: rgba(220, 53, 69, 0.1);
  color: #b02a37;
  font-size: 0.9rem;
}

.auth-card__info {
  margin: 0;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  background: rgba(25, 135, 84, 0.1);
  color: #146c43;
  font-size: 0.9rem;
}

.auth-form {
  display: grid;
  gap: 0.85rem;
}

.auth-form__field {
  display: grid;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
}

.auth-form__field input {
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  font-size: 1rem;
}

.auth-form__submit {
  margin-top: 0.25rem;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 999px;
  background: var(--brand-blue);
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}

.auth-form__submit:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.auth-card__footer {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.auth-card__footer a {
  font-weight: 700;
  color: var(--brand-blue-deep);
}
</style>
