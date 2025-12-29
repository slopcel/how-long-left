<script lang="ts">
    import Counter from "./Counter.svelte";
    import ShareCard from "./ShareCard.svelte";
    import html2canvas from "html2canvas";

    let { timeLeft, onReset } = $props();

    function handleShare() {
        const element = document.getElementById("share-card");
        if (element) {
            html2canvas(element, {
                backgroundColor: "#0A0A0A",
                scale: 2, // sharper image
            }).then((canvas) => {
                const link = document.createElement("a");
                link.download = "how-long-left.png";
                link.href = canvas.toDataURL("image/png");
                link.click();
            });
        }
    }
</script>

<div class="dashboard-container">
    <div class="dashboard-header">
        <div class="brand">HOW LONG LEFT</div>
        <div class="header-right">
            <button class="reset-btn" onclick={onReset}>[Reset]</button>
            <a href="/about" class="help-btn" aria-label="About">?</a>
        </div>
    </div>

    <div class="grid">
        <Counter
            label="summers left"
            value={timeLeft.summers}
            isLow={timeLeft.summers < 10}
        />
        <Counter label="weekends" value={timeLeft.weekends} />

        <Counter label="sunrises" value={timeLeft.sunrises} />
        <Counter label="full moons" value={timeLeft.fullMoons} />

        <Counter
            label="hours"
            value={timeLeft.hours}
            isLow={timeLeft.hours < 1000}
        />
        <Counter
            label="parent visits"
            value={timeLeft.parentVisits}
            isLow={timeLeft.parentVisits < 20}
        />

        <Counter label="cups of coffee" value={timeLeft.coffees} />
        <Counter
            label="books"
            value={timeLeft.books}
            isLow={timeLeft.books < 100}
        />

        <div class="full-width">
            <Counter label="heartbeats" value={timeLeft.heartbeats} />
        </div>
        <div class="full-width">
            <Counter label="meals" value={timeLeft.meals} />
        </div>
    </div>

    <div class="actions">
        <button class="share-btn" onclick={handleShare}
            >[ Share Your Time ]</button
        >
    </div>

    <!-- Hidden container for screenshot generation -->
    <div class="hidden-card">
        <ShareCard {timeLeft} />
    </div>
</div>

<style>
    .dashboard-container {
        max-width: 1200px;
        margin: 0 auto;
        width: 100%;
        padding: 1rem;
        flex: 1;
        display: flex;
        flex-direction: column;
    }

    .dashboard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgba(102, 102, 102, 0.3);
    }

    .header-right {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .brand {
        font-family: var(--font-mono);
        color: var(--color-primary);
        font-weight: 700;
    }

    .reset-btn {
        background: none;
        border: none;
        color: var(--color-secondary);
        font-family: var(--font-mono);
        cursor: pointer;
        font-size: 0.9rem;
        transition: color 0.2s;
    }

    .reset-btn:hover {
        color: var(--color-accent);
    }

    .help-btn {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 1px solid var(--color-secondary);
        color: var(--color-secondary);
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        font-size: 0.8rem;
        font-family: var(--font-mono);
        transition: all 0.2s;
    }

    .help-btn:hover {
        border-color: var(--color-primary);
        color: var(--color-primary);
    }

    .grid {
        display: grid;
        grid-template-columns: 1fr; /* Mobile: 1 column */
        gap: 2rem;
        margin-bottom: 3rem;
    }

    @media (min-width: 640px) {
        .grid {
            grid-template-columns: 1fr 1fr; /* Tablet: 2 columns */
        }
    }

    @media (min-width: 1024px) {
        .grid {
            grid-template-columns: 1fr 1fr 1fr 1fr; /* Desktop: 4 columns */
        }
    }

    /* Spanning items */
    .full-width {
        grid-column: 1 / -1;
        display: flex;
        justify-content: center;
        text-align: center;
        border-top: 1px solid rgba(102, 102, 102, 0.2);
        padding-top: 2rem;
        margin-top: 1rem;
    }

    /* Make heartbeats distinctly large */
    :global(.full-width .number) {
        font-size: 3rem;
    }
    @media (min-width: 768px) {
        :global(.full-width .number) {
            font-size: 5rem;
        }
    }

    .actions {
        display: flex;
        justify-content: center;
        margin: 2rem 0;
    }

    .share-btn {
        background: transparent;
        border: 1px solid var(--color-primary);
        color: var(--color-primary);
        padding: 1rem 2rem;
        font-family: var(--font-mono);
        font-size: 1.1rem;
        cursor: pointer;
        transition: all 0.2s;
    }

    .share-btn:hover {
        background: var(--color-primary);
        color: var(--color-bg);
        box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
    }

    .hidden-card {
        position: absolute;
        left: -9999px;
        top: 0;
        pointer-events: none;
    }
</style>
