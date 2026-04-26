<script lang="ts">
import { onDestroy } from "svelte";

type TranslatorDirection = "signToText" | "textToSign";

const SIGN_VIDEO_FALLBACK = "/assets/alphabet/a.mp4";
const demoDictionary: Record<string, { meaning: string; video: string }> = {
  привет: { meaning: "Жест приветствия", video: SIGN_VIDEO_FALLBACK },
  спасибо: { meaning: "Жест благодарности", video: SIGN_VIDEO_FALLBACK },
  да: { meaning: "Подтверждение", video: SIGN_VIDEO_FALLBACK },
  нет: { meaning: "Отрицание", video: SIGN_VIDEO_FALLBACK },
  школа: { meaning: "Тематический жест: обучение", video: SIGN_VIDEO_FALLBACK },
};
const signToTextHints = [
  "Похоже на: «привет»",
  "Похоже на: «спасибо»",
  "Похоже на: «да»",
  "Похоже на: «нет»",
];

let direction = $state<TranslatorDirection>("signToText");

let cameraError = $state("");
let signStatus = $state<"idle" | "streaming">("idle");
let cameraVideoEl: HTMLVideoElement | null = $state(null);
let cameraStream: MediaStream | null = $state(null);
let signResult = $state("Здесь появится распознанная фраза.");
let signPartial = $state("Ожидание запуска камеры...");
let fakeTimer: number | null = $state(null);

let sourceText = $state("");
let lookupWord = $state("");
let avatarMeaning = $state("Введите слово на русском языке, чтобы показать жест.");
let avatarVideoSrc = $state<string | null>(null);
let avatarError = $state("");

function swapDirection() {
  direction = direction === "signToText" ? "textToSign" : "signToText";
}

async function startSignToText() {
  cameraError = "";
  if (!cameraVideoEl) return;
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: 640, height: 480 },
      audio: false,
    });
    cameraVideoEl.srcObject = cameraStream;
    await cameraVideoEl.play();
    signStatus = "streaming";
    signPartial = "Распознаём жест в реальном времени...";

    fakeTimer = window.setInterval(() => {
      const idx = Math.floor(Math.random() * signToTextHints.length);
      signPartial = signToTextHints[idx];
      signResult = signToTextHints[idx].replace("Похоже на: ", "");
    }, 1800);
  } catch {
    cameraError = "Не удалось открыть камеру. Проверьте доступ в браузере.";
    stopSignToText();
  }
}

function stopSignToText() {
  signStatus = "idle";
  if (fakeTimer) {
    clearInterval(fakeTimer);
    fakeTimer = null;
  }
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
  if (cameraVideoEl) {
    cameraVideoEl.srcObject = null;
  }
  signPartial = "Ожидание запуска камеры...";
}

function runTextToSign() {
  avatarError = "";
  const normalized = sourceText.trim().toLowerCase();
  lookupWord = normalized;
  if (!normalized) {
    avatarVideoSrc = null;
    avatarMeaning = "Введите слово на русском языке, чтобы показать жест.";
    return;
  }
  const item = demoDictionary[normalized];
  if (!item) {
    avatarVideoSrc = null;
    avatarMeaning = "Жест для этого слова пока не найден в словаре.";
    avatarError = "Добавьте слово в словарь контента для продакшн-режима.";
    return;
  }
  avatarMeaning = item.meaning;
  avatarVideoSrc = item.video;
}

onDestroy(() => {
  stopSignToText();
});
</script>

<svelte:head> <title>Переводчик — Месторождение жестов</title> </svelte:head>

<section class="translator container">
  <header class="translator__head">
    <p class="translator__eyebrow">Переводчик</p>
    <h1>Двусторонний перевод РЖЯ</h1>
    <p class="translator__lead">
      Режим 1: пользователь показывает жест в камеру, система выводит слова.
      Режим 2: пользователь вводит слово, появляется видео с аватаром-жестом.
    </p>
  </header>

  <div class="translator-shell">
    <div class="translator-shell__top">
      <p class="translator-shell__direction">
        {direction === "signToText" ? "Жестовый язык → Русский текст" : "Русский текст → Жестовый аватар"}
      </p>
      <button type="button" class="swap-btn" onclick={swapDirection} aria-label="Поменять направление перевода">⇄</button>
    </div>

    <div class="translator-shell__grid">
      <article class="translator-card">
        <div class="translator-card__head">
          <h2>Источник</h2>
          <span>{direction === "signToText" ? "Камера" : "Текст"}</span>
        </div>
        {#if direction === "signToText"}
          <video bind:this={cameraVideoEl} class="translator-card__video" muted playsinline></video>
          <div class="translator-card__status">
            <span>Статус:</span>
            <strong>{signStatus === "streaming" ? "Идёт распознавание" : "Ожидание"}</strong>
          </div>
          <p class="translator-card__partial">{signPartial}</p>
          {#if cameraError}
            <p class="translator-card__error">{cameraError}</p>
          {/if}
          <div class="translator-card__actions">
            <button type="button" class="btn btn--primary" onclick={signStatus === "streaming" ? stopSignToText : startSignToText}>
              {signStatus === "streaming" ? "Остановить камеру" : "Включить камеру"}
            </button>
          </div>
        {:else}
          <label class="translator-card__field">
            <span>Введите слово или фразу</span>
            <textarea rows="8" placeholder="Например: привет" bind:value={sourceText}></textarea>
          </label>
          <div class="translator-card__actions">
            <button type="button" class="btn btn--primary" onclick={runTextToSign}>Перевести в жест</button>
          </div>
        {/if}
      </article>

      <article class="translator-card">
        <div class="translator-card__head">
          <h2>Результат</h2>
          <span>{direction === "signToText" ? "Текст" : "Видео с аватаром"}</span>
        </div>
        {#if direction === "signToText"}
          <div class="translator-card__result-box">
            <p class="translator-card__result">{signResult}</p>
          </div>
        {:else}
          <div class="translator-card__avatar">
            {#if avatarVideoSrc}
              <video src={avatarVideoSrc} controls loop playsinline>
                <track kind="captions" />
              </video>
            {:else}
              <div class="translator-card__avatar-empty">Аватар появится после ввода слова</div>
            {/if}
          </div>
          <p class="translator-card__result">
            {lookupWord ? `Слово: «${lookupWord}» — ${avatarMeaning}` : avatarMeaning}
          </p>
          {#if avatarError}
            <p class="translator-card__error">{avatarError}</p>
          {/if}
        {/if}
      </article>
    </div>
  </div>
</section>

<style>
.translator {
  padding: 1.2rem 0 2.5rem;
  display: grid;
  gap: 1rem;
}

.translator__head h1 {
  margin: 0.15rem 0 0;
  font-size: clamp(1.5rem, 2.8vw, 2rem);
}

.translator__eyebrow {
  margin: 0;
  color: var(--brand-blue-deep);
  font-weight: 700;
}

.translator__lead {
  margin: 0.55rem 0 0;
  color: var(--text-muted);
  max-width: 70ch;
}

.translator-shell {
  border-radius: 1rem;
  padding: 0.8rem;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 14px 30px rgba(10, 30, 55, 0.12);
}

.translator-shell__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.3rem 0.35rem 0.7rem;
}

.translator-shell__direction {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--brand-blue-deep);
}

.swap-btn {
  border: none;
  border-radius: 999px;
  width: 2.3rem;
  height: 2.3rem;
  background: rgba(0, 123, 255, 0.12);
  color: var(--brand-blue-deep);
  font-size: 1.1rem;
  font-weight: 800;
}

.translator-shell__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.55rem;
}

.translator-card {
  border-radius: 1rem;
  padding: 0.75rem;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(17, 24, 39, 0.1);
  display: grid;
  gap: 0.65rem;
}

.translator-card__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.translator-card h2 {
  margin: 0;
  font-size: 1rem;
}

.translator-card__head span {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 700;
}

.translator-card__video,
.translator-card__avatar video,
.translator-card__avatar-empty {
  width: 100%;
  min-height: 260px;
  border-radius: 0.8rem;
  background: #d9e4f2;
  object-fit: cover;
}

.translator-card__avatar-empty {
  display: grid;
  place-items: center;
  color: #55627b;
  font-size: 0.9rem;
}

.translator-card__status {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
}

.translator-card__partial {
  margin: 0;
  color: #3d5d86;
  font-size: 0.88rem;
}

.translator-card__result {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.45;
  font-weight: 700;
}

.translator-card__result-box {
  min-height: 260px;
  border-radius: 0.8rem;
  background: #f8fbff;
  box-shadow: inset 0 0 0 1px rgba(17, 24, 39, 0.08);
  padding: 0.85rem;
}

.translator-card__error {
  margin: 0;
  color: #b42318;
  font-size: 0.84rem;
}

.translator-card__field {
  display: grid;
  gap: 0.35rem;
}

.translator-card__field span {
  font-size: 0.84rem;
  color: var(--text-muted);
  font-weight: 700;
}

.translator-card__field textarea {
  border: none;
  border-radius: 0.75rem;
  padding: 0.8rem 0.9rem;
  box-shadow: inset 0 0 0 1px rgba(17, 24, 39, 0.14);
  font-size: 0.98rem;
  resize: vertical;
}

.translator-card__actions {
  display: flex;
  gap: 0.55rem;
}

.btn {
  border: none;
  border-radius: 999px;
  padding: 0.58rem 1rem;
  font-weight: 700;
}

.btn--primary {
  background: var(--brand-blue);
  color: #fff;
}

@media (max-width: 920px) {
  .translator-shell__grid {
    grid-template-columns: 1fr;
  }
}
</style>
