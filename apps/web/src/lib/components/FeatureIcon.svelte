<script lang="ts">
type Props = {
  name: "courses" | "knowledge" | "trainer" | "translator";
};

let { name }: Props = $props();
</script>

<svg viewBox="0 0 32 32" aria-hidden="true" class="icon">
  {#if name === "courses"}
    <path
      d="M7 8.5h14a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H8.5a2.5 2.5 0 0 0-2.5 2.5V11a2.5 2.5 0 0 1 2.5-2.5Z"
    />
    <path d="M13 8.5v12" />
    <path d="M16.5 12h4" />
    <path d="M16.5 15.5h4" />
  {:else if name === "knowledge"}
    <circle cx="14.5" cy="14.5" r="6.2" />
    <path d="m19.2 19.2 5.3 5.3" />
    <path d="M14.5 11.6v5.8" />
    <path d="M11.6 14.5h5.8" />
  {:else if name === "translator"}
    <path d="M6 10h8M6 16h8M6 22h5" />
    <path d="M22 8l4 4-4 4M26 20l-4 4 4 4" />
    <path d="M18 12h8M18 28h8" />
  {:else}
    <path
      d="M11 9c-2.8 0-5 2.2-5 5 0 1.6.7 3.1 2 4.1-.6 1-.9 2.1-.9 3.3v.8l3.1-1.6c.3.1.6.1.8.1 1.4 0 2.8-.6 3.8-1.6"
    />
    <path
      d="M21 9c2.8 0 5 2.2 5 5 0 1.6-.7 3.1-2 4.1.6 1 .9 2.1.9 3.3v.8l-3.1-1.6c-.3.1-.6.1-.8.1-1.4 0-2.8-.6-3.8-1.6"
    />
    <path d="M16 9.5v12.8" />
    <path d="M13 12.5h6" />
    <path d="M12.2 17h7.6" />
  {/if}
</svg>

<style>
.icon {
  width: 1.6rem;
  height: 1.6rem;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
</style>
