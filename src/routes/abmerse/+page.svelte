<script>
	import { onMount } from 'svelte';
	import Meta from '#lib/Meta.svelte';
	import { world } from '#lib/world.js';
	import { menu } from '#lib/menu.js';
	import profile from './profile.js';

	const pad = (n) => String(n).padStart(2, '0');
	let video = $state();
	let muted = $state(true);
	let now = $state(0); // selected "track"
	let secs = $state(0);
	const tc = $derived(`${pad(Math.floor(secs / 60))}:${pad(secs % 60)}`);

	// Click anywhere (except links) to turn the background video's audio on.
	function unmute(e) {
		if (!video || !muted || e.target.closest('a')) return;
		video.muted = false;
		muted = false;
	}
	function onfocusin(e) {
		const i = e.target.dataset.i;
		if (i) now = +i;
	}

	onMount(() => {
		const t = setInterval(() => secs++, 1000);
		return () => clearInterval(t);
	});
</script>

<Meta {profile} />
<svelte:head>
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
	/>
</svelte:head>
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
				aria-label={muted
					? 'Video de fondo decorativo (silenciado)'
					: 'Video de fondo con audio activo'}
			>
				<source src={profile.backgroundVideo} type="video/mp4" />
			</video>
		{/if}
	</div>
	<div class="tint" aria-hidden="true"></div>
	<div class="scan" aria-hidden="true"></div>
	<div class="bar top" aria-hidden="true"></div>
	<div class="bar bottom" aria-hidden="true"></div>

	<!-- VHS on-screen display -->
	<div class="osd tl" aria-hidden="true">▶ PLAY <span class="rec">● REC</span></div>
	<div class="osd tr" aria-hidden="true">SP {tc}</div>
	<div class="osd bl" aria-hidden="true">
		TRACK {pad(now + 1)}/{pad(profile.links.length)} ▸ {profile.links[now].label}
	</div>

	<main>
		<header>
			<img
				class="avatar"
				src={profile.avatar}
				width="72"
				height="72"
				alt="Avatar de {profile.name}"
				fetchpriority="high"
			/>
			<div>
				<h1 data-text={profile.name}>{profile.name}</h1>
				{#if profile.description}<p class="tag">{profile.description}</p>{/if}
			</div>
		</header>

		<nav aria-label="Enlaces" use:menu {onfocusin}>
			<ul>
				{#each profile.links as link, i (link.url)}
					<li>
						<a
							class="item"
							data-link
							data-i={i}
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="{link.label} - Se abre en una nueva pestaña"
						>
							<span class="n" aria-hidden="true">{pad(i + 1)}</span>
							<img src="/images/icons/{link.icon}.svg" alt="" width="20" height="20" />
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</main>

	<div class="audio-message" class:hidden={!muted} role="status" aria-live="polite">
		🔊 Click para activar audio
	</div>
</div>

<style>
	.world {
		--pink: #ff2a6d;
		--purple: #d62ad0;
		--cyan: #05d9e8;
		--yellow: #fff64f;
		position: relative;
		z-index: 0; /* stacking context: lets the fixed background sit above our own bg */
		min-height: 100vh;
		overflow-x: clip;
		background: #0d0114;
		color: var(--cyan);
		font-family: 'Press Start 2P', monospace;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	/* ---------- background: video + neon tint + CRT ---------- */
	.background-container {
		position: fixed;
		inset: 0;
		z-index: -1;
	}
	video {
		width: 100%;
		height: 100%;
		object-fit: cover;
		pointer-events: none;
		filter: saturate(1.5) contrast(1.2) hue-rotate(-10deg);
	}
	.tint {
		position: fixed;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		mix-blend-mode: multiply;
		background: radial-gradient(
			circle,
			rgba(255, 42, 109, 0.15),
			rgba(214, 42, 208, 0.25) 50%,
			rgba(13, 1, 20, 0.85)
		);
		animation: breathe 4s ease-in-out infinite;
	}
	.scan {
		position: fixed;
		inset: 0;
		z-index: 6;
		pointer-events: none;
		background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.18) 0 1px, transparent 1px 3px);
	}
	@keyframes breathe {
		50% {
			opacity: 0.6;
		}
	}
	.bar {
		position: fixed;
		left: 0;
		right: 0;
		z-index: 5;
		height: 14px;
		background: repeating-linear-gradient(
			135deg,
			var(--pink) 0 20px,
			var(--purple) 20px 40px,
			var(--cyan) 40px 60px
		);
		background-size: 120px 100%;
		animation: slide 2s linear infinite;
	}
	.bar.top {
		top: 0;
	}
	.bar.bottom {
		bottom: 0;
		animation-direction: reverse;
	}
	@keyframes slide {
		to {
			background-position-x: 120px;
		}
	}

	/* ---------- VHS OSD ---------- */
	.osd {
		position: fixed;
		z-index: 5;
		font-size: 0.65rem;
		color: #fff;
		text-shadow:
			2px 0 var(--pink),
			-2px 0 var(--cyan);
	}
	.tl {
		top: 34px;
		left: 28px;
	}
	.tr {
		top: 34px;
		right: 28px;
	}
	.bl {
		bottom: 36px;
		left: 28px;
		max-width: 70vw;
	}
	.rec {
		margin-left: 14px;
		color: var(--pink);
		animation: blink 1s steps(2) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	/* ---------- layout: a tilted menu ---------- */
	main {
		position: relative;
		z-index: 2;
		box-sizing: border-box;
		min-height: 100vh;
		max-width: 620px;
		margin: 0 auto;
		padding: 90px 24px 90px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 36px;
		transform: rotate(-3deg);
		animation: drop 0.5s steps(6) both;
	}
	@keyframes drop {
		from {
			opacity: 0;
			transform: rotate(-3deg) translateY(-40px);
		}
	}
	header {
		display: flex;
		align-items: center;
		gap: 20px;
	}
	.avatar {
		width: 72px;
		height: 72px;
		flex: none;
		object-fit: cover;
		border: 4px solid var(--pink);
		box-shadow:
			0 0 20px var(--pink),
			0 0 40px var(--purple);
		image-rendering: pixelated;
	}
	h1 {
		position: relative;
		margin: 0;
		font-size: clamp(1.4rem, 6vw, 2.6rem);
		line-height: 1.1;
		color: var(--pink);
		text-shadow:
			3px 3px 0 var(--purple),
			6px 6px 0 var(--cyan);
	}
	h1::before {
		content: attr(data-text);
		position: absolute;
		inset: 0;
		color: var(--yellow);
		text-shadow: none;
		clip-path: inset(0 0 70% 0);
		opacity: 0;
		animation: glitch 3s steps(1) infinite;
	}
	@keyframes glitch {
		0%,
		88%,
		100% {
			transform: none;
			opacity: 0;
		}
		90% {
			transform: translate(-6px, 2px);
			opacity: 1;
		}
		94% {
			transform: translate(5px, -2px);
			opacity: 1;
		}
	}
	.tag {
		margin: 14px 0 0;
		font-size: 0.6rem;
		line-height: 1.8;
		color: var(--yellow);
		text-shadow: 2px 2px 0 var(--purple);
	}

	/* ---------- the menu ---------- */
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.item {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 16px 18px;
		background: rgba(13, 1, 20, 0.65);
		border-left: 6px solid var(--pink);
		color: var(--cyan);
		font-size: clamp(0.65rem, 2.4vw, 0.9rem);
		text-decoration: none;
		transition: transform 0.08s steps(2);
	}
	.item:focus {
		outline: none;
		background: var(--pink);
		color: #0d0114;
		border-left-color: var(--yellow);
		transform: translateX(22px) skewX(-8deg);
		box-shadow:
			6px 6px 0 var(--cyan),
			0 0 30px var(--pink);
	}
	.n {
		font-size: 0.6rem;
		color: var(--purple);
	}
	.item:focus .n {
		color: #0d0114;
	}
	.item img {
		width: 20px;
		height: 20px;
		filter: drop-shadow(0 0 5px var(--cyan));
	}
	.item:focus img {
		filter: brightness(0);
	}

	.audio-message {
		position: fixed;
		right: 24px;
		bottom: 36px;
		z-index: 7;
		padding: 12px 16px;
		background: linear-gradient(135deg, var(--pink), var(--purple));
		border: 2px solid var(--cyan);
		box-shadow:
			0 0 10px var(--cyan),
			0 0 20px var(--pink);
		color: #fff;
		font-size: 0.55rem;
		transition:
			opacity 0.3s,
			transform 0.3s;
	}
	.audio-message.hidden {
		opacity: 0;
		pointer-events: none;
		transform: translateY(20px);
	}

	@media (max-width: 700px) {
		main {
			transform: rotate(-2deg);
			padding-top: 70px;
		}
		.osd.tr,
		.osd.bl {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.tint,
		.bar,
		.rec,
		h1::before,
		main {
			animation: none;
		}
		.item {
			transition: none;
		}
	}
</style>
