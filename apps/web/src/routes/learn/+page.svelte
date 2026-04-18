<script lang="ts">
import CourseRoadmapModal from "$lib/components/CourseRoadmapModal.svelte";
import type { CourseItem } from "$lib/content/courses";
import { courses } from "$lib/content/courses";

const levels = ["Все", "Начальный", "Средний", "Продвинутый"] as const;

let filter = $state<(typeof levels)[number]>("Все");
let roadmapCourse = $state<CourseItem | null>(null);

const filtered = $derived(filter === "Все" ? courses : courses.filter((c) => c.level === filter));

function openRoadmap(course: CourseItem) {
  roadmapCourse = course;
}

function closeRoadmap() {
  roadmapCourse = null;
}
</script>

<svelte:head>
  <title>Курсы — Месторождение жестов</title>
  <meta
    name="description"
    content="Курсы русского жестового языка: уровни, прогресс и дорожные карты уроков."
  >
</svelte:head>

<section class="learn">
  <div class="container learn__container">
    <section class="learn__hero glass">
      <div>
        <p class="learn__eyebrow">Курсы РЖЯ</p>
        <h1 class="learn__title">Учебная страница по вашему стеку</h1>
        <p class="learn__lead">
          Выберите уровень, откройте курс и следите за прогрессом в одной панели.
          Нажмите на иконку глаза, чтобы посмотреть дорожную карту обучения.
        </p>
      </div>
      <div class="learn__stats">
        <div class="learn__stat">
          <strong>{courses.length}</strong>
          <span>курса</span>
        </div>
        <div class="learn__stat">
          <strong>{courses.reduce((sum, c) => sum + c.lessonsTotal, 0)}</strong>
          <span>уроков</span>
        </div>
        <div class="learn__stat">
          <strong>{Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)}%</strong>
          <span>средний прогресс</span>
        </div>
      </div>
    </section>

    <div class="learn__filters-wrap">
      <div
        class="learn__filters glass"
        role="group"
        aria-label="Фильтр по уровню"
      >
        {#each levels as level}
          <button
            type="button"
            class="learn__chip"
            class:learn__chip--active={filter === level}
            onclick={() => {
              filter = level;
            }}
          >
            {level}
          </button>
        {/each}
      </div>
    </div>

    <ul class="learn__list" aria-label="Список курсов">
      {#each filtered as course (course.id)}
        <li class="course-card glass">
          <div class="course-card__body">
            <h2 class="course-card__title">{course.title}</h2>
            <p class="course-card__subhead">Краткое описание</p>
            <p class="course-card__desc">{course.description}</p>

            <div class="course-card__meta">
              <span>{course.lessonsTotal} уроков</span>
              <span>{course.roadmap.length} этапа</span>
            </div>

            <div class="course-card__progress-wrap">
              <div class="course-card__progress">
              <div class="course-card__progress-head">
                <span class="course-card__progress-label">Прогресс</span>
                <span class="course-card__pct">{course.progress}%</span>
              </div>
              <div
                class="course-card__bar"
                role="progressbar"
                aria-valuenow={course.progress}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <span
                  class="course-card__bar-fill"
                  style:width="{course.progress}%"
                ></span>
              </div>
            </div>
            </div>

            <div class="course-card__actions">
              <button type="button" class="course-card__start" onclick={() => openRoadmap(course)}>
                Открыть курс
              </button>
            </div>
          </div>
        </li>
      {/each}
    </ul>

    {#if filtered.length === 0}
      <p class="learn__empty">Нет курсов для выбранного уровня.</p>
    {/if}
  </div>
</section>

<CourseRoadmapModal
  open={roadmapCourse !== null}
  courseTitle={roadmapCourse?.title ?? ""}
  phases={roadmapCourse?.roadmap ?? []}
  progress={roadmapCourse?.progress ?? 0}
  onClose={closeRoadmap}
/>

<style>
.learn {
  --learn-blue: #0077ff;
  --learn-blue-cta: #0082ff;
  padding: 1.2rem 0 3rem;
  background: linear-gradient(180deg, #e9f2fc 0%, #f4f8fc 35%, #f7f9fc 100%);
}

.learn__container {
  display: grid;
  gap: 1rem;
}

.glass {
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 14px 36px rgba(0, 84, 173, 0.1);
}

.learn__hero {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 1.35rem;
  border-radius: 28px;
}

.learn__eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--learn-blue);
}

.learn__title {
  margin: 0 0 0.65rem;
  font-size: clamp(1.7rem, 4vw, 2.45rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-main);
}

.learn__lead {
  margin: 0;
  font-size: clamp(0.95rem, 1.4vw, 1.03rem);
  line-height: 1.5;
  color: var(--text-muted);
  max-width: 44rem;
}

.learn__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.55rem;
  min-width: min(100%, 360px);
}

.learn__stat {
  display: grid;
  gap: 0.15rem;
  padding: 0.7rem 0.8rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.5);
  text-align: center;
}

.learn__stat strong {
  font-size: 1.2rem;
  line-height: 1;
}

.learn__stat span {
  font-size: 0.76rem;
  color: var(--text-muted);
  font-weight: 700;
}

.learn__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 0.75rem;
  border-radius: 22px;
}

.learn__chip {
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--text-main);
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.learn__chip:hover {
  background: rgba(0, 119, 255, 0.1);
}

.learn__chip--active {
  background: var(--learn-blue-cta);
  color: #fff;
  border-color: var(--learn-blue-cta);
  box-shadow: 0 4px 16px rgba(0, 130, 255, 0.35);
}

.learn__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(464px, 464px));
  justify-content: center;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.course-card {
  display: grid;
  grid-template-rows: 1fr;
  width: 464px;
  min-height: 658px;
  border-radius: 35px;
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 4px 4px 2px rgba(155, 155, 155, 0.25);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border: none;
  overflow: hidden;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.course-card__outer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.course-card__inner {
  position: absolute;
  left: 9px;
  top: 10px;
  width: 445px;
  height: 637px;
  border-radius: 27px;
  background: rgba(224, 228, 238, 0.46);
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.15);
}

.course-card__heading {
  margin: 0;
  position: absolute;
  left: 28px;
  top: 38px;
  color: #6c6c6c;
  font-weight: 700;
  font-size: 30px;
  letter-spacing: 0.01em;
}

.course-card:hover {
  box-shadow: 0 16px 44px rgba(0, 86, 180, 0.12);
  transform: translateY(-2px);
}

.course-card__media {
  position: absolute;
  left: 30px;
  top: 86px;
  width: 385px;
  height: 269px;
  display: flex;
  align-items: flex-end;
  padding: 0.9rem 1rem;
  border-radius: 37px;
  background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%);
}

.course-card__media-label {
  font-size: 0.82rem;
  font-weight: 800;
  color: #fff;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.2);
}

.course-card__body {
  box-sizing: border-box;
  position: relative;
  width: 100%;
  min-height: 680px;
  display: grid;
  align-content: end;
  gap: 0.55rem;
  padding: 220px 23px 18px;
}

.course-card__badge {
  position: absolute;
  right: 23px;
  top: 18px;
  width: 46px;
  height: 46px;
  border-radius: 35px;
  display: grid;
  place-items: center;
  background: #0082ff;
  border: 2px solid #0082ff;
  color: #ffd70f;
  font-size: 24px;
}

.course-card__eye {
  display: grid;
  place-items: center;
  width: 2.3rem;
  height: 2.3rem;
  padding: 0;
  border: none;
  border-radius: 12px;
  background: rgba(0, 119, 255, 0.1);
  color: var(--learn-blue);
  cursor: pointer;
  flex-shrink: 0;
  transition:
    background 0.15s ease,
    transform 0.15s ease;
}

.course-card__eye:hover {
  background: rgba(0, 119, 255, 0.2);
  transform: scale(1.06);
}

.course-card__eye:focus-visible {
  outline: 2px solid var(--learn-blue);
  outline-offset: 2px;
}

.course-card__eye-icon {
  width: 1.2rem;
  height: 1.2rem;
}

.course-card__title {
  margin: 0;
  width: 100%;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--text-main);
}

.course-card__desc {
  margin: 0;
  width: 100%;
  min-height: 113px;
  font-size: 16px;
  line-height: 118%;
  color: #000;
  font-weight: 300;
}

.course-card__subhead {
  margin: 0;
  width: 100%;
  font-size: 16px;
  color: #000;
  font-weight: 600;
}

.course-card__meta {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
}

.course-card__meta span {
  padding: 0.26rem 0.58rem;
  border-radius: 999px;
  background: rgba(9, 89, 216, 0.08);
  color: #2a5ca0;
  font-size: 0.76rem;
  font-weight: 700;
}

.course-card__progress {
  display: grid;
  gap: 0.45rem;
  padding-top: 0.35rem;
  width: 100%;
}

.course-card__progress-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.82rem;
  font-weight: 700;
}

.course-card__progress-label {
  color: var(--text-muted);
}

.course-card__pct {
  color: var(--learn-blue);
}

.course-card__bar {
  height: 10px;
  border-radius: 50px;
  background: #fffdfd;
  overflow: hidden;
}

.course-card__bar-fill {
  display: block;
  height: 100%;
  border-radius: 50px;
  background: #0077ff;
  transition: width 0.45s ease;
}

.course-card__actions {
  display: flex;
  align-items: center;
  gap: 0;
  padding-top: 0.45rem;
  width: 100%;
}

.course-card__start {
  flex: 1;
  height: 58px;
  border: 2px solid #0082ff;
  border-radius: 35px;
  background: #0082ff;
  color: #fff;
  font-size: 22px;
  line-height: 27px;
  font-weight: 800;
  cursor: pointer;
}

.course-card__actions .course-card__eye {
  width: 111px;
  height: 58px;
  border-radius: 35px;
  border: 2px solid #0082ff;
  background: #0082ff;
  color: #fff;
}

.course-card__actions .course-card__eye-icon {
  width: 28px;
  height: 28px;
}

.learn__empty {
  text-align: center;
  color: var(--text-muted);
  padding: 2.5rem 1rem;
  background: #fff;
  border-radius: 20px;
  border: 1px dashed rgba(0, 119, 255, 0.28);
}

@media (max-width: 980px) {
  .learn__hero {
    grid-template-columns: 1fr;
  }

  .learn__stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .learn__list {
    grid-template-columns: 1fr;
  }

  .course-card {
    width: min(464px, 100%);
  }
}

@media (max-width: 560px) {
  .learn__hero {
    padding: 1rem;
    border-radius: 20px;
  }

  .learn__stats {
    grid-template-columns: 1fr;
  }

  .learn__list {
    grid-template-columns: 1fr;
  }

  .course-card {
    min-height: 620px;
  }

  .course-card__inner {
    left: 8px;
    width: calc(100% - 16px);
    height: calc(100% - 18px);
  }

  .course-card__heading {
    font-size: 24px;
  }

  .course-card__media {
    width: calc(100% - 44px);
  }

  .learn__filters {
    border-radius: 18px;
    padding: 0.6rem;
  }

  .learn__chip {
    padding-inline: 0.95rem;
  }
}
</style>
