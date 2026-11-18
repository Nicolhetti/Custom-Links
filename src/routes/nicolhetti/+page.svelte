<script>
	import { onMount, tick } from 'svelte';
	import { fly } from 'svelte/transition';
	import Meta from '#lib/Meta.svelte';
	import { world } from '#lib/world.js';
	import profile from './profile.js';

	// Menu = links grouped by `group` (order of first appearance). A group with one link is shown directly.
	const root = [...Map.groupBy(profile.links, (l) => l.group)].map(([label, links]) =>
		links.length === 1 ? links[0] : { label, links }
	);
	const calm =
		typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

	let open = $state(null); // opened group, or null for the main menu
	const items = $derived(open ? open.links : root);
	let nav = $state();
	let video = $state();
	let muted = $state(true);

	// Selection IS focus: keyboard, mouse hover and screen readers all share one highlight.
	const els = () => [...nav.querySelectorAll('.item')];
	const select = (el) => el?.focus({ preventScroll: false });

	async function enter(group) {
		open = group;
		await tick();
		select(els()[0]);
	}
	async function back() {
		if (!open) return;
		const g = open.label;
		open = null;
		await tick();
		select(els().find((el) => el.dataset.group === g));
	}

	/** @param {KeyboardEvent} e */
	function onkeydown(e) {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		const list = els();
		const i = list.indexOf(/** @type {HTMLElement} */ (document.activeElement));
		const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
		if (step) {
			e.preventDefault();
			select(i < 0 ? list[0] : list[(i + step + list.length) % list.length]);
		} else if (e.key === 'ArrowRight' && list[i]?.dataset.group) {
			list[i].click();
		} else if (['Escape', 'Backspace', 'ArrowLeft'].includes(e.key)) {
			back();
		}
	}

	// Click anywhere (except links) to turn the background video's audio on.
	function unmute(e) {
		if (!video || !muted || e.target.closest('a')) return;
		video.muted = false;
		muted = false;
	}

	onMount(() => select(els()[0]));
</script>

<Meta {profile} />
<svelte:window {onkeydown} />
<svelte:document onclick={unmute} />

<div class="world" use:world={profile}>
	<div class="background-container">
		{#if profile.backgroundVideo}
			<video
				bind:this={video}
				autoplay
				loop
				muted
				playsinline
				class="background-media"
				aria-label={muted
					? 'Video de fondo decorativo (silenciado)'
					: 'Video de fondo con audio activo'}
			>
				<source src={profile.backgroundVideo} type="video/mp4" />
			</video>
		{/if}
	</div>
	<div class="grain" aria-hidden="true"></div>

	<main>
		<header>
			<!-- <img
				class="avatar"
				src={profile.avatar}
				width="56"
				height="56"
				alt="Avatar de {profile.name}"
				fetchpriority="high"
			/> -->
			<h1>{profile.name}</h1>
			{#if profile.description}<p class="tagline">{profile.description}</p>{/if}
		</header>

		<nav bind:this={nav} aria-label={open ? open.label : 'Enlaces'}>
			{#key open}
				<ul in:fly={{ x: -24, duration: calm ? 0 : 220 }}>
					{#if open}
						<li><button class="crumb" onclick={back}>‹ {open.label}</button></li>
					{/if}
					{#each items as item (item.url ?? item.label)}
						<li>
							{#if item.url}
								<a
									class="item"
									data-link
									href={item.url}
									target="_blank"
									rel="noopener noreferrer"
									aria-label="{item.label} - Se abre en una nueva pestaña"
									onmouseenter={(e) => select(e.currentTarget)}
								>
									<img src="/images/icons/{item.icon}.svg" alt="" width="20" height="20" />
									{item.label}
								</a>
							{:else}
								<button
									class="item"
									data-sound
									data-group={item.label}
									aria-haspopup="true"
									onclick={() => enter(item)}
									onmouseenter={(e) => select(e.currentTarget)}
								>
									{item.label}
									<span class="chev" aria-hidden="true">›</span>
								</button>
							{/if}
						</li>
					{/each}
				</ul>
			{/key}
		</nav>
	</main>

	<footer class="hints" aria-hidden="true">
		<span><kbd>↑</kbd><kbd>↓</kbd> Seleccionar</span>
		<span><kbd>↵</kbd> Abrir</span>
		{#if open}<span><kbd>Esc</kbd> Atrás</span>{/if}
	</footer>
	<div class="audio-message" class:hidden={!muted} role="status" aria-live="polite">
		🔊 Click para activar audio
	</div>
</div>

<style>
	@font-face {
		font-display: swap;
		font-family: 'Press Gothic';
		font-style: normal;
		font-weight: 600;
		src: url('/fonts/pressgothic.otf');
	}

	.world {
		--glow: #fbf7b0;
		--dim: rgba(255, 255, 255, 0.5);
		position: relative;
		z-index: 0; /* stacking context: lets the fixed background sit above our own bg */
		min-height: 100vh;
		background: #0b0b0a;
		color: #fff;
		font-family: 'Press Gothic', sans-serif;
		font-weight: 600;
		font-synthesis: none;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	/* ---------- atmosphere: video, shade, vignette, film grain ---------- */
	.background-container {
		position: fixed;
		inset: 0;
		z-index: -1;
		overflow: hidden;
	}
	.background-media {
		width: 100%;
		height: 100%;
		object-fit: cover;
		pointer-events: none;
		filter: saturate(0.8) contrast(1.1);
	}
	.background-container::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
		background: linear-gradient(
			90deg,
			rgba(0, 0, 0, 0.88) 0%,
			rgba(0, 0, 0, 0.55) 45%,
			transparent 100%
		);
	}
	.background-container::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
		background: radial-gradient(ellipse at 60% 50%, transparent 40%, rgba(0, 0, 0, 0.75) 100%);
	}
	.grain {
		position: fixed;
		inset: -50px;
		z-index: 1;
		pointer-events: none;
		opacity: 0.09;
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
		animation: grain 0.6s steps(6) infinite;
	}
	@keyframes grain {
		0% {
			transform: translate(0, 0);
		}
		20% {
			transform: translate(-20px, 12px);
		}
		40% {
			transform: translate(14px, -22px);
		}
		60% {
			transform: translate(-30px, -8px);
		}
		80% {
			transform: translate(24px, 18px);
		}
		100% {
			transform: translate(0, 0);
		}
	}

	/* ---------- layout: a menu anchored left, vertically centred ---------- */
	main {
		position: relative;
		z-index: 2;
		box-sizing: border-box;
		min-height: 100vh;
		max-width: 680px;
		padding: clamp(32px, 8vh, 96px) clamp(24px, 8vw, 140px) 96px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: clamp(24px, 5vh, 48px);
		animation: in 0.8s ease-out;
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateX(-24px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	/* header .avatar {
		display: block;
		width: 56px;
		height: 56px;
		object-fit: cover;
		margin-bottom: 18px;
		border: 1px solid rgba(255, 255, 255, 0.35);
		filter: grayscale(0.6) contrast(1.15);
	} */
	h1 {
		margin: 0;
		font-size: clamp(2.6rem, 7vw, 4.8rem);
		line-height: 0.95;
		letter-spacing: 0.06em;
		text-shadow: 0 2px 24px rgba(0, 0, 0, 0.8);
	}
	.tagline {
		margin: 18px 0 0;
		padding-left: 14px;
		max-width: 420px;
		border-left: 2px solid var(--glow);
		font-size: 0.85rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.75);
	}

	/* ---------- the menu ---------- */
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		width: min(100%, 420px);
	}
	.item,
	.crumb {
		display: flex;
		align-items: center;
		gap: 14px;
		box-sizing: border-box;
		width: 100%;
		margin: 0;
		padding: 9px 12px 9px 16px;
		border: 0;
		border-left: 2px solid transparent;
		background: none;
		font: inherit;
		letter-spacing: inherit;
		text-transform: inherit;
		text-align: left;
		text-decoration: none;
		cursor: pointer;
	}
	.item {
		font-size: clamp(1.15rem, 2.2vw, 1.55rem);
		color: var(--dim);
		transition:
			color 0.15s,
			transform 0.15s,
			background 0.15s,
			border-color 0.15s;
	}
	.item:focus {
		outline: none;
		color: #fff;
		transform: translateX(8px);
		border-left-color: var(--glow);
		background: linear-gradient(90deg, rgba(251, 247, 176, 0.16), transparent 85%);
		text-shadow: 0 0 18px rgba(251, 247, 176, 0.45);
	}
	.item img {
		width: 20px;
		height: 20px;
		opacity: 0.55;
		filter: grayscale(1) brightness(1.4);
		transition: opacity 0.15s;
	}
	.item:focus img {
		opacity: 1;
	}
	.chev {
		margin-left: auto;
		opacity: 0.6;
	}
	.crumb {
		font-size: 0.8rem;
		letter-spacing: 0.2em;
		color: rgba(251, 247, 176, 0.75);
	}
	.crumb:hover,
	.crumb:focus-visible {
		color: var(--glow);
	}

	/* ---------- hints & audio ---------- */
	.hints {
		position: fixed;
		left: clamp(24px, 8vw, 140px);
		bottom: 24px;
		z-index: 3;
		display: flex;
		gap: 24px;
		font-size: 0.72rem;
		color: rgba(255, 255, 255, 0.55);
	}
	kbd {
		margin-right: 4px;
		padding: 1px 6px;
		border: 1px solid rgba(255, 255, 255, 0.4);
		font: inherit;
	}
	.audio-message {
		position: fixed;
		right: 24px;
		bottom: 24px;
		z-index: 3;
		padding: 10px 20px;
		background: rgba(0, 0, 0, 0.7);
		border-left: 3px solid var(--glow);
		color: var(--glow);
		font-size: 0.75rem;
		animation: pulse 2s ease-in-out infinite;
		transition:
			opacity 0.3s,
			transform 0.3s;
	}
	.audio-message.hidden {
		animation: none; /* else the pulse keyframes override opacity: 0 */
		opacity: 0;
		pointer-events: none;
		transform: translateY(20px);
	}
	@keyframes pulse {
		50% {
			opacity: 0.6;
		}
	}

	@media (hover: none), (max-width: 700px) {
		.hints {
			display: none;
		}
	}
	@media (max-width: 700px) {
		.background-container::before {
			background: rgba(0, 0, 0, 0.62);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.grain,
		main,
		.audio-message {
			animation: none;
		}
		.item {
			transition: none;
		}
	}
</style>
