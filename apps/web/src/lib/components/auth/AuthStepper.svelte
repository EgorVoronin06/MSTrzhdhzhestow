<script lang="ts">
import type { Snippet } from "svelte";

type StepperIndicatorRender = {
  step: number;
  currentStep: number;
  isComplete: boolean;
  isActive: boolean;
};

type Props = {
  children: Snippet<[ { currentStep: number } ]>;
  totalSteps: number;
  currentStep?: number;
  initialStep?: number;
  onStepChange?: (step: number) => void;
  onFinalStepCompleted?: () => void;
  backButtonText?: string;
  nextButtonText?: string;
  completeButtonText?: string;
  disableStepIndicators?: boolean;
  beforeNext?: (step: number) => boolean | Promise<boolean>;
  stepCircleContainerClassName?: string;
  stepContainerClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
  renderStepIndicator?: (state: StepperIndicatorRender) => string;
};

let {
  children,
  totalSteps,
  currentStep = $bindable(1),
  initialStep = 1,
  onStepChange = () => {},
  onFinalStepCompleted = () => {},
  backButtonText = "Назад",
  nextButtonText = "Далее",
  completeButtonText = "Завершить",
  disableStepIndicators = false,
  beforeNext,
  stepCircleContainerClassName = "",
  stepContainerClassName = "",
  contentClassName = "",
  footerClassName = "",
  renderStepIndicator,
}: Props = $props();

let direction = $state(0);
let runningNext = $state(false);

$effect(() => {
  if (currentStep < 1 || Number.isNaN(currentStep)) currentStep = 1;
  if (currentStep > totalSteps + 1) currentStep = totalSteps + 1;
});

$effect(() => {
  if (initialStep >= 1 && initialStep <= totalSteps && currentStep === 1) {
    currentStep = initialStep;
  }
});

const isCompleted = $derived(currentStep > totalSteps);
const isLastStep = $derived(currentStep === totalSteps);

function updateStep(newStep: number) {
  currentStep = newStep;
  if (newStep > totalSteps) {
    onFinalStepCompleted();
  } else {
    onStepChange(newStep);
  }
}

function handleStepClick(clicked: number) {
  if (disableStepIndicators || clicked === currentStep || clicked < 1 || clicked > totalSteps) return;
  direction = clicked > currentStep ? 1 : -1;
  updateStep(clicked);
}

function handleBack() {
  if (currentStep <= 1 || runningNext) return;
  direction = -1;
  updateStep(currentStep - 1);
}

async function handleNext() {
  if (runningNext || isCompleted) return;
  runningNext = true;
  const canContinue = (await beforeNext?.(currentStep)) ?? true;
  if (!canContinue) {
    runningNext = false;
    return;
  }
  direction = 1;
  if (isLastStep) {
    updateStep(totalSteps + 1);
  } else {
    updateStep(currentStep + 1);
  }
  runningNext = false;
}

function indicatorLabel(step: number, isComplete: boolean, isActive: boolean) {
  if (renderStepIndicator) return renderStepIndicator({ step, currentStep, isComplete, isActive });
  if (isComplete) return "✓";
  if (isActive) return "•";
  return `${step}`;
}
</script>

<div class="stepper-outer">
  <div class={`stepper-shell ${stepCircleContainerClassName}`}>
    <div class={`stepper-indicator-row ${stepContainerClassName}`}>
      {#each Array.from({ length: totalSteps }, (_, index) => index + 1) as step (step)}
        {@const isComplete = currentStep > step}
        {@const isActive = currentStep === step}
        <button
          type="button"
          class="stepper-indicator"
          class:stepper-indicator--active={isActive}
          class:stepper-indicator--complete={isComplete}
          onclick={() => handleStepClick(step)}
          disabled={disableStepIndicators || runningNext}
          aria-label={`Шаг ${step}`}
          aria-current={isActive ? "step" : undefined}
        >
          <span>{indicatorLabel(step, isComplete, isActive)}</span>
        </button>
        {#if step < totalSteps}
          <div class="stepper-connector">
            <div class="stepper-connector__inner" class:stepper-connector__inner--complete={currentStep > step}></div>
          </div>
        {/if}
      {/each}
    </div>

    {#if !isCompleted}
      <div class={`stepper-content ${contentClassName}`} style={`--step-direction:${direction}`}>
        {@render children({ currentStep })}
      </div>
    {/if}

    {#if !isCompleted}
      <div class={`stepper-footer ${footerClassName}`}>
        <div class={`stepper-footer__nav ${currentStep !== 1 ? "spread" : "end"}`}>
          {#if currentStep !== 1}
            <button type="button" class="stepper-back-btn" onclick={handleBack} disabled={runningNext}>
              {backButtonText}
            </button>
          {/if}
          <button type="button" class="stepper-next-btn" onclick={handleNext} disabled={runningNext}>
            {isLastStep ? completeButtonText : nextButtonText}
          </button>
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
.stepper-outer {
  display: flex;
  flex-direction: column;
}

.stepper-shell {
  width: 100%;
  border-radius: 1.1rem;
  background: rgba(255, 255, 255, 0.74);
  border: none;
}

.stepper-indicator-row {
  display: flex;
  align-items: center;
  padding: 0.85rem 0.9rem 0.5rem;
}

.stepper-indicator {
  border: 0;
  width: 1.95rem;
  height: 1.95rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  color: #5f6b7f;
  background: #d8e1f1;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.stepper-indicator--active,
.stepper-indicator--complete {
  color: #fff;
  background: var(--brand-blue, #0077ff);
}

.stepper-indicator:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.stepper-connector {
  margin: 0 0.45rem;
  flex: 1;
  height: 0.16rem;
  border-radius: 999px;
  background: #c8d4e8;
  overflow: hidden;
}

.stepper-connector__inner {
  width: 0%;
  height: 100%;
  background: var(--brand-blue, #0077ff);
  transition: width 0.25s ease;
}

.stepper-connector__inner--complete {
  width: 100%;
}

.stepper-content {
  padding: 0.6rem 0.9rem;
  animation: stepper-slide 0.24s ease;
}

.stepper-footer {
  padding: 0.35rem 0.9rem 0.9rem;
}

.stepper-footer__nav {
  display: flex;
  gap: 0.6rem;
}

.stepper-footer__nav.spread {
  justify-content: space-between;
}

.stepper-footer__nav.end {
  justify-content: flex-end;
}

.stepper-back-btn {
  border: none;
  border-radius: 0.6rem;
  background: rgba(255, 255, 255, 0.68);
  padding: 0.45rem 0.75rem;
  color: var(--text-muted, #697586);
  cursor: pointer;
}

.stepper-next-btn {
  border: none;
  border-radius: 999px;
  background: var(--brand-blue, #0077ff);
  color: #fff;
  font-weight: 700;
  padding: 0.52rem 1rem;
  cursor: pointer;
}

.stepper-next-btn:disabled,
.stepper-back-btn:disabled {
  opacity: 0.68;
  cursor: not-allowed;
}

@keyframes stepper-slide {
  from {
    opacity: 0;
    transform: translateX(calc(var(--step-direction) * 6px));
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
