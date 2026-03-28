<script lang="ts">
import heroPanelSvg from "$lib/assets/hero-panel.svg?raw";

const advantages = [
  {
    title: "Понятная точка входа",
    text: "Лендинг сразу ведет к курсам, алфавиту, словарю и практике, чтобы новичок не терялся в терминах.",
  },
  {
    title: "Единая база знаний",
    text: "Алфавит и словарь объединены в один раздел, поэтому нужный жест можно найти либо по букве, либо по слову.",
  },
  {
    title: "Ритм обучения",
    text: "Короткие уроки, заметные прогресс-блоки и регулярный тренажер помогают заниматься понемногу, но стабильно.",
  },
];

const steps = [
  {
    step: "01",
    title: "Выберите стартовый маршрут",
    text: "Можно начать с алфавита, пойти в базовый курс или сразу открыть словарь, если нужен конкретный жест.",
  },
  {
    step: "02",
    title: "Соберите базу руками и глазами",
    text: "Карточки жестов, объяснения и группировка по темам дают опору прежде, чем переходить к сложным диалогам.",
  },
  {
    step: "03",
    title: "Закрепляйте через практику",
    text: "Тренажер превращает теорию в повторяемые мини-сценарии, чтобы язык быстрее переходил в навык.",
  },
];

const audience = [
  "Для начинающих, которым нужен спокойный старт без перегруза",
  "Для преподавателей и кураторов, которым важна единая структура материалов",
  "Для семей и волонтеров, которым нужно быстро находить нужные жесты",
];
</script>

<svelte:head>
  <title>Месторождение жестов</title>
  <meta
    name="description"
    content="Платформа для изучения русского жестового языка: курсы, база знаний, словарь и тренажер в одном интерфейсе."
  >
</svelte:head>

<section class="landing">
  <div class="container">
    <section class="hero">
      <div class="hero__panel">
        <h1 class="sr-only">
          Платформа для изучения русского жестового языка
        </h1>
        <p class="sr-only">
          Курсы, словарь и тренажер собраны в одном пространстве, чтобы обучение
          РЖЯ начиналось мягко, а практика оставалась рядом каждый день.
        </p>
        <!-- Figma node 193:2009 — макет целиком в SVG -->
        <div class="hero__panel__frame">
          {@html heroPanelSvg}
        </div>
      </div>
    </section>

    <section class="overview">
      <div class="overview__copy">
        <span class="eyebrow">Почему это удобно</span>
        <h2>Один интерфейс вместо набора разрозненных материалов</h2>
        <p>
          Макет собран вокруг главной мысли: пользователь должен понимать, куда
          идти дальше, еще до первого скролла. Поэтому ключевые разделы вынесены
          прямо в hero, а ниже лендинг объясняет логику обучения.
        </p>

        <div class="overview__audience">
          {#each audience as item}
            <div class="overview__audience-item surface">
              <span></span>
              <p>{item}</p>
            </div>
          {/each}
        </div>
      </div>

      <div class="overview__cards">
        {#each advantages as item}
          <article class="overview-card section-frame">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="journey">
      <article class="journey__board section-frame">
        <div class="journey__header">
          <span class="eyebrow">Как это работает</span>
          <h2>Логика лендинга ведет от знакомства к действию</h2>
        </div>

        <div class="journey__steps">
          {#each steps as item}
            <article class="journey-step">
              <span>{item.step}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          {/each}
        </div>
      </article>

      <aside class="journey__aside">
        <div class="journey__quote surface">
          <h3>Фокус на первых шагах</h3>
          <p>
            Вместо перегруженной первой страницы пользователь сразу видит, где
            учиться, где искать жесты и где тренироваться. Это особенно важно
            для входа в новую языковую среду.
          </p>
        </div>

        <div class="journey__metrics section-frame">
          <div>
            <strong>3</strong>
            <span>основных сценария на первом экране</span>
          </div>
          <div>
            <strong>2</strong>
            <span>точки входа в базу знаний: алфавит и словарь</span>
          </div>
          <div>
            <strong>1</strong>
            <span>общая платформа вместо разбросанных материалов</span>
          </div>
        </div>
      </aside>
    </section>

    <section class="cta section-frame">
      <div>
        <span class="eyebrow">Готово к развитию</span>
        <h2>Основа лендинга уже поддерживает дальнейшие разделы продукта</h2>
        <p>
          В текущем layout навигация и структура заранее учитывают курсы, базу
          знаний, тренажер, страницу о проекте и вход в профиль.
        </p>
      </div>

      <div class="cta__actions">
        <a class="button-link" href="/learn">Перейти к курсам</a>
        <a
          class="button-link button-link--ghost"
          href="/knowledge-base/alphabet"
          >Открыть алфавит</a
        >
      </div>
    </section>
  </div>
</section>

<style>
.landing {
  padding: 1.3rem 0 0;
}

.hero {
  display: grid;
  gap: 0;
  margin-bottom: 2rem;
}

/* Figma Frame 306: макет в hero-panel.svg; позиционирование слоёв уже внутри SVG */
.hero__panel {
  position: relative;
  margin: 0 auto;
  width: min(61.9375rem, 100%);
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  box-shadow: none;
}

.hero__panel__frame {
  width: 100%;
  line-height: 0;
}

.hero__panel__frame :global(svg) {
  display: block;
  width: 100%;
  height: auto;
  max-width: 991px;
  margin-inline: auto;
}

/* Кликабельные карточки в SVG (Figma 193-2014, 212-188, 193-2028) */
.hero__panel__frame :global(a.hero-panel-card-link) {
  cursor: pointer;
  outline: none;
}

.hero__panel__frame :global(a.hero-panel-card-link:focus-visible) {
  outline: 3px solid rgba(255, 255, 255, 0.95);
  outline-offset: 4px;
  border-radius: 30px;
}

.overview,
.journey {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;
}

.overview__copy {
  display: grid;
  align-content: start;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 2rem;
  background: rgba(255, 255, 255, 0.5);
}

.overview__copy h2,
.overview__copy p {
  margin: 0;
}

.overview__copy h2,
.journey__header h2,
.cta h2 {
  font-size: clamp(1.9rem, 3.4vw, 3rem);
  line-height: 1;
}

.overview__copy > p,
.journey__quote p,
.cta p {
  color: var(--text-muted);
  font-size: 1.02rem;
}

.overview__audience {
  display: grid;
  gap: 0.8rem;
}

.overview__audience-item {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.8rem;
  padding: 0.9rem 1rem;
  border-radius: 1.25rem;
}

.overview__audience-item span {
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet));
}

.overview__audience-item p,
.overview-card h3,
.overview-card p,
.journey__quote h3,
.journey__quote p,
.journey__metrics strong,
.journey__metrics span,
.journey-step h3,
.journey-step p,
.cta h2,
.cta p {
  margin: 0;
}

.overview__cards {
  display: grid;
  gap: 1rem;
}

.overview-card {
  display: grid;
  gap: 0.55rem;
  padding: 1.3rem;
  border-radius: 1.7rem;
}

.overview-card h3 {
  font-size: 1.1rem;
}

.overview-card p {
  color: var(--text-muted);
}

.journey__board,
.journey__metrics,
.cta {
  border-radius: 2rem;
}

.journey__board {
  display: grid;
  gap: 1.4rem;
  padding: 1.4rem;
}

.journey__header {
  display: grid;
  gap: 0.9rem;
}

.journey__steps {
  display: grid;
  gap: 0.9rem;
}

.journey-step {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.95rem;
  padding: 1rem;
  border-radius: 1.35rem;
  background: rgba(255, 255, 255, 0.66);
}

.journey-step span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  background: rgba(143, 32, 214, 0.1);
  color: var(--accent-violet-deep);
  font-weight: 800;
}

.journey-step div {
  display: grid;
  gap: 0.25rem;
}

.journey-step p,
.journey__metrics span {
  color: var(--text-muted);
}

.journey__aside {
  display: grid;
  gap: 1rem;
}

.journey__quote {
  padding: 1.4rem;
  border-radius: 1.8rem;
}

.journey__quote h3 {
  font-size: 1.2rem;
  margin-bottom: 0.4rem;
}

.journey__metrics {
  display: grid;
  gap: 0.8rem;
  padding: 1.3rem;
}

.journey__metrics div {
  display: grid;
  gap: 0.15rem;
  padding: 0.9rem 1rem;
  border-radius: 1.2rem;
  background: rgba(255, 255, 255, 0.58);
}

.journey__metrics strong {
  font-size: 1.7rem;
  line-height: 1;
}

.cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.4rem;
  padding: 1.45rem;
  margin-bottom: 0.6rem;
}

.cta > div:first-child {
  display: grid;
  gap: 0.85rem;
  max-width: 42rem;
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

@media (max-width: 1080px) {
  .hero__panel {
    width: min(100%, 52rem);
  }
}

@media (max-width: 920px) {
  .overview,
  .journey,
  .cta {
    grid-template-columns: 1fr;
  }

  .cta {
    display: grid;
  }
}

@media (max-width: 720px) {
  .landing {
    padding-top: 0.8rem;
  }

  .hero {
    margin-bottom: 1.4rem;
  }

  .overview__copy,
  .journey__board,
  .journey__quote,
  .journey__metrics,
  .cta {
    padding: 1.1rem;
    border-radius: 1.45rem;
  }

  .journey-step {
    grid-template-columns: 1fr;
  }

  .journey-step span {
    width: fit-content;
    padding: 0.8rem 1rem;
    height: auto;
  }
}
</style>
