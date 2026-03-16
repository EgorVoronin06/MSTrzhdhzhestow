<script lang="ts">
import FeatureIcon from "$lib/components/FeatureIcon.svelte";
import HeroScene from "$lib/components/HeroScene.svelte";

const quickLinks = [
  {
    title: "Курсы",
    subtitle: "Уроки по уровням и темам",
    href: "/learn",
    cta: "Открыть курсы",
    icon: "courses" as const,
  },
  {
    title: "Словарь",
    subtitle: "Быстрый поиск по базе знаний",
    href: "/knowledge-base/dictionary",
    cta: "Открыть словарь",
    icon: "knowledge" as const,
  },
  {
    title: "Тренажер",
    subtitle: "Практика и упражнения",
    href: "/trainer",
    cta: "Открыть тренажер",
    icon: "trainer" as const,
  },
];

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
      <HeroScene />

      <div class="hero__panel">
        <span class="eyebrow">Платформа для старта и практики</span>
        <h1>Платформа для изучения русского жестового языка</h1>
        <p>
          Курсы, словарь и тренажер собраны в одном пространстве, чтобы обучение
          РЖЯ начиналось мягко, а практика оставалась рядом каждый день.
        </p>

        <div class="hero__actions">
          {#each quickLinks as item}
            <a class="hero-card" href={item.href}>
              <div class="hero-card__top">
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.subtitle}</p>
                </div>

                <div class="hero-card__icon">
                  <FeatureIcon name={item.icon} />
                </div>
              </div>

              <span class="hero-card__button">{item.cta}</span>
            </a>
          {/each}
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

.hero__panel {
  position: relative;
  margin: -1.5rem auto 0;
  width: min(52rem, 100%);
  display: grid;
  gap: 1rem;
  padding: 1.9rem 2rem 1.3rem;
  border-radius: 2.4rem;
  background:
    radial-gradient(
      circle at top center,
      rgba(255, 255, 255, 0.16),
      transparent 28%
    ),
    linear-gradient(
      135deg,
      var(--accent-violet) 0%,
      var(--accent-violet-deep) 100%
    );
  color: #fff;
  box-shadow: 0 30px 56px rgba(104, 28, 170, 0.26);
}

.hero__panel::before,
.hero__panel::after {
  content: "";
  position: absolute;
  top: 5.9rem;
  width: 8.2rem;
  height: 8rem;
  background: inherit;
}

.hero__panel::before {
  left: -3.3rem;
  border-radius: 2.1rem 0 0 2.2rem;
}

.hero__panel::after {
  right: -3.3rem;
  border-radius: 0 2.1rem 2.2rem 0;
}

.hero__panel .eyebrow {
  width: fit-content;
  background: rgba(255, 255, 255, 0.12);
  color: #f8ecff;
  border-color: rgba(255, 255, 255, 0.2);
}

.hero__panel h1 {
  margin: 0;
  font-size: clamp(2.3rem, 5vw, 4rem);
  line-height: 0.96;
  max-width: 12ch;
}

.hero__panel > p {
  margin: 0;
  font-size: clamp(1.02rem, 2vw, 1.3rem);
  color: rgba(255, 255, 255, 0.84);
}

.hero__actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.hero-card {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  border-radius: 1.45rem;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.28),
    rgba(255, 255, 255, 0.14)
  );
  border: 1px solid rgba(255, 255, 255, 0.26);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  transition:
    transform 180ms ease,
    background 180ms ease;
}

.hero-card:hover,
.hero-card:focus-visible {
  transform: translateY(-4px);
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.34),
    rgba(255, 255, 255, 0.18)
  );
}

.hero-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.8rem;
}

.hero-card__top h2,
.hero-card__top p {
  margin: 0;
}

.hero-card__top h2 {
  font-size: 1.6rem;
}

.hero-card__top p {
  color: rgba(255, 255, 255, 0.78);
}

.hero-card__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.16);
}

.hero-card__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  padding: 0.8rem 1.25rem;
  border-radius: 999px;
  background: #fff;
  color: var(--accent-violet-deep);
  font-weight: 800;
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
    width: min(100%, 46rem);
  }

  .hero__panel::before,
  .hero__panel::after {
    display: none;
  }
}

@media (max-width: 920px) {
  .hero__actions,
  .overview,
  .journey,
  .cta {
    grid-template-columns: 1fr;
  }

  .hero__actions {
    display: grid;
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

  .hero__panel {
    margin-top: -0.8rem;
    padding: 1.3rem 1rem 1rem;
    border-radius: 1.7rem;
  }

  .hero-card__top h2 {
    font-size: 1.35rem;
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
