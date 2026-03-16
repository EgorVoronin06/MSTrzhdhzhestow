<script lang="ts">
import SiteLogo from "$lib/components/SiteLogo.svelte";
import { footerLinkGroups } from "$lib/content/site";
</script>

<footer class="site-footer">
  <div class="container">
    <section class="site-footer__frame section-frame">
      <div class="site-footer__lead">
        <SiteLogo />

        <p>
          Единое пространство для изучения русского жестового языка: курсы, база
          знаний, тренажер и будущие переводческие сценарии.
        </p>
      </div>

      <div class="site-footer__groups">
        {#each footerLinkGroups as group}
          <div class="site-footer__group">
            <h2>{group.title}</h2>

            <div>
              {#each group.links as link}
                <a href={link.href}>{link.label}</a>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </section>
  </div>
</footer>

<style>
.site-footer {
  padding: 0 0 1.6rem;
}

.site-footer__frame {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.6rem;
  border-radius: 2rem;
}

.site-footer__lead {
  display: grid;
  gap: 1rem;
  align-content: start;
}

.site-footer__lead p {
  max-width: 34rem;
  margin: 0;
  color: var(--text-muted);
}

.site-footer__groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.site-footer__group {
  display: grid;
  gap: 0.8rem;
}

.site-footer__group h2 {
  margin: 0;
  font-size: 0.9rem;
  color: var(--accent-violet-deep);
}

.site-footer__group div {
  display: grid;
  gap: 0.5rem;
}

.site-footer__group a {
  color: var(--text-muted);
  font-weight: 600;
  transition: color 160ms ease;
}

.site-footer__group a:hover,
.site-footer__group a:focus-visible {
  color: var(--accent-violet-deep);
}

@media (max-width: 860px) {
  .site-footer__frame {
    grid-template-columns: 1fr;
  }

  .site-footer__groups {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .site-footer {
    padding-bottom: 1rem;
  }

  .site-footer__frame {
    padding: 1.2rem;
    border-radius: 1.5rem;
  }

  .site-footer__groups {
    grid-template-columns: 1fr;
  }
}
</style>
