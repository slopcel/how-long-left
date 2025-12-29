<script lang="ts">
    import Counter from "./Counter.svelte";

    let { timeLeft } = $props();
</script>

<div id="share-card" class="share-card">
    <div class="header">
        <h1>HOW LONG LEFT</h1>
        <span class="url">how-long-left.slopcel.com</span>
    </div>

    <div class="grid">
        <div class="stat">
            <div class="value">{timeLeft.summers}</div>
            <div class="label">Summers Left</div>
        </div>
        <div class="stat">
            <div class="value">{timeLeft.weekends}</div>
            <div class="label">Weekends</div>
        </div>
        <div class="stat highlight">
            <div class="value">
                {new Intl.NumberFormat().format(timeLeft.hours)}
            </div>
            <div class="label">Hours Remaining</div>
        </div>
        <div class="stat">
            <div class="value">{timeLeft.parentVisits}</div>
            <div class="label">Parent Visits</div>
        </div>
    </div>

    <div class="footer">The clock is ticking.</div>
</div>

<style>
    .share-card {
        background: #0a0a0a; /* Hardcoded for screenshot consistency */
        padding: 3rem;
        width: 600px;
        height: 400px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        border: 1px solid #333;
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
    }

    h1 {
        color: #00ff88;
        font-family: "Space Mono", monospace;
        font-size: 1.5rem;
        margin: 0;
    }

    .url {
        color: #666;
        font-family: "Space Mono", monospace;
        font-size: 0.9rem;
    }

    .grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        margin: 2rem 0;
    }

    .stat .value {
        color: #00ff88;
        font-family: "Space Mono", monospace;
        font-size: 2.5rem;
        line-height: 1;
    }

    .stat.highlight .value {
        color: #00ff88; /* Could be #FF3366 if urgent */
    }

    .stat .label {
        color: #666;
        font-family: "Inter", sans-serif;
        font-size: 0.9rem;
        margin-top: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .footer {
        color: #444;
        font-family: "Space Mono", monospace;
        font-size: 0.8rem;
        text-align: right;
    }
</style>
