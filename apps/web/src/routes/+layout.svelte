<script lang="ts">
import type { Snippet } from "svelte";
import type { LayoutData } from "./$types";
import { navigating } from "$app/state";
import "../app.css";
import SiteFooter from "$lib/components/SiteFooter.svelte";
import SiteHeader from "$lib/components/SiteHeader.svelte";

let { children, data }: { children: Snippet; data: LayoutData } = $props();
let showLoading = $state(false);

const getPendingLabel = (pathname: string | null | undefined) => {
  if (!pathname || pathname === "/") {
    return "главную страницу";
  }

  const labels: Record<string, string> = {
    "/learn": "раздел курсов",
    "/trainer": "тренажер",
    "/about": "страницу о проекте",
    "/profile": "профиль",
    "/translator": "раздел переводчика",
    "/translator/sign-to-text": "экран перевода РЖЯ в текст",
    "/knowledge-base/alphabet": "раздел алфавита",
    "/knowledge-base/dictionary": "раздел словаря",
  };

  return labels[pathname] ?? "новый раздел";
};

const pendingLabel = $derived(getPendingLabel(navigating.to?.url.pathname));

$effect(() => {
  const isNavigating = Boolean(navigating.to);
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  if (isNavigating) {
    timeoutId = setTimeout(() => {
      showLoading = true;
    }, 140);
  } else {
    showLoading = false;
  }

  return () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  };
});
</script>

<svelte:head>
  <meta
    name="description"
    content="Платформа для изучения русского жестового языка: курсы, база знаний, тренажер и переводческие сценарии."
  >
  <meta name="theme-color" content="#007bff">
</svelte:head>

<div class:page-shell--pending={showLoading} class="page-shell">
  {#if showLoading}
    <div class="route-loading" aria-hidden="true">
      <div class="route-loading__bar"></div>
    </div>

    <div
      class="route-loading__status surface"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span class="route-loading__spinner"></span>
      <div>
        <strong>Загружаем раздел</strong>
        <span>Переходим на {pendingLabel}</span>
      </div>
    </div>
  {/if}

  <SiteHeader user={data.user} />

  <main class="page-main" aria-busy={showLoading}>{@render children()}</main>

  <SiteFooter />
</div>

<style>
.page-shell {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-main {
  flex: 1 0 auto;
  transition:
    opacity 180ms ease,
    filter 180ms ease;
}

.page-shell--pending .page-main {
  opacity: 0.76;
  filter: saturate(0.88);
}

.route-loading {
  position: fixed;
  inset: 0 0 auto;
  z-index: 80;
  height: 0.25rem;
  background: rgba(95, 18, 177, 0.08);
  overflow: hidden;
  pointer-events: none;
}

.route-loading__bar {
  position: relative;
  width: 100%;
  height: 100%;
}

.route-loading__bar::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 18rem;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--accent-cyan),
    var(--accent-violet),
    var(--accent-rose)
  );
  animation: route-progress 1.1s ease-in-out infinite;
}

.route-loading__status {
  position: fixed;
  top: 5.9rem;
  right: max(1rem, calc((100vw - min(1180px, calc(100% - 32px))) / 2));
  z-index: 81;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.95rem 1.1rem;
  border-radius: 1.2rem;
  pointer-events: none;
}

.route-loading__status strong,
.route-loading__status span {
  display: block;
}

.route-loading__status strong {
  font-size: 0.95rem;
}

.route-loading__status span {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.route-loading__spinner {
  width: 1.1rem;
  height: 1.1rem;
  border: 2px solid rgba(95, 18, 177, 0.16);
  border-top-color: var(--accent-violet);
  border-radius: 999px;
  flex-shrink: 0;
  animation: route-spin 800ms linear infinite;
}

@keyframes route-progress {
  0% {
    transform: translateX(-120%);
  }
  50% {
    transform: translateX(180%);
  }
  100% {
    transform: translateX(520%);
  }
}

@keyframes route-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 860px) {
  .route-loading__status {
    top: auto;
    right: 1rem;
    bottom: 1rem;
    left: 1rem;
  }
}
</style>
