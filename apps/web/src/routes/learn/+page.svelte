<script lang="ts">
import CourseRoadmapModal from "$lib/components/CourseRoadmapModal.svelte";
import type { CourseItem } from "$lib/content/courses";
import { courses } from "$lib/content/courses";

const levels = ["Все", "Начальный", "Средний", "Продвинутый"] as const;

let filter = $state<(typeof levels)[number]>("Все");
let roadmapCourse = $state<CourseItem | null>(null);

const filtered = $derived(
  filter === "Все"
    ? courses
    : courses.filter((c) => c.level === filter),
);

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
  <div class="learn__intro">
    <div class="container learn__intro-inner">
      <div class="learn__intro-card">
        <p class="learn__eyebrow">Курсы</p>
        <h1 class="learn__title">Учитесь по понятной траектории</h1>
        <p class="learn__lead">
          Выберите курс по уровню, следите за прогрессом и откройте дорожную карту
          уроков — иконка «глаз» показывает весь путь от первого шага до итога.
        </p>
      </div>
    </div>
  </div>

  <div class="container learn__stack">
    <div class="learn__filters-wrap">
      <div
        class="learn__filters"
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

    <ul class="learn__list">
      {#each filtered as course (course.id)}
        <li class="course-row">
          <div
            class="course-row__media"
            style:background={course.accent}
            aria-hidden="true"
          >
            <span class="course-row__media-label">{course.lessonsTotal} уроков</span>
          </div>

          <div class="course-row__body">
            <div class="course-row__top">
              <span class="course-row__level">{course.level}</span>
              <button
                type="button"
                class="course-row__eye"
                aria-label="Открыть дорожную карту: {course.title}"
                onclick={() => openRoadmap(course)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" class="course-row__eye-icon">
                  <path
                    d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7z"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.2"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                  />
                </svg>
              </button>
            </div>

            <h2 class="course-row__title">{course.title}</h2>
            <p class="course-row__desc">{course.description}</p>

            <div class="course-row__progress">
              <div class="course-row__progress-head">
                <span class="course-row__progress-label">Прогресс</span>
                <span class="course-row__pct">{course.progress}%</span>
              </div>
              <div
                class="course-row__bar"
                role="progressbar"
                aria-valuenow={course.progress}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <span
                  class="course-row__bar-fill"
                  style:width="{course.progress}%"
                ></span>
              </div>
            </div>

            <div class="course-row__foot">
              <span class="course-row__soon">Скоро в доступе</span>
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
  onClose={closeRoadmap}
/>

<style>
.learn {
  /* Figma «Учебная»: внешняя панель ~35px, внутренняя ~27px; акценты #0077FF / #0082FF */
  --learn-radius: 48px;
  --learn-panel-outer: 35px;
  --learn-panel-inner: 27px;
  --learn-blue: #0077ff;
  --learn-blue-cta: #0082ff;
  --learn-filters-offset: -1.75rem;
  padding: 0 0 3rem;
  background: linear-gradient(180deg, #e8f1fb 0%, #f4f7fa 28%, #f4f7fa 100%);
  min-height: min-content;
}

.learn__intro {
  padding: 2.25rem 0 2.75rem;
  background: transparent;
}

.learn__intro-inner {
  max-width: 44rem;
}

.learn__intro-card {
  padding: 1.75rem 2rem 1.9rem;
  border-radius: var(--learn-panel-outer);
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.88);
  box-shadow:
    0 4px 24px rgba(0, 86, 180, 0.08),
    0 18px 48px rgba(0, 86, 180, 0.12);
  backdrop-filter: blur(22px);
}

.learn__eyebrow {
  margin: 0 0 0.65rem;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--learn-blue);
}

.learn__title {
  margin: 0 0 0.85rem;
  font-size: clamp(1.85rem, 4.2vw, 2.65rem);
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-main);
}

.learn__lead {
  margin: 0;
  font-size: clamp(0.98rem, 1.6vw, 1.08rem);
  line-height: 1.55;
  color: var(--text-muted);
  max-width: 38rem;
}

.learn__stack {
  margin-top: var(--learn-filters-offset);
  padding-bottom: 0.5rem;
}

.learn__filters-wrap {
  position: relative;
  z-index: 2;
  margin-bottom: 1.75rem;
}

.learn__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 0.75rem;
  border-radius: var(--learn-panel-inner);
  background: rgba(224, 228, 238, 0.46);
  border: 1px solid rgba(255, 255, 255, 0.75);
  box-shadow: 0 8px 28px rgba(0, 86, 180, 0.08);
  backdrop-filter: blur(14px);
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
  gap: 1.1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.course-row {
  display: grid;
  grid-template-columns: minmax(0, 220px) minmax(0, 1fr);
  gap: 0;
  border-radius: 22px;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 10px 32px rgba(0, 86, 180, 0.08);
  overflow: hidden;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.course-row:hover {
  box-shadow: 0 16px 44px rgba(0, 86, 180, 0.12);
  transform: translateY(-2px);
}

.course-row__media {
  position: relative;
  min-height: 11rem;
  display: flex;
  align-items: flex-end;
  padding: 1rem 1.1rem;
}

.course-row__media-label {
  font-size: 0.82rem;
  font-weight: 800;
  color: #fff;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.2);
}

.course-row__body {
  display: grid;
  align-content: start;
  gap: 0.55rem;
  padding: 1.15rem 1.35rem 1.2rem 1.25rem;
}

.course-row__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.course-row__level {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--learn-blue);
}

.course-row__eye {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: none;
  border-radius: 14px;
  background: rgba(0, 119, 255, 0.1);
  color: var(--learn-blue);
  cursor: pointer;
  flex-shrink: 0;
  transition:
    background 0.15s ease,
    transform 0.15s ease;
}

.course-row__eye:hover {
  background: rgba(0, 119, 255, 0.2);
  transform: scale(1.06);
}

.course-row__eye:focus-visible {
  outline: 2px solid var(--learn-blue);
  outline-offset: 2px;
}

.course-row__eye-icon {
  width: 1.35rem;
  height: 1.35rem;
}

.course-row__title {
  margin: 0;
  font-size: clamp(1.15rem, 2vw, 1.35rem);
  font-weight: 800;
  line-height: 1.25;
  color: var(--text-main);
}

.course-row__desc {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.5;
  color: var(--text-muted);
}

.course-row__progress {
  display: grid;
  gap: 0.45rem;
  padding-top: 0.35rem;
}

.course-row__progress-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.82rem;
  font-weight: 700;
}

.course-row__progress-label {
  color: var(--text-muted);
}

.course-row__pct {
  color: var(--learn-blue);
}

.course-row__bar {
  height: 0.42rem;
  border-radius: 999px;
  background: rgba(0, 119, 255, 0.14);
  overflow: hidden;
}

.course-row__bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--learn-blue) 0%, #4db8ff 100%);
  transition: width 0.45s ease;
}

.course-row__foot {
  display: flex;
  justify-content: flex-end;
  padding-top: 0.35rem;
}

.course-row__soon {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
}

.learn__empty {
  text-align: center;
  color: var(--text-muted);
  padding: 2.5rem 1rem;
  background: #fff;
  border-radius: 20px;
  border: 1px dashed rgba(0, 119, 255, 0.28);
}

@media (max-width: 800px) {
  .course-row {
    grid-template-columns: 1fr;
  }

  .course-row__media {
    min-height: 7.5rem;
  }
}

@media (max-width: 560px) {
  .learn {
    --learn-radius: 32px;
    --learn-panel-outer: 28px;
    --learn-panel-inner: 22px;
    --learn-filters-offset: -1.35rem;
  }

  .learn__intro {
    padding: 1.5rem 0 2.25rem;
  }

  .learn__intro-card {
    padding: 1.35rem 1.25rem 1.5rem;
  }

  .learn__filters {
    padding: 0.55rem 0.6rem;
  }

  .course-row__body {
    padding: 1rem 1.05rem 1.1rem;
  }
}
</style>
