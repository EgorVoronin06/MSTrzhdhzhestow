<script lang="ts">
import { page } from "$app/state";
import SiteLogo from "$lib/components/SiteLogo.svelte";
import { knowledgeBaseLinks } from "$lib/content/site";

const isActive = (href: string) =>
  href === "/"
    ? page.url.pathname === href
    : page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

const isKnowledgeBaseActive = () =>
  page.url.pathname.startsWith("/knowledge-base");
</script>

<header class="site-header">
  <div class="container">
    <div class="site-header__bar surface">
      <a
        class="site-header__brand"
        href="/"
        aria-label="Открыть главную страницу"
      >
        <SiteLogo />
      </a>

      <nav class="site-nav" aria-label="Основная навигация">
        <a
          href="/learn"
          class:active={isActive("/learn")}
          aria-current={isActive("/learn") ? "page" : undefined}
        >
          Курсы
        </a>

        <details class:active={isKnowledgeBaseActive()} class="knowledge-menu">
          <summary aria-label="Открыть меню базы знаний">
            База знаний
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 4.5 6 8l4-3.5" />
            </svg>
          </summary>

          <div class="knowledge-menu__panel surface">
            {#each knowledgeBaseLinks as item}
              <a href={item.href} class:active={isActive(item.href)}>
                <strong>{item.label}</strong>
                <span>{item.description}</span>
              </a>
            {/each}
          </div>
        </details>

        <a
          href="/trainer"
          class:active={isActive("/trainer")}
          aria-current={isActive("/trainer") ? "page" : undefined}
        >
          Тренажер
        </a>

        <a
          href="/about"
          class:active={isActive("/about")}
          aria-current={isActive("/about") ? "page" : undefined}
        >
          О проекте
        </a>
      </nav>

      <a class="site-header__login" href="/profile">Войти</a>

      <details class="site-mobile">
        <summary>Меню</summary>

        <div class="site-mobile__panel surface">
          <a href="/learn">Курсы</a>
          <div class="site-mobile__group">
            <span>База знаний</span>
            {#each knowledgeBaseLinks as item}
              <a href={item.href}>{item.label}</a>
            {/each}
          </div>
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
  padding: 0.95rem 1.1rem;
  border-radius: 1.8rem;
}

.site-header__brand {
  justify-self: start;
}

.site-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-width: 0;
}

.site-nav a,
.knowledge-menu summary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.75rem 0.95rem;
  border-radius: 999px;
  color: var(--text-main);
  font-size: 0.97rem;
  font-weight: 600;
  list-style: none;
  cursor: pointer;
  transition:
    background 160ms ease,
    color 160ms ease,
    transform 160ms ease;
}

.site-nav a:hover,
.site-nav a.active,
.knowledge-menu summary:hover,
.knowledge-menu.active summary,
.knowledge-menu[open] summary {
  background: rgba(143, 32, 214, 0.09);
  color: var(--accent-violet-deep);
  transform: translateY(-1px);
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

.knowledge-menu[open] svg,
.knowledge-menu:hover svg {
  transform: rotate(180deg);
}

.knowledge-menu__panel {
  position: absolute;
  top: calc(100% + 0.8rem);
  left: 50%;
  display: grid;
  width: min(320px, 70vw);
  gap: 0.4rem;
  padding: 0.7rem;
  border-radius: 1.25rem;
  transform: translateX(-50%);
}

.knowledge-menu__panel a {
  display: grid;
  gap: 0.12rem;
  padding: 0.85rem 0.95rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.56);
}

.knowledge-menu__panel strong {
  font-size: 0.96rem;
}

.knowledge-menu__panel span {
  font-size: 0.84rem;
  color: var(--text-muted);
}

.site-header__login,
.site-mobile__login {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.3rem;
  border-radius: 1rem;
  background: rgba(39, 28, 56, 0.08);
  font-weight: 700;
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.site-header__login:hover,
.site-mobile__login:hover {
  background: rgba(143, 32, 214, 0.12);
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
  padding: 0.8rem 1rem;
  border-radius: 1rem;
  background: rgba(39, 28, 56, 0.08);
  font-weight: 700;
  list-style: none;
  cursor: pointer;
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
  border-radius: 1.25rem;
}

.site-mobile__panel > a,
.site-mobile__group a,
.site-mobile__group span {
  padding: 0.8rem 0.95rem;
  border-radius: 0.95rem;
}

.site-mobile__panel > a,
.site-mobile__group a {
  background: rgba(255, 255, 255, 0.64);
  font-weight: 600;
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
}

@media (hover: hover) and (pointer: fine) {
  .knowledge-menu:hover .knowledge-menu__panel {
    display: grid;
  }
}

@media (max-width: 980px) {
  .site-header__bar {
    grid-template-columns: auto 1fr auto;
  }

  .site-nav {
    gap: 0.3rem;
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
    padding: 0.75rem 0.8rem;
    border-radius: 1.4rem;
  }
}
</style>
