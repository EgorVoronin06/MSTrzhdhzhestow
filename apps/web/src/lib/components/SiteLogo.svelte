<div class="logo">
  <div class="logo__frame">
    <img
      class="logo__image"
      src="/logo-brand.png"
      width="197"
      height="64"
      alt=""
      decoding="async"
      fetchpriority="high"
    />
  </div>
</div>

<style>
.logo {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  min-width: 0;
  position: relative;
  z-index: 2;
  isolation: isolate;
}

/* Вписываем в высоту полосы шапки (~64px) и типичную ширину бренда */
.logo__frame {
  display: block;
  height: 4rem;
  max-width: 12.3125rem;
  line-height: 0;
  border-radius: 0.65rem;
  overflow: hidden;
  background: transparent;
}

.logo__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: left center;
  filter: none;
  mix-blend-mode: normal;
  opacity: 1;
}
</style>
