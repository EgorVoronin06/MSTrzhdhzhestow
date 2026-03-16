<div class="logo">
  <div class="logo__mark" aria-hidden="true">
    <svg viewBox="0 0 78 54" role="presentation">
      <path
        d="M17 28c-2.9 0-5-2.1-5-5V9.5c0-1.4 1.1-2.5 2.5-2.5S17 8.1 17 9.5V19m8-9.5V22m8-10.5V25c0 7.2-5.8 13-13 13h-2.3C9.5 38 3 31.5 3 23.3c0-3.5 2.8-6.3 6.3-6.3H12"
      />
      <path
        d="M61 28c2.9 0 5-2.1 5-5V9.5c0-1.4-1.1-2.5-2.5-2.5S61 8.1 61 9.5V19m-8-9.5V22m-8-10.5V25c0 7.2 5.8 13 13 13h2.3C68.5 38 75 31.5 75 23.3c0-3.5-2.8-6.3-6.3-6.3H66"
      />
      <path d="M24 16V6.5C24 5.1 25.1 4 26.5 4S29 5.1 29 6.5V17" />
      <path d="M49 16V6.5C49 5.1 50.1 4 51.5 4S54 5.1 54 6.5V17" />
      <path d="M31 36c2.8 2 7 2 9.8 0" />
    </svg>
  </div>

  <div class="logo__copy">
    <strong>месторождение</strong>
    <strong>жестов</strong>
  </div>
</div>

<style>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
}

.logo__mark {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 1rem;
  background:
    radial-gradient(
      circle at 20% 20%,
      rgba(91, 200, 255, 0.28),
      transparent 60%
    ),
    linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(244, 235, 255, 0.9));
  box-shadow:
    inset 0 0 0 1px rgba(113, 89, 174, 0.1),
    0 10px 24px rgba(66, 43, 107, 0.14);
}

svg {
  width: 2.25rem;
  height: 2.25rem;
  stroke: #261b36;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.logo__copy {
  display: flex;
  flex-direction: column;
  font-family: "Trebuchet MS", "Avenir Next", "Segoe UI", sans-serif;
  font-size: 0.9rem;
  line-height: 1.05;
}

.logo__copy strong {
  font-weight: 800;
}
</style>
