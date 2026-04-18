<script lang="ts">
import AiGesturePositiveBanner from "$lib/components/AiGesturePositiveBanner.svelte";
import InfoPage from "$lib/components/InfoPage.svelte";
import { onDestroy, tick } from "svelte";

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

const letters = [
  "А", "Б", "В", "Г", "Д", "Е", "Ё", "Ж", "З", "И", "Й",
  "К", "Л", "М", "Н", "О", "П", "Р", "С", "Т", "У", "Ф",
  "Х", "Ц", "Ч", "Ш", "Щ", "Ъ", "Ы", "Ь", "Э", "Ю", "Я",
];

let activeLetter = $state<string | null>(null);
let isTraining = $state(false);
let score = $state(0);
let positiveStreak = $state(0);
let cameraError = $state("");
let detectionLabel = $state("Ожидание запуска");
let detectionConfidence = $state(0);
const POSITIVE_CONFIDENCE = 68;
const POSITIVE_STREAK_FRAMES = 4;
const AI_ENGINE_LABEL = "MediaPipe Hands";
let cameraVideoEl: HTMLVideoElement | null = $state(null);
let cameraStream: MediaStream | null = $state(null);
let detectTimer: number | null = $state(null);
let sampleVideoEl: HTMLVideoElement | null = $state(null);
let avatarHostEl: HTMLDivElement | null = $state(null);
let avatarStatus = $state("Подготовка 3D-аватара...");
let avatarError = $state("");

const SAMPLE_VIDEO_URL = "/assets/alphabet/a.mp4";

type AvatarRuntime = {
  processFrameTask: number;
  resizeObserver: ResizeObserver | null;
  skeletonCanvas: HTMLCanvasElement | null;
  skeletonCtx: CanvasRenderingContext2D | null;
  holistic: {
    send: (input: { image: HTMLVideoElement }) => Promise<void>;
    setOptions?: (options: Record<string, unknown>) => void;
    onResults?: (callback: (result: {
      poseLandmarks?: unknown;
      faceLandmarks?: unknown;
      leftHandLandmarks?: unknown;
      rightHandLandmarks?: unknown;
    }) => void) => void;
    close?: () => void;
  };
  isDisposed: boolean;
};

let avatarRuntime: AvatarRuntime | null = null;
const POSE_CONNECTIONS: Array<[number, number]> = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24], [23, 25], [25, 27],
  [24, 26], [26, 28], [27, 31], [28, 32], [15, 17], [16, 18],
];
const HAND_CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20], [0, 17],
];
const FACE_CONTOUR_CONNECTIONS: Array<[number, number]> = [
  [10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454],
  [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400],
  [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172],
  [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103],
  [103, 67], [67, 109], [109, 10],
];
type Landmark2D = { x: number; y: number; visibility?: number };
type HandLandmark = { x: number; y: number; z: number };
type HandsRuntime = {
  hands: {
    send: (input: { image: HTMLVideoElement }) => Promise<void>;
    setOptions?: (options: Record<string, unknown>) => void;
    onResults?: (callback: (result: { multiHandLandmarks?: HandLandmark[][] }) => void) => void;
    close?: () => void;
  };
  isDisposed: boolean;
};

let handsRuntime: HandsRuntime | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(`Не удалось загрузить ${src}`)), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error(`Не удалось загрузить ${src}`));
    document.head.appendChild(script);
  });
}

function openLetterModal(letter: string) {
  activeLetter = letter;
  cameraError = "";
  score = 0;
  positiveStreak = 0;
  stopTraining();
}

function closeLetterModal() {
  stopTraining();
  disposeAvatarRuntime();
  activeLetter = null;
}

async function startTraining() {
  cameraError = "";
  if (!cameraVideoEl) return;
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: 640, height: 480 },
      audio: false,
    });
    cameraVideoEl.srcObject = cameraStream;
    await cameraVideoEl.play();
    isTraining = true;
    score = 0;
    positiveStreak = 0;
    detectionLabel = "Поиск руки в кадре...";
    detectionConfidence = 0;
    await initCameraDetection();
  } catch {
    cameraError = "Не удалось открыть камеру. Проверьте доступ в браузере.";
    stopTraining();
  }
}

function stopTraining() {
  isTraining = false;
  if (detectTimer) {
    clearTimeout(detectTimer);
    detectTimer = null;
  }
  handsRuntime?.hands.close?.();
  handsRuntime = null;
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
  if (cameraVideoEl) {
    cameraVideoEl.srcObject = null;
  }
  detectionLabel = "Тренировка остановлена";
  detectionConfidence = 0;
  positiveStreak = 0;
}

function disposeAvatarRuntime() {
  if (!avatarRuntime) return;
  avatarRuntime.isDisposed = true;
  clearTimeout(avatarRuntime.processFrameTask);
  avatarRuntime.resizeObserver?.disconnect();
  avatarRuntime.holistic.close?.();
  avatarRuntime.skeletonCtx?.clearRect(0, 0, avatarRuntime.skeletonCanvas?.width ?? 0, avatarRuntime.skeletonCanvas?.height ?? 0);
  avatarRuntime.skeletonCanvas?.remove();
  avatarRuntime = null;
}

function dist2(a: HandLandmark, b: HandLandmark): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

/** Сгиб относительно запястья: кончик ближе к запястью, чем PIP — палец согнут. */
function isFingerFolded(landmarks: HandLandmark[], tip: number, pip: number): boolean {
  const wrist = landmarks[0];
  return dist2(landmarks[tip], wrist) < dist2(landmarks[pip], wrist) * 0.92;
}

function estimateLetterAConfidence(landmarks: HandLandmark[]): number {
  if (landmarks.length < 21) return 0;
  const indexFolded = isFingerFolded(landmarks, 8, 6);
  const middleFolded = isFingerFolded(landmarks, 12, 10);
  const ringFolded = isFingerFolded(landmarks, 16, 14);
  const pinkyFolded = isFingerFolded(landmarks, 20, 18);
  const wrist = landmarks[0];
  const thumbExtended =
    dist2(landmarks[4], wrist) > dist2(landmarks[3], wrist) * 1.03 &&
    dist2(landmarks[4], landmarks[5]) > dist2(landmarks[3], landmarks[5]) * 0.85;

  const foldedCount = [indexFolded, middleFolded, ringFolded, pinkyFolded].filter(Boolean).length;
  const base = foldedCount / 4;
  const thumbBoost = thumbExtended ? 0.28 : 0;
  return Math.max(0, Math.min(1, base * 0.72 + thumbBoost));
}

async function initCameraDetection() {
  if (!cameraVideoEl) return;
  try {
    await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js");
    const HandsCtor = (window as unknown as {
      Hands?: new (args: { locateFile: (file: string) => string }) => HandsRuntime["hands"];
    }).Hands;
    if (!HandsCtor) throw new Error("MediaPipe Hands не загрузился.");

    const hands = new HandsCtor({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });
    hands.setOptions?.({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
      selfieMode: true,
    } as Record<string, unknown>);

    const runtime: HandsRuntime = { hands, isDisposed: false };
    handsRuntime = runtime;
    hands.onResults?.((result) => {
      if (runtime.isDisposed || !isTraining) return;
      const landmarks = result.multiHandLandmarks?.[0];
      if (!landmarks) {
        detectionLabel = "Рука не найдена";
        detectionConfidence = 0;
        positiveStreak = 0;
        score = Math.round(score * 0.82);
        return;
      }

      const rawConfidence = estimateLetterAConfidence(landmarks);
      const letter = activeLetter ?? "А";
      const confidence =
        letter === "А" ? rawConfidence : Math.min(0.42, rawConfidence * 0.45);
      const confidencePercent = Math.round(confidence * 100);
      detectionConfidence = confidencePercent;
      if (letter === "А" && confidencePercent >= POSITIVE_CONFIDENCE) {
        positiveStreak += 1;
      } else {
        positiveStreak = 0;
      }
      if (letter === "А") {
        if (confidencePercent >= 72) {
          detectionLabel = "ИИ: буква А (уверенно)";
        } else if (confidencePercent >= 48) {
          detectionLabel = "ИИ: похоже на букву А";
        } else {
          detectionLabel = "ИИ: жест не совпадает с А";
        }
      } else {
        detectionLabel = `ИИ: кисть в кадре — модель для «${letter}» готовится`;
      }
      score = Math.round(score * 0.22 + confidencePercent * 0.78);
    });

    const processFrame = async () => {
      if (!cameraVideoEl || !isTraining || runtime.isDisposed) return;
      if (!cameraVideoEl.paused && cameraVideoEl.readyState >= 2) {
        await hands.send({ image: cameraVideoEl });
      }
      detectTimer = window.setTimeout(() => {
        void processFrame();
      }, 80);
    };
    void processFrame();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Неизвестная ошибка.";
    cameraError = `Ошибка модели распознавания: ${message}`;
  }
}

function drawPoseSkeleton(
  runtime: AvatarRuntime,
  poseLandmarks?: Landmark2D[],
  leftHandLandmarks?: Landmark2D[],
  rightHandLandmarks?: Landmark2D[],
  faceLandmarks?: Landmark2D[],
) {
  if (!runtime.skeletonCanvas || !runtime.skeletonCtx) return;
  const ctx = runtime.skeletonCtx;
  const canvas = runtime.skeletonCanvas;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const width = canvas.width;
  const height = canvas.height;
  const drawConnections = (points: Landmark2D[] | undefined, connections: Array<[number, number]>, color: string, lineWidth: number, minVisibility = 0.2) => {
    if (!points || points.length === 0) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    for (const [a, b] of connections) {
      const p1 = points[a];
      const p2 = points[b];
      if (!p1 || !p2) continue;
      if ((p1.visibility ?? 1) < minVisibility || (p2.visibility ?? 1) < minVisibility) continue;
      ctx.beginPath();
      ctx.moveTo(p1.x * width, p1.y * height);
      ctx.lineTo(p2.x * width, p2.y * height);
      ctx.stroke();
    }
  };

  const drawPoints = (points: Landmark2D[] | undefined, color: string, radius: number, minVisibility = 0.2) => {
    if (!points || points.length === 0) return;
    ctx.fillStyle = color;
    for (const point of points) {
      if ((point.visibility ?? 1) < minVisibility) continue;
      ctx.beginPath();
      ctx.arc(point.x * width, point.y * height, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawConnections(faceLandmarks, FACE_CONTOUR_CONNECTIONS, "rgba(90, 90, 90, 0.85)", 1.2, 0);
  drawPoints(faceLandmarks, "rgba(110, 110, 110, 0.6)", 0.8, 0);

  drawConnections(poseLandmarks, POSE_CONNECTIONS, "rgba(0, 126, 255, 0.95)", 2.3);
  drawPoints(poseLandmarks, "rgba(20, 20, 20, 0.95)", 2.8);

  drawConnections(leftHandLandmarks, HAND_CONNECTIONS, "rgba(20, 170, 70, 0.95)", 2.1, 0);
  drawPoints(leftHandLandmarks, "rgba(20, 170, 70, 0.95)", 2.2, 0);

  drawConnections(rightHandLandmarks, HAND_CONNECTIONS, "rgba(255, 120, 0, 0.95)", 2.1, 0);
  drawPoints(rightHandLandmarks, "rgba(255, 120, 0, 0.95)", 2.2, 0);

  if (!poseLandmarks?.length && !leftHandLandmarks?.length && !rightHandLandmarks?.length && !faceLandmarks?.length) {
    ctx.fillStyle = "rgba(80, 80, 80, 0.9)";
    ctx.font = "14px Arial";
    ctx.fillText("Не удалось найти точки в кадре", 12, 24);
  }
}

async function initAvatarFromSample() {
  if (!avatarHostEl || !sampleVideoEl) return;
  avatarError = "";
  avatarStatus = "Подготовка скелета MediaPipe...";
  disposeAvatarRuntime();

  try {
    await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/holistic/holistic.js");
    const HolisticCtor = (window as unknown as { Holistic?: new (args: { locateFile: (file: string) => string }) => AvatarRuntime["holistic"] }).Holistic;
    if (!HolisticCtor) {
      throw new Error("MediaPipe Holistic не загрузился.");
    }

    avatarHostEl.innerHTML = "";
    avatarHostEl.style.position = "relative";
    avatarHostEl.style.background = "#ffffff";
    const skeletonCanvas = document.createElement("canvas");
    skeletonCanvas.style.position = "absolute";
    skeletonCanvas.style.inset = "0";
    skeletonCanvas.style.width = "100%";
    skeletonCanvas.style.height = "100%";
    skeletonCanvas.style.pointerEvents = "none";
    avatarHostEl.appendChild(skeletonCanvas);
    const skeletonCtx = skeletonCanvas.getContext("2d");

    const updateRendererSize = () => {
      if (!avatarHostEl) return;
      const width = avatarHostEl.clientWidth;
      const height = avatarHostEl.clientHeight;
      skeletonCanvas.width = width;
      skeletonCanvas.height = height;
    };
    updateRendererSize();

    const holistic = new HolisticCtor({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/holistic/${file}`,
    });
    holistic.setOptions?.({
      modelComplexity: 1,
      smoothLandmarks: true,
      refineFaceLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    const runtime: AvatarRuntime = {
      processFrameTask: 0,
      resizeObserver: null,
      skeletonCanvas,
      skeletonCtx,
      holistic,
      isDisposed: false,
    };
    avatarRuntime = runtime;

    holistic.onResults?.((results: {
      poseLandmarks?: unknown;
      faceLandmarks?: unknown;
      leftHandLandmarks?: unknown;
      rightHandLandmarks?: unknown;
    }) => {
      if (runtime.isDisposed) return;
      drawPoseSkeleton(
        runtime,
        results.poseLandmarks as Landmark2D[] | undefined,
        results.leftHandLandmarks as Landmark2D[] | undefined,
        results.rightHandLandmarks as Landmark2D[] | undefined,
        results.faceLandmarks as Landmark2D[] | undefined,
      );
    });

    const processFrame = async () => {
      if (!sampleVideoEl || runtime.isDisposed) return;
      if (!sampleVideoEl.paused && sampleVideoEl.readyState >= 2) {
        await holistic.send({ image: sampleVideoEl });
      }
      runtime.processFrameTask = window.setTimeout(() => {
        void processFrame();
      }, 34);
    };

    runtime.resizeObserver = new ResizeObserver(updateRendererSize);
    runtime.resizeObserver.observe(avatarHostEl);
    sampleVideoEl.currentTime = 0;
    await sampleVideoEl.play();
    avatarStatus = "Скелет MediaPipe отображается";
    void processFrame();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Неизвестная ошибка.";
    avatarError = `Не удалось запустить скелет: ${message}`;
    avatarStatus = "Ошибка инициализации скелета";
    console.error(error);
  }
}

$effect(() => {
  if (activeLetter !== "А") {
    disposeAvatarRuntime();
    avatarError = "";
    return;
  }
  void (async () => {
    await tick();
    await initAvatarFromSample();
  })();
});

onDestroy(() => {
  disposeAvatarRuntime();
  stopTraining();
});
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

<section class="alphabet-cards">
  <div class="container">
    <ul class="alphabet-cards__grid" aria-label="Карточки букв русского алфавита">
      {#each letters as letter, index}
        <li class="alphabet-card">
          <div class="alphabet-card__body">
            <h2>{letter}</h2>
            <p class="alphabet-card__label">Буква алфавита</p>
            <p class="alphabet-card__desc">
              Жест для буквы «{letter}». Карточка {index + 1} из 33.
            </p>

            <div class="alphabet-card__meta">
              <span>1 жест</span>
              <span>базовый</span>
            </div>

            <div class="alphabet-card__progress">
              <div class="alphabet-card__progress-head">
                <span>Прогресс</span>
                <span>0%</span>
              </div>
              <div class="alphabet-card__bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                <span class="alphabet-card__bar-fill"></span>
              </div>
            </div>

            <button type="button" class="alphabet-card__open" onclick={() => openLetterModal(letter)}>
              Открыть
            </button>
          </div>
        </li>
      {/each}
    </ul>
  </div>
</section>

{#if activeLetter}
  <div class="letter-modal" role="dialog" aria-modal="true" aria-label="Тренировка буквы" onclick={closeLetterModal}>
    <div class="letter-modal__card" onclick={(event) => event.stopPropagation()}>
      <div class="letter-modal__head">
        <h2>Буква «{activeLetter}»</h2>
        <button type="button" class="letter-modal__close" onclick={closeLetterModal}>✕</button>
      </div>

      <div class="letter-modal__grid">
        <div class="letter-modal__sample">
          <h3>Видео с жестом</h3>
          <div class="letter-modal__sample-box">
            {#if activeLetter === "А"}
              <div class="letter-modal__sample-grid">
                <video bind:this={sampleVideoEl} class="letter-modal__sample-video letter-modal__sample-video--hidden" src={SAMPLE_VIDEO_URL} muted loop playsinline></video>
                <div bind:this={avatarHostEl} class="letter-modal__avatar-host"></div>
              </div>
              <p class="letter-modal__avatar-status">{avatarStatus}</p>
              {#if avatarError}
                <p class="letter-modal__error">{avatarError}</p>
              {/if}
            {:else}
              <p>Видео-эталон для буквы «{activeLetter}» скоро появится.</p>
            {/if}
          </div>
        </div>

        <div class="letter-modal__train">
          <h3>Тренировка</h3>
          <video bind:this={cameraVideoEl} class="letter-modal__camera" muted playsinline></video>
          <p class="letter-modal__detect" class:letter-modal__detect--live={isTraining}>
            {detectionLabel}
            <span class="letter-modal__detect-pill">{detectionConfidence}%</span>
          </p>
          <AiGesturePositiveBanner
            visible={isTraining && activeLetter === "А" && positiveStreak >= POSITIVE_STREAK_FRAMES}
            letter={activeLetter ?? "А"}
            confidence={detectionConfidence}
            engine={AI_ENGINE_LABEL}
          />
          {#if cameraError}
            <p class="letter-modal__error">{cameraError}</p>
          {/if}
          <div class="letter-modal__meter">
            <div class="letter-modal__score">
              <span>Совпадение с жестом (ИИ)</span>
              <strong class:letter-modal__score-hot={score >= 72}>{score}%</strong>
            </div>
            <div
              class="letter-modal__bar"
              role="progressbar"
              aria-valuenow={score}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Совпадение с эталонным жестом по данным ИИ"
            >
              <span class="letter-modal__bar-fill" style:width={`${score}%`}></span>
            </div>
          </div>
          <button type="button" class="letter-modal__train-btn" onclick={isTraining ? stopTraining : startTraining}>
            {isTraining ? "Остановить" : "Тренировать"}
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
.alphabet-cards {
  padding: 0 0 2rem;
}

.alphabet-cards__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(232px, 232px));
  justify-content: center;
  gap: 0.9rem;
}

.alphabet-card {
  width: 232px;
  min-height: 340px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 2px 3px 1px rgba(155, 155, 155, 0.25);
  padding: 4px;
}

.alphabet-card__body {
  min-height: 332px;
  border-radius: 14px;
  background: rgba(224, 228, 238, 0.46);
  box-shadow: 0 2px 8px rgba(255, 255, 255, 0.15);
  padding: 12px 11px 10px;
  display: grid;
  align-content: end;
  gap: 0.4rem;
}

.alphabet-card__body h2 {
  margin: 0;
  font-size: 1.3rem;
  color: #6c6c6c;
}

.alphabet-card__label,
.alphabet-card__desc {
  margin: 0;
  font-size: 0.78rem;
}

.alphabet-card__label {
  margin-top: auto;
}

.alphabet-card__desc {
  min-height: 58px;
}

.alphabet-card__meta {
  display: flex;
  gap: 0.35rem;
  flex-wrap: wrap;
}

.alphabet-card__meta span {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 0.2rem 0.45rem;
  border-radius: 999px;
  background: rgba(9, 89, 216, 0.08);
  color: #2a5ca0;
}

.alphabet-card__progress {
  display: grid;
  gap: 0.2rem;
}

.alphabet-card__progress-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.68rem;
  font-weight: 700;
}

.alphabet-card__bar {
  height: 6px;
  border-radius: 50px;
  background: #fffdfd;
  overflow: hidden;
}

.alphabet-card__bar-fill {
  display: block;
  width: 0%;
  height: 100%;
  background: #0077ff;
}

.alphabet-card__open {
  margin-top: auto;
  width: 100%;
  height: 30px;
  border: 1px solid #0082ff;
  border-radius: 18px;
  background: #0082ff;
  color: #fff;
  font-size: 0.82rem;
  font-weight: 800;
}

.letter-modal {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(13, 25, 41, 0.45);
  backdrop-filter: blur(6px);
}

.letter-modal__card {
  width: min(980px, calc(100vw - 2rem));
  border-radius: 22px;
  background: #f4f8ff;
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 24px 60px rgba(7, 31, 74, 0.3);
  padding: 1rem;
  display: grid;
  gap: 0.9rem;
}

.letter-modal__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.letter-modal__head h2,
.letter-modal__sample h3,
.letter-modal__train h3 {
  margin: 0;
}

.letter-modal__close {
  border: none;
  background: transparent;
  font-size: 1.1rem;
  cursor: pointer;
}

.letter-modal__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem;
}

.letter-modal__sample,
.letter-modal__train {
  background: rgba(224, 232, 246, 0.7);
  border-radius: 18px;
  padding: 0.8rem;
  display: grid;
  gap: 0.6rem;
}

.letter-modal__sample-box {
  min-height: 260px;
  border-radius: 14px;
  background: linear-gradient(135deg, #dce7f5, #cdd9ec);
  color: #51617c;
  padding: 0.6rem;
  display: grid;
  gap: 0.45rem;
}

.letter-modal__sample-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
  min-height: 240px;
}

.letter-modal__sample-video,
.letter-modal__avatar-host {
  width: 100%;
  height: 100%;
  min-height: 240px;
  border-radius: 10px;
}

.letter-modal__sample-video {
  object-fit: cover;
  background: #2d3f59;
}

.letter-modal__sample-video--hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.letter-modal__avatar-host {
  grid-column: 1 / -1;
  overflow: hidden;
  background: #ffffff;
}

.letter-modal__avatar-status {
  margin: 0;
  font-size: 0.78rem;
  color: #324868;
}

.letter-modal__camera {
  width: 100%;
  min-height: 260px;
  border-radius: 14px;
  background: #aab6c9;
  object-fit: cover;
}

.letter-modal__error {
  margin: 0;
  color: #b42318;
  font-size: 0.85rem;
}

.letter-modal__detect {
  margin: 0;
  font-size: 0.86rem;
  color: #1f3f6f;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  line-height: 1.35;
}

.letter-modal__detect--live {
  animation: letter-detect-breathe 2.4s ease-in-out infinite;
}

.letter-modal__detect-pill {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  background: rgba(0, 119, 255, 0.12);
  color: #005cb8;
}

.letter-modal__meter {
  display: grid;
  gap: 0.35rem;
}

.letter-modal__score {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.letter-modal__score strong {
  font-size: 1.35rem;
  color: #0077ff;
  transition: color 0.25s ease, transform 0.25s ease;
}

.letter-modal__score-hot {
  color: #00a86b;
  transform: scale(1.04);
  animation: letter-score-pulse 1.1s ease-in-out infinite;
}

.letter-modal__bar {
  height: 10px;
  border-radius: 999px;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(0, 119, 255, 0.08) inset;
}

.letter-modal__bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #0077ff, #00c6ff);
  transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 0 12px rgba(0, 119, 255, 0.35);
}

@keyframes letter-detect-breathe {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.82;
  }
}

@keyframes letter-score-pulse {
  0%,
  100% {
    filter: brightness(1);
  }
  50% {
    filter: brightness(1.08);
  }
}

.letter-modal__train-btn {
  height: 42px;
  border: none;
  border-radius: 999px;
  background: #0082ff;
  color: #fff;
  font-weight: 800;
}

@media (max-width: 840px) {
  .letter-modal__grid {
    grid-template-columns: 1fr;
  }

  .letter-modal__sample-grid {
    grid-template-columns: 1fr;
  }
}
</style>
