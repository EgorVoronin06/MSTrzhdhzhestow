<script lang="ts">
import { goto, invalidateAll } from "$app/navigation";
import { page } from "$app/state";
import type { User } from "@supabase/supabase-js";
import SiteLogo from "$lib/components/SiteLogo.svelte";
import { getSupabaseBrowserClient } from "$lib/supabase/client";
import { knowledgeBaseLinks } from "$lib/content/site";

let { user = null }: { user?: User | null } = $props();

const isHome = () => page.url.pathname === "/";

const isActive = (href: string) =>
  href === "/"
    ? page.url.pathname === href
    : page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

const isKnowledgeBaseActive = () => page.url.pathname.startsWith("/knowledge-base");

/** После входа возвращаем пользователя туда, откуда пришёл (open redirect режем в login/register на сервере). */
const loginHref = $derived.by(() => {
  const p = page.url.pathname;
  if (p === "/login" || p === "/register") return "/login";
  return `/login?redirect=${encodeURIComponent(`${p}${page.url.search}`)}`;
});

const registerHref = $derived.by(() => {
  const p = page.url.pathname;
  if (p === "/login" || p === "/register") return "/register";
  return `/register?redirect=${encodeURIComponent(`${p}${page.url.search}`)}`;
});

async function signOut() {
  await getSupabaseBrowserClient().auth.signOut();
  await invalidateAll();
  goto("/");
}
</script>

<header class="site-header">
  <div class="container">
    <div class="site-header__bar">
      <a
        class="site-header__brand"
        href="/"
        aria-label="Открыть главную страницу"
      >
        <SiteLogo />
      </a>

      <nav class="site-nav" aria-label="Основная навигация">
        <a
          href="/"
          class="site-nav__link"
          class:site-nav__link--active={isHome()}
          aria-current={isHome() ? "page" : undefined}
        >
          Главная
        </a>

        <details
          class="knowledge-menu"
          class:knowledge-menu--active={isKnowledgeBaseActive()}
        >
          <summary aria-label="Открыть меню базы знаний">
            База знаний
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 4.5 6 8l4-3.5" />
            </svg>
          </summary>

          <div class="knowledge-menu__panel">
            {#each knowledgeBaseLinks as item}
              <a href={item.href} class:active={isActive(item.href)}>
                <strong>{item.label}</strong>
                <span>{item.description}</span>
              </a>
            {/each}
          </div>
        </details>

        <a
          href="/learn"
          class="site-nav__link"
          class:site-nav__link--active={isActive("/learn")}
          aria-current={isActive("/learn") ? "page" : undefined}
        >
          Курсы
        </a>
      </nav>

      <div class="site-header__auth">
        {#if user}
          <a class="site-header__profile" href="/profile" aria-current={isActive("/profile") ? "page" : undefined}>
            Профиль
          </a>
          <button type="button" class="site-header__logout" onclick={signOut}>Выйти</button>
        {:else}
          <a class="site-header__login" href={loginHref}>Войти</a>
          <a class="site-header__register" href={registerHref}>Регистрация</a>
        {/if}
      </div>

      <details class="site-mobile">
        <summary>Меню</summary>

        <div class="site-mobile__panel">
          <a href="/" class:active={isHome()}>Главная</a>
          <div class="site-mobile__group">
            <span>База знаний</span>
            {#each knowledgeBaseLinks as item}
              <a href={item.href} class:active={isActive(item.href)}
                >{item.label}</a
              >
            {/each}
          </div>
          <a href="/learn" class:active={isActive("/learn")}>Курсы</a>
          <a href="/trainer">Тренажер</a>
          <a href="/about">О проекте</a>
          {#if user}
            <a href="/profile" class:active={isActive("/profile")}>Профиль</a>
            <button type="button" class="site-mobile__logout" onclick={signOut}>Выйти</button>
          {:else}
            <a class="site-mobile__login" href={loginHref}>Войти</a>
            <a class="site-mobile__register" href={registerHref}>Регистрация</a>
          {/if}
        </div>
      </details>
    </div>
  </div>
</header>

<style>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  padding: 1.25rem 0 0;
}

.site-header__bar {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  border-radius: 19px;
  overflow: visible;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.36);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.42),
    inset 0 -10px 24px rgba(180, 210, 255, 0.12),
    0 16px 36px rgba(12, 30, 55, 0.24);
}

.site-header__bar::before {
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

.site-header__bar > * {
  position: relative;
  z-index: 1;
}

.site-header__brand {
  position: relative;
  z-index: 4;
  justify-self: start;
}

.site-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  min-width: 0;
}

.site-nav__link,
.knowledge-menu summary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.65rem 1.1rem;
  border-radius: 14px;
  color: #0f0f0f;
  font-size: 0.97rem;
  font-weight: 600;
  list-style: none;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease,
    transform 160ms ease;
}

.site-nav__link:hover,
.knowledge-menu summary:hover {
  background: rgba(0, 123, 255, 0.08);
  color: #0f0f0f;
}

.site-nav__link--active,
.knowledge-menu--active summary {
  background: var(--brand-blue);
  color: #fff;
  box-shadow: 0 2px 8px rgba(0, 123, 255, 0.35);
}

.site-nav__link--active:hover,
.knowledge-menu--active summary:hover {
  background: var(--brand-blue-deep);
  color: #fff;
}

.knowledge-menu {
  position: relative;
  z-index: 3;
}

.knowledge-menu summary::-webkit-details-marker {
  display: none;
}

.knowledge-menu svg {
  width: 0.8rem;
  height: 0.8rem;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
  transition: transform 160ms ease;
}

.knowledge-menu[open] svg {
  transform: rotate(180deg);
}

.knowledge-menu__panel {
  position: absolute;
  top: calc(100% + 0.65rem);
  left: 50%;
  display: grid;
  width: min(320px, 70vw);
  gap: 0.4rem;
  padding: 0.7rem;
  border-radius: 1rem;
  transform: translateX(-50%);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.26);
  border: 1px solid rgba(255, 255, 255, 0.38);
  backdrop-filter: blur(20px) saturate(145%);
  -webkit-backdrop-filter: blur(20px) saturate(145%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -12px 22px rgba(165, 198, 245, 0.14),
    0 18px 44px rgba(8, 26, 49, 0.28);
  z-index: 10;
}

.knowledge-menu__panel::before {
  content: "";
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  pointer-events: none;
  background:
    radial-gradient(120% 70% at 0% 0%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 62%),
    linear-gradient(155deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.02) 60%);
}

.knowledge-menu__panel a {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 0.12rem;
  padding: 0.85rem 0.95rem;
  border-radius: 0.85rem;
  background: rgba(0, 123, 255, 0.06);
  border: 1px solid rgba(0, 123, 255, 0.12);
  color: var(--text-main);
  font-weight: 600;
  transition: background 160ms ease;
}

.knowledge-menu__panel a.active {
  background: rgba(0, 123, 255, 0.24);
  border-color: rgba(0, 123, 255, 0.28);
  color: var(--brand-blue-deep);
}

.knowledge-menu__panel strong {
  font-size: 0.96rem;
}

.knowledge-menu__panel span {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-muted);
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .site-header__bar {
    background: rgba(255, 255, 255, 0.94);
    border-color: rgba(0, 0, 0, 0.05);
  }

  .site-header__bar::before {
    display: none;
  }

  .knowledge-menu__panel {
    background: rgba(255, 255, 255, 0.97);
    border-color: rgba(0, 0, 0, 0.06);
  }

  .knowledge-menu__panel::before {
    display: none;
  }
}

.site-header__auth {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.site-header__login,
.site-header__register,
.site-header__profile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.1rem;
  border-radius: 14px;
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.site-header__login {
  background: #f0f4f8;
  color: #0f0f0f;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.site-header__login:hover {
  background: #e2eaf2;
  transform: translateY(-1px);
}

.site-header__register {
  background: var(--brand-blue);
  color: #fff;
  box-shadow: 0 2px 8px rgba(0, 123, 255, 0.3);
}

.site-header__register:hover {
  background: var(--brand-blue-deep);
  transform: translateY(-1px);
}

.site-header__profile {
  background: rgba(0, 123, 255, 0.1);
  color: var(--brand-blue-deep);
  border: 1px solid rgba(0, 123, 255, 0.2);
}

.site-header__profile:hover {
  background: rgba(0, 123, 255, 0.16);
}

.site-header__logout {
  border: none;
  cursor: pointer;
  padding: 0.75rem 1rem;
  border-radius: 14px;
  background: transparent;
  color: var(--text-muted);
  font-weight: 700;
  font-size: 0.88rem;
}

.site-header__logout:hover {
  color: #0f0f0f;
}

.site-mobile {
  display: none;
  position: relative;
}

.site-mobile summary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 5.5rem;
  padding: 0.75rem 1rem;
  border-radius: 14px;
  background: #f0f4f8;
  color: #0f0f0f;
  font-weight: 700;
  list-style: none;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.site-mobile summary::-webkit-details-marker {
  display: none;
}

.site-mobile__panel {
  position: absolute;
  top: calc(100% + 0.75rem);
  right: 0;
  display: grid;
  min-width: min(320px, calc(100vw - 32px));
  gap: 0.45rem;
  padding: 0.8rem;
  border-radius: 1rem;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
}

.site-mobile__panel > a,
.site-mobile__group a,
.site-mobile__group span {
  padding: 0.8rem 0.95rem;
  border-radius: 0.95rem;
}

.site-mobile__panel > a,
.site-mobile__group a {
  background: rgba(0, 123, 255, 0.06);
  font-weight: 600;
  text-decoration: none;
  color: inherit;
}

.site-mobile__panel > button.site-mobile__logout {
  margin: 0;
  text-align: left;
  border: none;
  cursor: pointer;
  background: rgba(220, 53, 69, 0.08);
  color: #b02a37;
  font-weight: 700;
}

.site-mobile__panel > a.active,
.site-mobile__group a.active {
  background: var(--brand-blue);
  color: #fff;
}

.site-mobile__login {
  background: #f0f4f8 !important;
  color: #0f0f0f !important;
}

.site-mobile__register {
  background: var(--brand-blue) !important;
  color: #fff !important;
}

.site-mobile__group {
  display: grid;
  gap: 0.35rem;
}

.site-mobile__group span {
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  background: transparent;
}

@media (hover: hover) and (pointer: fine) {
  .knowledge-menu:hover .knowledge-menu__panel {
    display: grid;
  }
}

@media (max-width: 860px) {
  .site-header__bar {
    grid-template-columns: auto 1fr auto;
  }

  .site-nav,
  .site-header__auth {
    display: none;
  }

  .site-mobile {
    display: block;
    justify-self: end;
  }
}

@media (max-width: 560px) {
  .site-header {
    padding-top: 0.8rem;
  }

  .site-header__bar {
    padding: 0.7rem 0.85rem;
    border-radius: 16px;
  }
}
</style>
