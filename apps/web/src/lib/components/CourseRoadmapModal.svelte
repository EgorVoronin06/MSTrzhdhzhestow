<script lang="ts">
import type { RoadmapPhase } from "$lib/content/courses";

type Props = {
  open: boolean;
  courseTitle: string;
  phases: RoadmapPhase[];
  onClose: () => void;
};

let { open, courseTitle, phases, onClose }: Props = $props();

let dialogEl: HTMLDialogElement | undefined = $state();

$effect(() => {
  if (!dialogEl) {
    return;
  }
  if (open) {
    dialogEl.showModal();
  } else if (dialogEl.open) {
    dialogEl.close();
  }
});

function onDialogClick(e: MouseEvent) {
  if (e.target === dialogEl) {
    onClose();
  }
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
    <header class="roadmap-dialog__head">
      <div>
        <p class="roadmap-dialog__eyebrow">Дорожная карта</p>
        <h2 id="roadmap-title">{courseTitle}</h2>
      </div>
      <button
        type="button"
        class="roadmap-dialog__close"
        aria-label="Закрыть"
        onclick={onClose}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </header>

    <div class="roadmap-dialog__body">
      <ol class="roadmap-timeline">
        {#each phases as phase, pi}
          <li class="roadmap-phase">
            <div class="roadmap-phase__marker">
              <span class="roadmap-phase__dot"></span>
              {#if pi < phases.length - 1}
                <span class="roadmap-phase__line" aria-hidden="true"></span>
              {/if}
            </div>
            <div class="roadmap-phase__content">
              <h3>{phase.title}</h3>
              <ul>
                {#each phase.lessons as lesson}
                  <li>{lesson}</li>
                {/each}
              </ul>
            </div>
          </li>
        {/each}
      </ol>
    </div>

    <footer class="roadmap-dialog__foot">
      <button type="button" class="roadmap-dialog__ok" onclick={onClose}>
        Понятно
      </button>
    </footer>
  </div>
</dialog>

<style>
.roadmap-dialog {
  margin: auto;
  max-width: min(520px, calc(100vw - 2rem));
  max-height: min(85vh, 720px);
  padding: 0;
  border: none;
  border-radius: 1.5rem;
  background: transparent;
  box-shadow: none;
}

.roadmap-dialog::backdrop {
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(6px);
}

.roadmap-dialog__inner {
  display: grid;
  grid-template-rows: auto 1fr auto;
  max-height: min(85vh, 720px);
  border-radius: 1.5rem;
  background: #fff;
  box-shadow: 0 24px 64px rgba(0, 86, 180, 0.22);
  overflow: hidden;
}

.roadmap-dialog__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.35rem 1.35rem 1rem;
  background: linear-gradient(
    135deg,
    var(--brand-blue) 0%,
    var(--brand-blue-deep) 100%
  );
  color: #fff;
}

.roadmap-dialog__eyebrow {
  margin: 0 0 0.35rem;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.92;
}

.roadmap-dialog__head h2 {
  margin: 0;
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  line-height: 1.2;
  font-weight: 800;
}

.roadmap-dialog__close {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 0.85rem;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  cursor: pointer;
  transition: background 0.15s ease;
}

.roadmap-dialog__close:hover {
  background: rgba(255, 255, 255, 0.32);
}

.roadmap-dialog__body {
  padding: 1.25rem 1.35rem 1rem;
  overflow-y: auto;
}

.roadmap-timeline {
  margin: 0;
  padding: 0;
  list-style: none;
}

.roadmap-phase {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem 1rem;
}

.roadmap-phase + .roadmap-phase {
  margin-top: 0.25rem;
}

.roadmap-phase__marker {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 1.25rem;
  padding-top: 0.35rem;
}

.roadmap-phase__dot {
  width: 0.85rem;
  height: 0.85rem;
  border-radius: 999px;
  background: var(--brand-blue);
  box-shadow: 0 0 0 4px rgba(0, 123, 255, 0.2);
  flex-shrink: 0;
}

.roadmap-phase__line {
  flex: 1;
  width: 3px;
  min-height: 2.5rem;
  margin: 0.35rem 0;
  border-radius: 999px;
  background: linear-gradient(
    180deg,
    rgba(0, 123, 255, 0.45),
    rgba(0, 123, 255, 0.12)
  );
}

.roadmap-phase__content h3 {
  margin: 0 0 0.5rem;
  font-size: 1.02rem;
  font-weight: 800;
  color: var(--text-main);
}

.roadmap-phase__content ul {
  margin: 0;
  padding: 0 0 1rem 1rem;
  color: var(--text-muted);
  font-size: 0.94rem;
  line-height: 1.45;
}

.roadmap-phase__content li {
  margin-bottom: 0.35rem;
}

.roadmap-dialog__foot {
  padding: 0.85rem 1.35rem 1.25rem;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.roadmap-dialog__ok {
  width: 100%;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 999px;
  background: var(--brand-blue);
  color: #fff;
  font-weight: 800;
  font-size: 1rem;
  cursor: pointer;
  transition:
    background 0.15s ease,
    transform 0.15s ease;
}

.roadmap-dialog__ok:hover {
  background: var(--brand-blue-deep);
  transform: translateY(-1px);
}
</style>
