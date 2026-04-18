<script lang="ts">
import type { RoadmapPhase } from "$lib/content/courses";

type Props = {
  open: boolean;
  courseTitle: string;
  phases: RoadmapPhase[];
  progress: number;
  onClose: () => void;
};

let { open, courseTitle, phases, progress, onClose }: Props = $props();

let dialogEl: HTMLDialogElement | undefined = $state();
const totalLessons = $derived(
  phases.reduce((sum, phase) => sum + phase.lessons.length, 0),
);
const fsAsset = (absolutePath: string) =>
  `/@fs/${encodeURI(absolutePath.replaceAll("\\", "/"))}`;
const roadmapTaskCamDone = fsAsset(
  "C:\\Users\\Пользователь\\.cursor\\projects\\c-Users-OneDrive-Desktop-first-grant-project\\assets\\c__Users______________AppData_Roaming_Cursor_User_workspaceStorage_11f4006f2e4f96c804866e65ff127d41_images_Level-d90b80ce-ce66-4982-a510-6d8f39d54aad.png",
);
const roadmapTaskBookDone = fsAsset(
  "C:\\Users\\Пользователь\\.cursor\\projects\\c-Users-OneDrive-Desktop-first-grant-project\\assets\\c__Users______________AppData_Roaming_Cursor_User_workspaceStorage_11f4006f2e4f96c804866e65ff127d41_images_Level__1_-77c02201-681b-4213-9376-ef6a2f05df0f.png",
);
const roadmapTaskBookTodo = fsAsset(
  "C:\\Users\\Пользователь\\.cursor\\projects\\c-Users-OneDrive-Desktop-first-grant-project\\assets\\c__Users______________AppData_Roaming_Cursor_User_workspaceStorage_11f4006f2e4f96c804866e65ff127d41_images_Level__2_-deb48641-3bb7-46bf-8aab-46131a3ec107.png",
);
const roadmapTaskBookTodoAlt = fsAsset(
  "C:\\Users\\Пользователь\\.cursor\\projects\\c-Users-OneDrive-Desktop-first-grant-project\\assets\\c__Users______________AppData_Roaming_Cursor_User_workspaceStorage_11f4006f2e4f96c804866e65ff127d41_images_Level__3_-a8afaf07-4d94-4d66-bab5-a08657e9f9f4.png",
);
const roadmapAvatar = fsAsset(
  "C:\\Users\\Пользователь\\.cursor\\projects\\c-Users-OneDrive-Desktop-first-grant-project\\assets\\c__Users______________AppData_Roaming_Cursor_User_workspaceStorage_11f4006f2e4f96c804866e65ff127d41_images_1772115106888-019c9a49-95d5-7fd6-a56b-e0daea600bd9-no-bg-preview__carve.photos__1-1c0d5a05-d6d6-40da-b53d-353e3dd194dd.png",
);
const routeNodes = [
  { x: 342, y: 120, doneIcon: roadmapTaskCamDone, todoIcon: roadmapTaskBookTodo, label: "lesson" },
  { x: 264, y: 210, doneIcon: roadmapTaskBookDone, todoIcon: roadmapTaskBookTodo, label: "lesson" },
  { x: 350, y: 300, doneIcon: roadmapTaskBookDone, todoIcon: roadmapTaskBookTodoAlt, label: "chest" },
  { x: 436, y: 390, doneIcon: roadmapTaskCamDone, todoIcon: roadmapTaskBookTodo, label: "practice" },
  { x: 358, y: 480, doneIcon: roadmapTaskBookDone, todoIcon: roadmapTaskBookTodoAlt, label: "review" },
];
const completedNodes = $derived(
  Math.max(1, Math.round((progress / 100) * routeNodes.length)),
);

$effect(() => {
  if (!dialogEl) return;
  if (open) {
    dialogEl.showModal();
  } else if (dialogEl.open) {
    dialogEl.close();
  }
});

function onDialogClick(e: MouseEvent) {
  if (e.target === dialogEl) onClose();
}

function onNativeClose() {
  onClose();
}
</script>

<dialog
  bind:this={dialogEl}
  class="roadmap-dialog"
  aria-labelledby="roadmap-title"
  onclick={onDialogClick}
  onclose={onNativeClose}
>
  <div class="roadmap-dialog__inner">
    <header class="roadmap-dialog__head glass">
      <div class="roadmap-dialog__meta">
        <p class="roadmap-dialog__eyebrow">Roadmap</p>
        <h2 id="roadmap-title">{courseTitle}</h2>
        <p class="roadmap-dialog__subtitle">
          {phases.length} этапа • {totalLessons} уроков
        </p>
      </div>
      <div class="roadmap-dialog__chips">
        <span>{phases.length} блока</span>
        <span>{totalLessons} уроков</span>
      </div>
    </header>

    <div class="roadmap-dialog__body">
      <section class="roadmap-map glass" aria-label="Графическая дорожная карта">
        <h3 class="roadmap-map__title">Начальный уровень</h3>

        <svg class="roadmap-map__path" viewBox="0 0 700 620" aria-hidden="true">
          <path
            d="M350 560 C 430 506, 448 453, 390 395 C 334 340, 263 304, 303 246 C 338 195, 418 165, 372 118"
            fill="none"
            stroke="#0077FF"
            stroke-width="10"
            stroke-dasharray="18 16"
            stroke-linecap="round"
          />
        </svg>

        <img class="roadmap-map__avatar" src={roadmapAvatar} alt="" aria-hidden="true" />

        {#each routeNodes as node, idx}
          <button
            type="button"
            class="roadmap-map__node"
            class:roadmap-map__node--done={idx < completedNodes}
            class:roadmap-map__node--next={idx === completedNodes}
            style:left="{node.x}px"
            style:top="{node.y}px"
            aria-label={`Задание ${idx + 1}`}
          >
            <img src={idx < completedNodes ? node.doneIcon : node.todoIcon} alt="" />
            {#if idx < completedNodes}
              <i>✓</i>
            {/if}
          </button>
        {/each}
      </section>

    </div>

    <footer class="roadmap-dialog__foot">
      <button
        type="button"
        class="roadmap-dialog__close"
        aria-label="Открыть roadmap"
        onclick={onClose}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" width="28" height="28">
          <path
            d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linejoin="round"
          />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9" />
        </svg>
      </button>

      <button type="button" class="roadmap-dialog__ok" onclick={onClose}>
        Открыть курс
      </button>
    </footer>
  </div>
</dialog>

<style>
.roadmap-dialog {
  margin: auto;
  max-width: min(760px, calc(100vw - 2rem));
  max-height: min(88vh, 760px);
  padding: 0;
  border: none;
  border-radius: 1.7rem;
  background: transparent;
  box-shadow: none;
}

.roadmap-dialog::backdrop {
  background: rgba(11, 18, 32, 0.42);
  backdrop-filter: blur(10px);
}

.roadmap-dialog__inner {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  max-height: min(88vh, 760px);
  border-radius: 1.7rem;
  background: linear-gradient(180deg, #edf4ff 0%, #f7faff 100%);
  border: 1px solid rgba(255, 255, 255, 0.78);
  box-shadow: 0 32px 72px rgba(0, 73, 168, 0.25);
  overflow: hidden;
}

.glass {
  background: rgba(255, 255, 255, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.roadmap-dialog__head {
  display: none;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 1.15rem 1rem;
  border-bottom: 1px solid rgba(0, 123, 255, 0.12);
}

.roadmap-dialog__meta {
  display: grid;
  gap: 0.28rem;
}

.roadmap-dialog__eyebrow {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--brand-blue);
}

.roadmap-dialog__head h2 {
  margin: 0;
  font-size: clamp(1.12rem, 2.6vw, 1.4rem);
  line-height: 1.18;
  font-weight: 800;
  color: var(--text-main);
}

.roadmap-dialog__subtitle {
  margin: 0;
  font-size: 0.84rem;
  color: var(--text-muted);
}

.roadmap-dialog__chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.4rem;
}

.roadmap-dialog__chips span {
  padding: 0.35rem 0.62rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #0858c7;
  background: rgba(0, 130, 255, 0.12);
}

.roadmap-dialog__body {
  padding: 0.7rem;
  overflow-y: auto;
}

.roadmap-map {
  position: relative;
  height: 560px;
  margin-bottom: 0;
  border-radius: 27px;
  background: #c8ccd6;
  overflow: hidden;
}

.roadmap-map__title {
  margin: 0;
  padding: 0.95rem 1.05rem;
  font-size: 1.2rem;
  font-weight: 800;
  color: #5e6166;
}

.roadmap-map__path {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.roadmap-map__avatar {
  position: absolute;
  left: 42px;
  bottom: 36px;
  width: 140px;
  height: auto;
  object-fit: contain;
}

.roadmap-map__node {
  position: absolute;
  width: 72px;
  height: 72px;
  padding: 0;
  border: none;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: transparent;
  box-shadow: none;
  transform: translate(-50%, -50%);
  cursor: pointer;
  animation: roadmapNodeFloat 2.6s ease-in-out infinite;
}

.roadmap-map__node--done {
  animation: roadmapNodeDonePulse 2.2s ease-in-out infinite;
}

.roadmap-map__node--next {
  animation: roadmapNodeNextBounce 1.35s ease-in-out infinite;
}

.roadmap-map__node:focus-visible {
  outline: 3px solid #0077ff;
  outline-offset: 2px;
}

.roadmap-map__node img {
  width: 72px;
  height: 72px;
  object-fit: contain;
}

.roadmap-map__node i {
  position: absolute;
  right: 2px;
  bottom: 4px;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #e8ebf1;
  color: #0777eb;
  font-size: 13px;
  font-style: normal;
  font-weight: 900;
}

@keyframes roadmapNodeFloat {
  0%,
  100% {
    transform: translate(-50%, -50%);
  }
  50% {
    transform: translate(-50%, calc(-50% - 3px));
  }
}

@keyframes roadmapNodeDonePulse {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
    filter: drop-shadow(0 0 0 rgba(0, 119, 255, 0));
  }
  50% {
    transform: translate(-50%, calc(-50% - 2px)) scale(1.04);
    filter: drop-shadow(0 0 8px rgba(0, 119, 255, 0.28));
  }
}

@keyframes roadmapNodeNextBounce {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
  40% {
    transform: translate(-50%, calc(-50% - 6px)) scale(1.06);
  }
  70% {
    transform: translate(-50%, calc(-50% + 1px)) scale(0.98);
  }
}

.roadmap-dialog__foot {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 0.7rem 0.7rem;
  border-top: none;
  margin-top: -70px;
  position: relative;
  z-index: 2;
}

.roadmap-dialog__close {
  display: grid;
  place-items: center;
  width: 111px;
  height: 58px;
  border: 2px solid #0082ff;
  border-radius: 35px;
  background: #fff;
  color: #0c67df;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.roadmap-dialog__close:hover {
  transform: translateY(-1px);
}

.roadmap-dialog__ok {
  width: 418px;
  height: 58px;
  border: 2px solid #0082ff;
  border-radius: 35px;
  background: #0082ff;
  color: #fff;
  font-weight: 800;
  font-size: 22px;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.roadmap-dialog__ok:hover {
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .roadmap-dialog {
    max-width: calc(100vw - 1rem);
  }

  .roadmap-dialog__chips {
    justify-content: flex-start;
  }

  .roadmap-map {
    height: 520px;
  }

  .roadmap-map__avatar {
    width: 120px;
    left: 18px;
    bottom: 50px;
  }

  .roadmap-dialog__foot {
    margin-top: -62px;
  }

  .roadmap-dialog__ok {
    width: calc(100vw - 140px);
    max-width: 418px;
    font-size: 18px;
  }

  .roadmap-map__node,
  .roadmap-map__node img {
    width: 58px;
    height: 58px;
  }
}
</style>
