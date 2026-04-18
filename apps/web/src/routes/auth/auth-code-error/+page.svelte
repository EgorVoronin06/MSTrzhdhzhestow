<script lang="ts">
import { page } from "$app/state";
</script>

<svelte:head> <title>Ошибка входа — Месторождение жестов</title> </svelte:head>

<section class="wrap container">
  <div class="card surface">
    <h1>Не удалось завершить вход</h1>
    <p>
      Код авторизации отсутствует или устарел. Вернитесь и попробуйте войти
      снова.
    </p>
    <p class="muted">Путь: {page.url.pathname}</p>
    <a class="btn" href="/login">На страницу входа</a>
  </div>
</section>

<style>
.wrap {
  padding: 3rem 1rem;
  display: flex;
  justify-content: center;
}

.card {
  max-width: 480px;
  padding: 1.75rem;
  border-radius: 1.25rem;
  display: grid;
  gap: 0.75rem;
}

h1 {
  margin: 0;
  font-size: 1.35rem;
}

p {
  margin: 0;
  line-height: 1.5;
  color: var(--text-muted);
}

.muted {
  font-size: 0.85rem;
}

.btn {
  margin-top: 0.5rem;
  display: inline-flex;
  justify-content: center;
  padding: 0.65rem 1.2rem;
  border-radius: 999px;
  background: var(--brand-blue);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  width: fit-content;
}
</style>
