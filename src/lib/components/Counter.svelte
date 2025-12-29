<script lang="ts">
  let { label, value, isLow = false } = $props();
</script>

<div class="counter" class:urgent={isLow}>
  <div class="number tabular-nums">{new Intl.NumberFormat().format(value)}</div>
  <div class="label">{label}</div>
</div>

<style>
  .counter {
    display: flex;
    flex-direction: column;
    padding: 1rem;
    position: relative;
    /* Subtle hover effect */
    transition: transform 0.2s ease;
  }

  .counter:hover {
    transform: translateY(-2px);
  }

  .number {
    font-family: var(--font-mono);
    font-size: 2.5rem;
    line-height: 1.1;
    color: var(--color-primary);
    text-shadow: 0 0 15px rgba(0, 255, 136, 0.4);
    transition:
      color 0.3s ease,
      text-shadow 0.3s ease;
  }

  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  .urgent .number {
    color: var(--color-accent);
    text-shadow: 0 0 20px rgba(255, 51, 102, 0.6);
    animation: urgent-pulse 2s infinite ease-in-out;
  }

  .label {
    font-family: var(--font-sans);
    font-size: 0.875rem;
    color: var(--color-secondary);
    margin-top: 0.5rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    font-weight: 600;
  }

  @media (min-width: 768px) {
    .number {
      font-size: 3.5rem;
    }
  }

  @keyframes urgent-pulse {
    0%,
    100% {
      opacity: 1;
      text-shadow: 0 0 20px rgba(255, 51, 102, 0.6);
    }
    50% {
      opacity: 0.9;
      text-shadow: 0 0 10px rgba(255, 51, 102, 0.4);
    }
  }
</style>
