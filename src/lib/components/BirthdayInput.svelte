<script lang="ts">
    let { setBirthday } = $props();

    let day = $state("");
    let month = $state("");
    let year = $state("");

    // Refs for auto-focus
    let dayInput: HTMLInputElement;
    let monthInput: HTMLInputElement;
    let yearInput: HTMLInputElement;
    let submitBtn: HTMLButtonElement;

    function handleInput(
        e: Event,
        nextInput: HTMLElement | null,
        limit: number,
    ) {
        const target = e.target as HTMLInputElement;
        const value = target.value;

        // Allow numeric only
        if (!/^\d*$/.test(value)) {
            target.value = value.replace(/\D/g, "");
            return;
        }

        if (value.length >= limit) {
            if (nextInput) {
                nextInput.focus();
            }
        }
    }

    function handleKeyDown(
        e: KeyboardEvent,
        prevInput: HTMLInputElement | null,
    ) {
        if (
            e.key === "Backspace" &&
            (e.target as HTMLInputElement).value === "" &&
            prevInput
        ) {
            prevInput.focus();
        }
        if (e.key === "Enter") {
            handleSubmit();
        }
    }

    function handleSubmit() {
        if (day && month && year) {
            const d = parseInt(day);
            const m = parseInt(month) - 1; // JS months are 0-indexed
            const y = parseInt(year);

            const date = new Date(y, m, d);

            // Basic validation
            if (
                date.getFullYear() === y &&
                date.getMonth() === m &&
                date.getDate() === d
            ) {
                setBirthday(date);
            } else {
                alert("Invalid date");
            }
        }
    }

    let isValid = $derived(
        day.length >= 1 && month.length >= 1 && year.length === 4,
    );
</script>

<div class="input-screen">
    <div class="card">
        <h1>HOW LONG LEFT</h1>
        <p>When were you born?</p>

        <div class="date-inputs">
            <div class="field">
                <input
                    bind:this={dayInput}
                    bind:value={day}
                    oninput={(e) => handleInput(e, monthInput, 2)}
                    onkeydown={(e) => handleKeyDown(e, null)}
                    type="text"
                    placeholder="DD"
                    maxlength="2"
                    autocomplete="off"
                />
                <span class="label">Day</span>
            </div>

            <span class="separator">/</span>

            <div class="field">
                <input
                    bind:this={monthInput}
                    bind:value={month}
                    oninput={(e) => handleInput(e, yearInput, 2)}
                    onkeydown={(e) => handleKeyDown(e, dayInput)}
                    type="text"
                    placeholder="MM"
                    maxlength="2"
                    autocomplete="off"
                />
                <span class="label">Month</span>
            </div>

            <span class="separator">/</span>

            <div class="field">
                <input
                    bind:this={yearInput}
                    bind:value={year}
                    oninput={(e) => handleInput(e, submitBtn, 4)}
                    onkeydown={(e) => handleKeyDown(e, monthInput)}
                    type="text"
                    placeholder="YYYY"
                    maxlength="4"
                    autocomplete="off"
                />
                <span class="label">Year</span>
            </div>
        </div>

        <button
            bind:this={submitBtn}
            onclick={handleSubmit}
            disabled={!isValid}
        >
            [ Show Me ]
        </button>
    </div>
</div>

<style>
    .input-screen {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 60vh;
        width: 100%;
        padding: 1rem;
    }

    .card {
        border: 1px solid rgba(102, 102, 102, 0.3);
        padding: 3rem;
        max-width: 500px;
        width: 100%;
        text-align: center;
        background: rgba(10, 10, 10, 0.6);
        backdrop-filter: blur(10px);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    h1 {
        color: var(--color-primary);
        margin-bottom: 2rem;
        font-size: 1.5rem;
        letter-spacing: -1px;
        text-shadow: 0 0 10px rgba(0, 255, 136, 0.3);
    }

    p {
        color: var(--color-secondary);
        margin-bottom: 2rem;
        font-family: var(--font-sans);
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .date-inputs {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        gap: 0.5rem;
        margin-bottom: 3rem;
    }

    .field {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    input {
        background: transparent;
        border: none;
        border-bottom: 2px solid var(--color-secondary);
        color: var(--color-primary);
        padding: 0.5rem;
        font-size: 2rem;
        outline: none;
        text-align: center;
        font-family: var(--font-mono);
        transition: border-color 0.3s;
        border-radius: 0;
    }

    input:focus {
        border-color: var(--color-primary);
        box-shadow: 0 4px 10px -4px rgba(0, 255, 136, 0.2);
    }

    /* Widths */
    input[placeholder="DD"],
    input[placeholder="MM"] {
        width: 80px;
    }
    input[placeholder="YYYY"] {
        width: 140px;
    }

    .label {
        font-size: 0.75rem;
        color: var(--color-secondary);
        text-transform: uppercase;
        font-family: var(--font-sans);
    }

    .separator {
        font-size: 2rem;
        color: var(--color-secondary);
        margin-top: 0.5rem;
    }

    button {
        background: transparent;
        border: 1px solid transparent;
        color: var(--color-primary);
        font-family: var(--font-mono);
        font-size: 1.1rem;
        cursor: pointer;
        padding: 1rem 2rem;
        transition: all 0.2s;
    }

    button:hover:not(:disabled) {
        border-color: var(--color-primary);
        box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
        transform: translateY(-1px);
    }

    button:disabled {
        opacity: 0.3;
        cursor: not-allowed;
    }
</style>
