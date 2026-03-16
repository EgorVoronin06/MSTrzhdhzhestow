<script lang="ts">
import { page } from "$app/state";
</script>

<svelte:head>
  <title>Страница не найдена — Месторождение жестов</title>
</svelte:head>

<section class="error-view">
  <div class="container">
    <div class="error-view__card section-frame">
      <span class="eyebrow">Ошибка маршрута</span>
      <h1>Не удалось открыть страницу</h1>
      <p>
        Путь <code>{page.url.pathname}</code> сейчас недоступен. Можно вернуться
        на главную и продолжить навигацию оттуда.
      </p>
      <a class="button-link" href="/">На главную</a>
    </div>
  </div>
</section>

<style>
.error-view {
  padding: 3rem 0 4rem;
}

.error-view__card {
  display: grid;
  gap: 1rem;
  max-width: 42rem;
  padding: 1.5rem;
  border-radius: 2rem;
}

.error-view__card h1,
.error-view__card p {
  margin: 0;
}

.error-view__card p {
  color: var(--text-muted);
}

code {
  padding: 0.2rem 0.4rem;
  border-radius: 0.5rem;
  background: rgba(143, 32, 214, 0.08);
}
</style>
