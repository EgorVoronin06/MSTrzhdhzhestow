<script lang="ts">
type Props = {
  visible?: boolean;
  letter?: string;
  confidence?: number;
  engine?: string;
};

let { visible = false, letter = "А", confidence = 0, engine = "ИИ" }: Props = $props();
</script>

{#if visible}
  <div class="ai-positive" role="status" aria-live="polite">
    <div class="ai-positive__glow" aria-hidden="true"></div>
    <div class="ai-positive__inner">
      <span class="ai-positive__icon" aria-hidden="true">✓</span>
      <div class="ai-positive__text">
        <span class="ai-positive__title">Жест распознан</span>
        <span class="ai-positive__subtitle">
          {engine}: буква «{letter}» — {confidence}%
        </span>
      </div>
    </div>
  </div>
{/if}

<style>
  .ai-positive {
    position: relative;
    border-radius: 14px;
    padding: 0.55rem 0.75rem;
    background: linear-gradient(135deg, rgba(0, 130, 90, 0.14), rgba(0, 119, 255, 0.12));
    border: 1px solid rgba(0, 130, 90, 0.35);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.65) inset;
    overflow: hidden;
    animation: ai-positive-pop 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .ai-positive__glow {
    position: absolute;
    inset: -40%;
    background: radial-gradient(circle at 30% 40%, rgba(0, 200, 120, 0.22), transparent 55%);
    animation: ai-positive-shimmer 2.2s ease-in-out infinite;
    pointer-events: none;
  }

  .ai-positive__inner {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    z-index: 1;
  }

  .ai-positive__icon {
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    border-radius: 999px;
    background: linear-gradient(145deg, #00a86b, #0077ff);
    color: #fff;
    font-size: 1rem;
    font-weight: 800;
    flex-shrink: 0;
    animation: ai-positive-pulse 1.4s ease-in-out infinite;
  }

  .ai-positive__text {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    min-width: 0;
  }

  .ai-positive__title {
    font-size: 0.92rem;
    font-weight: 800;
    color: #0b3d2e;
    letter-spacing: 0.01em;
  }

  .ai-positive__subtitle {
    font-size: 0.74rem;
    font-weight: 600;
    color: #1f4a6f;
  }

  @keyframes ai-positive-pop {
    from {
      opacity: 0;
      transform: translateY(6px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes ai-positive-pulse {
    0%,
    100% {
      transform: scale(1);
      box-shadow: 0 0 0 0 rgba(0, 168, 107, 0.35);
    }
    50% {
      transform: scale(1.04);
      box-shadow: 0 0 0 8px rgba(0, 168, 107, 0);
    }
  }

  @keyframes ai-positive-shimmer {
    0%,
    100% {
      opacity: 0.55;
      transform: translate(0, 0);
    }
    50% {
      opacity: 0.9;
      transform: translate(6%, -4%);
    }
  }
</style>
