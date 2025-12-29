<script lang="ts">
    import MeetCreator from "$lib/components/MeetCreator.svelte";
</script>

<div class="about-page">
    <div class="nav">
        <a href="/" class="back-link">
            <span>←</span> Back
        </a>
    </div>

    <div class="content">
        <h1>About How Long Left</h1>

        <p class="intro">
            We spend our lives as if they were infinite. They are not.
        </p>

        <div class="explanation">
            <p>
                <strong>How Long Left</strong> is a <em>memento mori</em> for the
                digital age. It calculates your approximate life expectancy based
                on global averages and visualizes the remaining time in various units—from
                summers to heartbeats.
            </p>
            <p>
                The goal isn't to depress you, but to instill a sense of
                urgency. When we see the numbers ticking down, we're reminded
                that every second is a resource we're spending.
            </p>

            <h2 class="section-title">How the numbers are calculated</h2>
            <p>
                All calculations are based on an estimated life expectancy of <strong
                    >80 years</strong
                >. We take your birth date, add 80 years to determine the target
                date, and calculate the difference from "now".
            </p>
            <ul class="calc-list">
                <li><strong>Sunrises:</strong> 1 per remaining day</li>
                <li>
                    <strong>Weekends:</strong> Remaining weeks (assuming 1 weekend
                    per week)
                </li>
                <li><strong>Full Moons:</strong> Roughly 1 every 29.5 days</li>
                <li>
                    <strong>Parent Visits:</strong> 2 visits per remaining year
                </li>
                <li><strong>Coffee:</strong> 2 cups per remaining day</li>
                <li><strong>Books:</strong> 1 book per remaining month</li>
                <li><strong>Meals:</strong> 3 meals per remaining day</li>
                <li>
                    <strong>Heartbeats:</strong> Remaining seconds × 1.16 (based
                    on avg 70 BPM)
                </li>
            </ul>

            <p>
                <strong>Privacy Note:</strong> Your birth date is stored only in
                your browser's local storage. No data is sent to any server. No tracking.
                Just you and the clock.
            </p>
        </div>

        <div class="creator-section">
            <MeetCreator />
        </div>
    </div>
</div>

<style>
    .about-page {
        /* Full screen take over */
        min-height: 100vh;
        padding: 2rem;
        max-width: 800px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
    }

    .nav {
        margin-bottom: 3rem;
    }

    .back-link {
        color: var(--color-secondary);
        text-decoration: none;
        font-family: var(--font-mono);
        font-size: 1rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        transition: color 0.2s;
    }

    .back-link:hover {
        color: var(--color-primary);
    }

    .content {
        animation: fade-in 0.5s ease-out;
    }

    h1 {
        color: var(--color-primary);
        font-size: 2rem;
        margin-bottom: 2rem;
        border-bottom: 1px solid rgba(102, 102, 102, 0.3);
        padding-bottom: 1rem;
    }

    p {
        color: #ccc;
        font-size: 1.1rem;
        line-height: 1.8;
        margin-bottom: 1.5rem;
    }

    .intro {
        font-size: 1.4rem;
        color: #fff;
        font-weight: 300;
    }

    strong {
        color: #fff;
        font-weight: 600;
    }

    em {
        color: var(--color-primary);
        font-style: normal;
    }

    .explanation {
        margin-bottom: 4rem;
    }

    .creator-section {
        margin-top: 2rem;
    }

    @keyframes fade-in {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .section-title {
        font-size: 1.5rem;
        margin-top: 2rem;
        margin-bottom: 1rem;
        color: var(--color-primary);
        font-family: var(--font-mono);
    }

    .calc-list {
        list-style: none;
        padding: 0;
        margin-bottom: 2rem;
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.5rem;
    }

    @media (min-width: 640px) {
        .calc-list {
            grid-template-columns: 1fr 1fr;
        }
    }

    .calc-list li {
        color: #ccc;
        font-size: 0.95rem;
        padding-left: 1rem;
        border-left: 2px solid var(--color-secondary);
    }

    .calc-list strong {
        color: #fff;
        margin-right: 0.5rem;
    }
</style>
