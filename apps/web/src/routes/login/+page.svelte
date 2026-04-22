<script lang="ts">
import { goto, invalidateAll } from "$app/navigation";
import { page } from "$app/state";
import { getSupabaseBrowserClient } from "$lib/supabase/client";

let email = $state("");
let password = $state("");
let loading = $state(false);
let errorMessage = $state<string | null>(null);

const redirectAfterLogin = $derived.by(() => {
  const raw = page.url.searchParams.get("redirect");
  if (raw?.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/learn";
});

const urlError = $derived(page.url.searchParams.get("error"));

async function handleLogin(event: SubmitEvent) {
  event.preventDefault();
  loading = true;
  errorMessage = null;

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    errorMessage = error.message;
    loading = false;
    return;
  }

  // Обновляем серверные load-функции (в т.ч. root layout с user)
  await invalidateAll();
  await goto(redirectAfterLogin);
  loading = false;
}

/**
 * OAuth: redirectTo должен быть полным URL и совпадать с whitelist в Supabase Dashboard.
 */
async function handleOAuth(provider: "google" | "github") {
  errorMessage = null;
  const supabase = getSupabaseBrowserClient();
  const next = encodeURIComponent(redirectAfterLogin);
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${page.url.origin}/auth/callback?next=${next}`,
    },
  });
  if (error) errorMessage = error.message;
  else if (data.url) {
    window.location.assign(data.url);
  }
}
</script>

<svelte:head> <title>Вход — Месторождение жестов</title> </svelte:head>

<section class="auth-page container">
  <div class="auth-card surface">
    <a class="auth-card__close" href="/" aria-label="Закрыть окно входа">✕</a>
    <h1 class="auth-card__title">Вход</h1>

    {#if urlError === "auth_failed"}
      <p class="auth-card__banner" role="alert">
        Не удалось завершить вход. Попробуйте снова или выберите другой способ.
      </p>
    {/if}

    {#if errorMessage}
      <p class="auth-card__error" role="alert">{errorMessage}</p>
    {/if}

    <form class="auth-form" onsubmit={handleLogin}>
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
          autocomplete="current-password"
          bind:value={password}
          required
          disabled={loading}
        >
      </label>
      <button type="submit" class="auth-form__submit" disabled={loading}>
        {loading ? "Входим…" : "Войти"}
      </button>
    </form>

    <div class="auth-card__oauth">
      <div class="auth-card__oauth-buttons">
        <button
          type="button"
          class="auth-oauth-btn"
          disabled={loading}
          onclick={() => handleOAuth("google")}
        >
          Google
        </button>
        <button
          type="button"
          class="auth-oauth-btn"
          disabled={loading}
          onclick={() => handleOAuth("github")}
        >
          GitHub
        </button>
      </div>
    </div>

    <p class="auth-card__footer">
      Нет аккаунта?
      <a href="/register?redirect={encodeURIComponent(redirectAfterLogin)}"
        >Зарегистрироваться</a
      >
    </p>
  </div>
</section>

<style>
.auth-page {
  position: fixed;
  inset: 0;
  z-index: 95;
  display: grid;
  place-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(13, 25, 41, 0.45);
  backdrop-filter: blur(10px);
}

.auth-card {
  position: relative;
  width: min(540px, calc(100vw - 2rem));
  max-height: calc(100vh - 2rem);
  overflow: auto;
  padding: 1.75rem 1.5rem;
  border-radius: 1.2rem;
  display: grid;
  gap: 0.95rem;
  background: #fff;
  border: none;
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.42),
    inset 0 -10px 24px rgba(180, 210, 255, 0.12),
    0 16px 36px rgba(12, 30, 55, 0.28);
}

.auth-card::before {
  content: "";
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(130% 80% at 10% -10%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 60%),
    linear-gradient(140deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.02) 55%);
}

.auth-card > * {
  position: relative;
  z-index: 1;
}

.auth-card__close {
  position: absolute;
  top: 0.75rem;
  right: 0.8rem;
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  text-decoration: none;
  color: #2b3f5e;
  background: #fff;
  border: none;
}

.auth-card__title {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 1.85rem);
}

.auth-card__banner {
  margin: 0;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  background: rgba(0, 123, 255, 0.12);
  color: var(--brand-blue-deep);
  font-size: 0.9rem;
}

.auth-card__error {
  margin: 0;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  background: rgba(220, 53, 69, 0.1);
  color: #b02a37;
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
  border: none;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.12);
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

.auth-card__oauth {
  display: grid;
  gap: 0.5rem;
  padding-top: 0.25rem;
}

.auth-card__oauth-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.auth-oauth-btn {
  flex: 1;
  min-width: 7rem;
  padding: 0.55rem 0.85rem;
  border-radius: 0.75rem;
  border: none;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.12);
  font-weight: 600;
  cursor: pointer;
}

.auth-oauth-btn:disabled {
  opacity: 0.6;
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

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .auth-card {
    background: #fff;
  }
  .auth-card::before {
    display: none;
  }
}
</style>
