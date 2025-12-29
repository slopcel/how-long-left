<script lang="ts">
	import { onMount } from "svelte";
	import { calculateTimeLeft } from "$lib/calculations";
	import BirthdayInput from "$lib/components/BirthdayInput.svelte";
	import Dashboard from "$lib/components/Dashboard.svelte";

	let birthday: Date | null = $state(null);
	let timeLeft: ReturnType<typeof calculateTimeLeft> | null = $state(null);
	let showInput = $state(true);
	let interval: any;
	let isPast = $state(false);

	onMount(() => {
		const saved = localStorage.getItem("howlongleft_birthday");
		if (saved) {
			const date = new Date(saved);
			// Validate date
			if (!isNaN(date.getTime())) {
				handleSetBirthday(date);
			}
		}
	});

	function handleSetBirthday(date: Date) {
		if (date > new Date()) {
			alert("You haven't been born yet?");
			return;
		}

		birthday = date;
		localStorage.setItem("howlongleft_birthday", date.toISOString());
		showInput = false;
		updateTime();

		if (interval) clearInterval(interval);
		interval = setInterval(updateTime, 100); // 100ms update for smooth feel
	}

	function handleReset() {
		localStorage.removeItem("howlongleft_birthday");
		birthday = null;
		showInput = true;
		timeLeft = null;
		isPast = false;
		if (interval) clearInterval(interval);
	}

	function updateTime() {
		if (!birthday) return;
		const result = calculateTimeLeft(birthday);

		if (result.msLeft <= 0) {
			isPast = true;
			// Clean up interval if we don't want to animate "negative" time
			// But user might want to see how long ago they "died"?
			// Prompt says: "Show a gentle message".
			clearInterval(interval);
		} else {
			isPast = false;
		}
		timeLeft = result;
	}
</script>

<svelte:head>
	<title>How Long Left</title>
	<meta
		name="description"
		content="The clock is ticking. See how much time you have left."
	/>

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://how-long-left.slopcel.com/" />
	<meta property="og:title" content="How Long Left" />
	<meta
		property="og:description"
		content="The clock is ticking. See how much time you have left."
	/>
	<meta property="og:image" content="/main-og-image.png" />

	<!-- Twitter -->
	<meta property="twitter:card" content="summary_large_image" />
	<meta property="twitter:url" content="https://how-long-left.slopcel.com/" />
	<meta property="twitter:title" content="How Long Left" />
	<meta
		property="twitter:description"
		content="The clock is ticking. See how much time you have left."
	/>
	<meta property="twitter:image" content="/main-og-image.png" />
</svelte:head>

<main>
	{#if showInput}
		<BirthdayInput setBirthday={handleSetBirthday} />
	{:else if isPast}
		<div class="message-container">
			<h1>You've already beaten the odds.</h1>
			<p>Every moment is a bonus.</p>
			<button onclick={handleReset}>[Reset]</button>
		</div>
	{:else if timeLeft}
		<Dashboard {timeLeft} onReset={handleReset} />
	{/if}
</main>

<style>
	main {
		flex: 1;
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.message-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		flex: 1;
		text-align: center;
		padding: 2rem;
	}

	h1 {
		font-size: 2rem;
		margin-bottom: 1rem;
		color: var(--color-primary);
	}

	p {
		color: var(--color-secondary);
		font-size: 1.2rem;
	}

	button {
		background: none;
		border: 1px solid var(--color-secondary);
		padding: 0.5rem 1rem;
		color: var(--color-secondary);
		margin-top: 2rem;
		cursor: pointer;
		font-family: var(--font-mono);
		transition: all 0.2s;
	}

	button:hover {
		border-color: var(--color-primary);
		color: var(--color-primary);
	}
</style>
