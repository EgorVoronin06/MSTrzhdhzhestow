<script lang="ts">
type Stat = {
  value: string;
  label: string;
};

type Block = {
  title: string;
  text: string;
};

type Props = {
  eyebrow?: string;
  title?: string;
  description?: string;
  badge?: string;
  stats?: Stat[];
  blocks?: Block[];
  highlights?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  accent?: "cyan" | "violet" | "sky";
};

let {
  eyebrow = "",
  title = "",
  description = "",
  badge = "",
  stats = [],
  blocks = [],
  highlights = [],
  ctaLabel = "Вернуться на главную",
  ctaHref = "/",
  accent = "cyan",
}: Props = $props();
</script>

<section class={`route-page route-page--${accent}`}>
  <div class="container">
    <div class="route-page__frame section-frame">
      <div class="route-page__copy">
        {#if eyebrow}
          <span class="eyebrow">{eyebrow}</span>
        {/if}

        {#if badge}
          <p class="route-page__badge">{badge}</p>
        {/if}

        <h1>{title}</h1>
        <p>{description}</p>

        {#if highlights.length > 0}
          <div class="route-page__chips">
            {#each highlights as highlight}
              <span>{highlight}</span>
            {/each}
          </div>
        {/if}

        {#if stats.length > 0}
          <div class="route-page__stats">
            {#each stats as stat}
              <article class="route-page__stat surface">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            {/each}
          </div>
        {/if}
      </div>

      <aside class="route-page__aside surface">
        {#each blocks as block}
          <article class="route-page__block">
            <h2>{block.title}</h2>
            <p>{block.text}</p>
          </article>
        {/each}

        <a class="button-link button-link--ghost" href={ctaHref}>{ctaLabel}</a>
      </aside>
    </div>
  </div>
</section>

<style>
.route-page {
  padding: 2rem 0 2rem;
}

.route-page__frame {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(320px, 0.95fr);
  gap: 1.35rem;
  padding: 1.5rem;
  border-radius: 2.1rem;
  overflow: hidden;
}

.route-page__frame::before {
  content: "";
  position: absolute;
  top: -4rem;
  right: -3rem;
  width: 18rem;
  height: 18rem;
  border-radius: 999px;
  background: radial-gradient(
    circle,
    rgba(91, 200, 255, 0.24),
    transparent 70%
  );
  pointer-events: none;
}

.route-page--violet .route-page__frame::before {
  background: radial-gradient(circle, rgba(143, 32, 214, 0.2), transparent 72%);
}

.route-page--sky .route-page__frame::before {
  background: radial-gradient(
    circle,
    rgba(125, 228, 223, 0.22),
    transparent 70%
  );
}

.route-page__copy {
  display: grid;
  align-content: start;
  gap: 1rem;
  padding: 0.25rem;
}

.route-page__badge {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent-violet-deep);
}

.route-page__copy h1 {
  margin: 0;
  font-size: clamp(2.2rem, 4vw, 3.8rem);
  line-height: 0.98;
  max-width: 14ch;
}

.route-page__copy > p {
  max-width: 45rem;
  margin: 0;
  font-size: 1.06rem;
  color: var(--text-muted);
}

.route-page__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.route-page__chips span {
  padding: 0.6rem 0.9rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(113, 89, 174, 0.12);
  font-weight: 700;
}

.route-page__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
}

.route-page__stat {
  display: grid;
  gap: 0.2rem;
  padding: 1rem;
  border-radius: 1.4rem;
}

.route-page__stat strong {
  font-size: 1.7rem;
  line-height: 1;
}

.route-page__stat span {
  color: var(--text-muted);
}

.route-page__aside {
  display: grid;
  align-content: start;
  gap: 1rem;
  padding: 1rem;
  border-radius: 1.6rem;
}

.route-page__block {
  display: grid;
  gap: 0.35rem;
  padding: 0.75rem;
  border-radius: 1.2rem;
  background: rgba(255, 255, 255, 0.58);
}

.route-page__block h2,
.route-page__block p {
  margin: 0;
}

.route-page__block h2 {
  font-size: 1rem;
}

.route-page__block p {
  color: var(--text-muted);
}

@media (max-width: 920px) {
  .route-page__frame {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .route-page {
    padding-top: 1.2rem;
  }

  .route-page__frame {
    padding: 1.1rem;
    border-radius: 1.6rem;
  }

  .route-page__stats {
    grid-template-columns: 1fr;
  }
}
</style>
