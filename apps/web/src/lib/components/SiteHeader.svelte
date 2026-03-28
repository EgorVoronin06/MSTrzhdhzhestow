<script lang="ts">
import { page } from "$app/state";
import SiteLogo from "$lib/components/SiteLogo.svelte";
import { knowledgeBaseLinks } from "$lib/content/site";

const isHome = () => page.url.pathname === "/";

const isActive = (href: string) =>
  href === "/"
    ? page.url.pathname === href
    : page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

const isKnowledgeBaseActive = () =>
  page.url.pathname.startsWith("/knowledge-base");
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

      <a class="site-header__login" href="/profile">Войти</a>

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
          <a class="site-mobile__login" href="/profile">Войти</a>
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
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  border-radius: 19px;
  background: #fff;
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
}

.site-header__brand {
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
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
}

.knowledge-menu__panel a {
  display: grid;
  gap: 0.12rem;
  padding: 0.85rem 0.95rem;
  border-radius: 0.85rem;
  background: rgba(0, 123, 255, 0.06);
  color: var(--text-main);
  font-weight: 600;
}

.knowledge-menu__panel a.active {
  background: rgba(0, 123, 255, 0.18);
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

.site-header__login,
.site-mobile__login {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.35rem;
  border-radius: 14px;
  background: #f0f4f8;
  color: #0f0f0f;
  font-weight: 700;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.site-header__login:hover,
.site-mobile__login:hover {
  background: #e2eaf2;
  transform: translateY(-1px);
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
}

.site-mobile__panel > a.active,
.site-mobile__group a.active {
  background: var(--brand-blue);
  color: #fff;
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
  .site-header__login {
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
