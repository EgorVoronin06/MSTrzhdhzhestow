<script lang="ts">
import InfoPage from "$lib/components/InfoPage.svelte";

const stats = [
  { value: "33", label: "буквы для изучения" },
  { value: "1", label: "удобный алфавитный маршрут" },
  { value: "A-Я", label: "быстрый доступ по символу" },
];

const blocks = [
  {
    title: "Как использовать",
    text: "Алфавит подойдет для первого знакомства с формой жестов и для быстрого повторения, когда нужно освежить конкретную букву.",
  },
  {
    title: "Связь со словарем",
    text: "Из алфавита пользователь сможет переходить к связанным словам и тематическим карточкам внутри общей базы знаний.",
  },
];

const highlights = ["Азбука жестов", "Повторение", "Быстрый обзор"];
</script>

<svelte:head> <title>Алфавит — Месторождение жестов</title> </svelte:head>

<InfoPage
  eyebrow="База знаний"
  title="Алфавит русского жестового языка"
  description="Отдельная точка входа для знакомства с буквами и ручной азбукой. Этот маршрут уже встроен в dropdown навигации."
  badge="Первый вариант страницы для раздела `Алфавит`."
  {stats}
  {blocks}
  {highlights}
  ctaLabel="Открыть словарь"
  ctaHref="/knowledge-base/dictionary"
  accent="cyan"
/>
