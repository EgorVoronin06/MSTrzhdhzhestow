<script lang="ts">
import AuthStepper from "$lib/components/auth/AuthStepper.svelte";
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
let stepError = $state<string | null>(null);
let registerStep = $state(1);

const redirectAfterRegister = $derived.by(() => {
  const raw = page.url.searchParams.get("redirect");
  if (raw?.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/learn";
});

async function handleRegister(event: SubmitEvent) {
  event.preventDefault();
  await registerAccount();
}

async function registerAccount() {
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

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function validateRegisterStep(step: number): Promise<boolean> {
  stepError = null;
  if (step !== 1) return true;

  const trimmedEmail = email.trim();
  if (!isValidEmail(trimmedEmail)) {
    stepError = "Укажите корректную электронную почту.";
    return false;
  }
  if (password.length < 6) {
    stepError = "Пароль должен содержать минимум 6 символов.";
    return false;
  }
  return true;
}

async function completeRegisterFlow() {
  await registerAccount();
}
</script>

<svelte:head> <title>Регистрация — Месторождение жестов</title> </svelte:head>

<section class="auth-page container">
  <div class="auth-card surface">
    <a class="auth-card__close" href="/" aria-label="Закрыть окно регистрации">✕</a>
    <h1 class="auth-card__title">Регистрация</h1>

    {#if errorMessage}
      <p class="auth-card__error" role="alert">{errorMessage}</p>
    {/if}
    {#if infoMessage}
      <p class="auth-card__info" role="status">{infoMessage}</p>
    {/if}

    <form class="auth-form" onsubmit={handleRegister}>
      <AuthStepper
        totalSteps={3}
        bind:currentStep={registerStep}
        backButtonText="Назад"
        nextButtonText="Далее"
        completeButtonText={loading ? "Создаём..." : "Создать аккаунт"}
        beforeNext={validateRegisterStep}
        onFinalStepCompleted={completeRegisterFlow}
        disableStepIndicators={loading}
      >
        {#snippet children({ currentStep })}
          {#if currentStep === 1}
            <div class="auth-step">
              <p class="auth-step__title">Шаг 1. Данные для входа</p>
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
            </div>
          {:else if currentStep === 2}
            <div class="auth-step">
              <p class="auth-step__title">Шаг 2. Профиль</p>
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
            </div>
          {:else}
            <div class="auth-step auth-step--review">
              <p class="auth-step__title">Шаг 3. Подтверждение</p>
              <p class="auth-step__review-item"><strong>Email:</strong> {email || "—"}</p>
              <p class="auth-step__review-item"><strong>Имя:</strong> {fullName || "не указано"}</p>
              <p class="auth-step__review-item"><strong>Username:</strong> {username || "не указано"}</p>
              <p class="auth-card__hint">
                Нажмите «Создать аккаунт». Если включено подтверждение почты, вы получите письмо со ссылкой.
              </p>
            </div>
          {/if}
        {/snippet}
      </AuthStepper>
      {#if stepError}
        <p class="auth-card__error" role="alert">{stepError}</p>
      {/if}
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

.auth-step {
  display: grid;
  gap: 0.8rem;
}

.auth-step__title {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--brand-blue-deep);
}

.auth-step--review {
  gap: 0.45rem;
}

.auth-step__review-item {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-muted);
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
