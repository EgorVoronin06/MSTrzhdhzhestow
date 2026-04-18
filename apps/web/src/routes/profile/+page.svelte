<script lang="ts">
import { goto, invalidateAll } from "$app/navigation";
import { getSupabaseBrowserClient } from "$lib/supabase/client";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();

let signingOut = $state(false);

async function signOut() {
  signingOut = true;
  await getSupabaseBrowserClient().auth.signOut();
  await invalidateAll();
  await goto("/");
  signingOut = false;
}

const displayName = $derived(
  data.profile?.full_name ||
    data.profile?.username ||
    data.user?.email ||
    "Пользователь",
);
</script>

<svelte:head> <title>Профиль — Месторождение жестов</title> </svelte:head>

<section class="profile-page container">
  <div class="profile-hero glass">
    <p class="profile-hero__eyebrow">Личный кабинет</p>
    <h1 class="profile-hero__title">{displayName}</h1>
    {#if data.user?.email}
      <p class="profile-hero__email">{data.user.email}</p>
    {/if}
    {#if data.profile?.username}
      <p class="profile-hero__meta">@{data.profile.username}</p>
    {/if}
  </div>

  <div class="profile-grid">
    <article class="profile-card surface">
      <h2>Данные профиля</h2>
      <p class="muted">
        Имя и аватар подтягиваются из <code>public.profiles</code> (RLS: только
        своя строка). Обновление формы можно добавить отдельной задачей.
      </p>
      <dl class="profile-dl">
        <div>
          <dt>Email в профиле</dt>
          <dd>{data.profile?.email ?? "—"}</dd>
        </div>
        <div>
          <dt>Имя</dt>
          <dd>{data.profile?.full_name ?? "—"}</dd>
        </div>
        <div>
          <dt>Имя пользователя</dt>
          <dd>{data.profile?.username ?? "—"}</dd>
        </div>
      </dl>
    </article>

    <article class="profile-card surface">
      <h2>Сессия</h2>
      <p class="muted">
        Выход очищает клиентское состояние и инвалидирует загрузку данных на
        сервере.
      </p>
      <button
        type="button"
        class="profile-signout"
        disabled={signingOut}
        onclick={signOut}
      >
        {signingOut ? "Выходим…" : "Выйти из аккаунта"}
      </button>
      <a class="profile-link" href="/learn">Перейти к курсам</a>
    </article>
  </div>
</section>

<style>
.profile-page {
  padding: 2rem 1rem 3.5rem;
  display: grid;
  gap: 1.5rem;
}

.profile-hero {
  padding: 1.75rem 1.5rem;
  border-radius: 1.35rem;
}

.profile-hero__eyebrow {
  margin: 0 0 0.35rem;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.profile-hero__title {
  margin: 0;
  font-size: clamp(1.65rem, 3.5vw, 2.1rem);
}

.profile-hero__email {
  margin: 0.5rem 0 0;
  color: var(--text-muted);
  font-size: 1rem;
}

.profile-hero__meta {
  margin: 0.25rem 0 0;
  font-weight: 600;
  color: var(--brand-blue-deep);
}

.profile-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.profile-card {
  padding: 1.35rem 1.25rem;
  border-radius: 1.2rem;
  display: grid;
  gap: 0.75rem;
}

.profile-card h2 {
  margin: 0;
  font-size: 1.1rem;
}

.muted {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.45;
  color: var(--text-muted);
}

.muted code {
  font-size: 0.85em;
}

.profile-dl {
  margin: 0;
  display: grid;
  gap: 0.65rem;
}

.profile-dl dt {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
}

.profile-dl dd {
  margin: 0.15rem 0 0;
  font-size: 1rem;
}

.profile-signout {
  justify-self: start;
  padding: 0.65rem 1.25rem;
  border: none;
  border-radius: 999px;
  background: rgba(220, 53, 69, 0.12);
  color: #b02a37;
  font-weight: 700;
  cursor: pointer;
}

.profile-signout:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.profile-link {
  font-weight: 700;
  color: var(--brand-blue-deep);
  text-decoration: none;
}

.profile-link:hover {
  text-decoration: underline;
}
</style>
