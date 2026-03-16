<div class="scene" aria-hidden="true">
  <span class="scene__spark scene__spark--a"></span>
  <span class="scene__spark scene__spark--b"></span>
  <span class="scene__spark scene__spark--c"></span>
  <span class="scene__spark scene__spark--d"></span>

  <article class="scene__stat scene__stat--top surface">
    <strong>10 000+</strong>
    <span>жестов</span>
  </article>

  <article class="scene__stat scene__stat--left surface">
    <strong>2000+</strong>
    <span>в словаре</span>
  </article>

  <article class="scene__stat scene__stat--right surface">
    <strong>48</strong>
    <span>уроков</span>
  </article>

  <article class="scene__stat scene__stat--bottom surface">
    <strong>Тренировки</strong>
    <span>каждый день</span>
  </article>

  <div class="scene__glass scene__glass--left"></div>
  <div class="scene__glass scene__glass--right"></div>

  <svg class="scene__avatar" viewBox="0 0 620 500" role="presentation">
    <defs>
      <linearGradient id="hero-board" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8fefff" />
        <stop offset="100%" stop-color="#84b6ff" />
      </linearGradient>
      <linearGradient id="hero-arrow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7be6ff" />
        <stop offset="100%" stop-color="#70afff" />
      </linearGradient>
      <linearGradient id="hero-sweater" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stop-color="#c2d7ff" />
        <stop offset="100%" stop-color="#8ca4d6" />
      </linearGradient>
      <linearGradient id="hero-hair" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#8da0ff" />
        <stop offset="100%" stop-color="#5467c2" />
      </linearGradient>
      <linearGradient id="hero-skin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffd1c1" />
        <stop offset="100%" stop-color="#f2aa98" />
      </linearGradient>
    </defs>

    <path
      d="M120 80c16-10 41-17 69-17h216c27 0 47 16 56 31l18 30-28 164H180c-21 0-41-13-50-31L91 150c-14-38-4-57 29-70Z"
      fill="url(#hero-board)"
      opacity="0.72"
    />
    <path
      d="m453 94 114-88-26 180-55-42-127 38Z"
      fill="url(#hero-arrow)"
      opacity="0.74"
    />
    <ellipse cx="314" cy="386" rx="158" ry="31" fill="#3d2c70" opacity="0.12" />

    <path
      d="M251 231c-26 0-49 17-57 42l-14 45c-5 16 7 31 24 31h225c16 0 28-15 24-31l-13-45c-7-25-30-42-57-42Z"
      fill="url(#hero-sweater)"
    />
    <rect
      x="283"
      y="193"
      width="62"
      height="58"
      rx="28"
      fill="url(#hero-sweater)"
    />
    <path
      d="M255 226c15 17 33 24 59 24 28 0 44-8 59-24"
      fill="none"
      stroke="#9aaee4"
      stroke-width="8"
    />

    <path
      d="M263 174c0-42 24-74 63-74 43 0 74 34 74 77v23c0 47-34 77-76 77-37 0-61-29-61-69Z"
      fill="url(#hero-skin)"
    />
    <path
      d="M281 171c-3-42 22-77 69-77 30 0 54 21 58 50 5 34-4 45-15 58-4-20-12-34-25-44-14-11-39-17-63 13-9 11-15 22-24 36Z"
      fill="url(#hero-hair)"
    />
    <path
      d="M352 115c-4-20-22-33-41-33-24 0-41 14-48 33l5 73c10-14 15-25 24-36 24-30 49-24 63-13 13 10 21 24 25 44l10-58Z"
      fill="url(#hero-hair)"
      opacity="0.92"
    />
    <circle cx="299" cy="182" r="9" fill="#283353" />
    <circle cx="361" cy="182" r="9" fill="#283353" />
    <path
      d="M290 230c21 14 45 14 66 0"
      fill="none"
      stroke="#d06a6f"
      stroke-linecap="round"
      stroke-width="7"
    />
    <path
      d="M290 205c13 5 27 5 40 0"
      fill="none"
      stroke="#d98a77"
      stroke-linecap="round"
      stroke-width="5"
    />

    <path
      d="M211 276c20 7 35 9 46 5 8-4 14-6 19 4l11 20c5 10 1 22-9 27-23 12-56 2-87-19-10-7-13-20-7-29l12-18c4-7 9-7 15-4Z"
      fill="url(#hero-skin)"
    />
    <path
      d="M425 276c-20 7-35 9-46 5-8-4-14-6-19 4l-11 20c-5 10-1 22 9 27 23 12 56 2 87-19 10-7 13-20 7-29l-12-18c-4-7-9-7-15-4Z"
      fill="url(#hero-skin)"
    />
    <path
      d="m223 286 43 15"
      fill="none"
      stroke="#75528f"
      stroke-linecap="round"
      stroke-width="7"
    />
    <path
      d="m395 301 43-5"
      fill="none"
      stroke="#75528f"
      stroke-linecap="round"
      stroke-width="7"
    />
  </svg>
</div>

<style>
.scene {
  position: relative;
  min-height: 31rem;
}

.scene__avatar {
  width: min(100%, 44rem);
  margin: 0 auto;
  filter: drop-shadow(0 28px 48px rgba(65, 42, 105, 0.18));
}

.scene__glass {
  position: absolute;
  top: 4.4rem;
  z-index: -1;
  border-radius: 2.2rem;
  background:
    linear-gradient(135deg, rgba(91, 200, 255, 0.18), rgba(255, 255, 255, 0.02)),
    rgba(255, 255, 255, 0.24);
  border: 1px solid rgba(91, 200, 255, 0.28);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(12px);
}

.scene__glass--left {
  left: 5rem;
  width: 10rem;
  height: 9rem;
  transform: rotate(-14deg);
}

.scene__glass--right {
  right: 4.5rem;
  width: 12rem;
  height: 8.5rem;
  transform: rotate(16deg);
}

.scene__stat {
  position: absolute;
  display: grid;
  gap: 0.15rem;
  padding: 1rem 1.2rem;
  border-radius: 1.5rem;
  animation: float 6.4s ease-in-out infinite;
}

.scene__stat strong {
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  line-height: 1;
}

.scene__stat span {
  color: var(--text-muted);
  font-size: 1rem;
}

.scene__stat--top {
  top: 2.4rem;
  left: 7rem;
  animation-delay: -0.6s;
}

.scene__stat--left {
  top: 11rem;
  left: 1rem;
  animation-delay: -1.6s;
}

.scene__stat--right {
  top: 7rem;
  right: 1rem;
  animation-delay: -2.2s;
  text-align: center;
}

.scene__stat--bottom {
  right: 2.4rem;
  bottom: 3rem;
  animation-delay: -3.1s;
}

.scene__spark {
  position: absolute;
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 999px;
  background: var(--accent-rose);
  box-shadow: 0 0 0 0.4rem rgba(242, 127, 224, 0.08);
  animation: pulse 4s ease-in-out infinite;
}

.scene__spark::after {
  content: "";
  position: absolute;
  inset: 50%;
  width: 1.3rem;
  height: 1.3rem;
  border-radius: 0.35rem;
  transform: translate(-50%, -50%) rotate(45deg);
  background: currentColor;
  opacity: 0.18;
}

.scene__spark--a {
  top: 5rem;
  left: 2.2rem;
  color: var(--accent-rose);
}

.scene__spark--b {
  top: 7.8rem;
  left: 4.8rem;
  color: var(--accent-cyan);
  background: var(--accent-cyan);
  animation-delay: -1.8s;
}

.scene__spark--c {
  right: 4rem;
  top: 13.2rem;
  color: var(--accent-cyan);
  background: var(--accent-cyan);
  animation-delay: -2.4s;
}

.scene__spark--d {
  right: 7rem;
  bottom: 8rem;
  color: var(--accent-rose);
  animation-delay: -3s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.16);
  }
}

@media (max-width: 1080px) {
  .scene {
    min-height: 27rem;
  }

  .scene__glass {
    display: none;
  }

  .scene__stat--top {
    left: 3rem;
  }

  .scene__stat--left {
    left: 0;
  }
}

@media (max-width: 720px) {
  .scene {
    min-height: 25rem;
    padding-top: 1.4rem;
  }

  .scene__avatar {
    width: 100%;
  }

  .scene__stat {
    padding: 0.85rem 0.95rem;
    border-radius: 1.1rem;
  }

  .scene__stat strong {
    font-size: 1.25rem;
  }

  .scene__stat span {
    font-size: 0.88rem;
  }

  .scene__stat--top {
    top: 0;
    left: 0.3rem;
  }

  .scene__stat--left {
    top: 8.2rem;
    left: -0.2rem;
  }

  .scene__stat--right {
    top: 4rem;
    right: 0;
  }

  .scene__stat--bottom {
    right: 0.1rem;
    bottom: 0.5rem;
  }

  .scene__spark--a {
    top: 1.8rem;
    left: 0.8rem;
  }

  .scene__spark--b {
    top: 4rem;
    left: 3.2rem;
  }

  .scene__spark--c {
    right: 2rem;
    top: 9rem;
  }

  .scene__spark--d {
    right: 4rem;
    bottom: 2.5rem;
  }
}
</style>
