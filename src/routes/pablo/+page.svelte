<script>
	import Meta from '#lib/Meta.svelte';
	import { world } from '#lib/world.js';
	import { menu } from '#lib/menu.js';
	import profile from './profile.js';

	let video = $state();
	let muted = $state(true);

	// Click anywhere (except links) to turn the background video's audio on.
	function unmute(e) {
		if (!video || !muted || e.target.closest('a')) return;
		video.muted = false;
		muted = false;
	}
</script>

<Meta {profile} />
<svelte:head>
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap"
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
	<div class="shade" aria-hidden="true"></div>
	<div class="spot" aria-hidden="true"></div>

	<!-- velvet curtains: they open on load and stay as side drapes -->
	<div class="curtain l" aria-hidden="true"></div>
	<div class="curtain r" aria-hidden="true"></div>
	<div class="valance" aria-hidden="true"></div>

	<main>
		<div class="card">
			<i class="gem tl" aria-hidden="true">◆</i>
			<i class="gem tr" aria-hidden="true">◆</i>
			<i class="gem bl" aria-hidden="true">◆</i>
			<i class="gem br" aria-hidden="true">◆</i>

			<header>
				<img
					class="avatar"
					src={profile.avatar}
					width="110"
					height="140"
					alt="Avatar de {profile.name}"
					fetchpriority="high"
				/>
				<h1>{profile.name}</h1>
				<p class="divider" aria-hidden="true">◆ ◆ ◆</p>
				{#if profile.description}<p class="tag">{profile.description}</p>{/if}
			</header>

			<nav aria-label="Enlaces" use:menu>
				<ul>
					{#each profile.links as link (link.url)}
						<li>
							<a
								class="item"
								data-link
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label="{link.label} - Se abre en una nueva pestaña"
							>
								<img src="/images/icons/{link.icon}.svg" alt="" width="20" height="20" />
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	</main>

	<div class="audio-message" class:hidden={!muted} role="status" aria-live="polite">
		🔊 Click para activar audio
	</div>
</div>

<style>
	.world {
		--wine: #3e010b;
		--wine-dark: #1a0005;
		--gold: #d4af37;
		--gold-hi: #ffd700;
		--rose: #c77d8e;
		position: relative;
		z-index: 0; /* stacking context: lets the fixed background sit above our own bg */
		min-height: 100vh;
		overflow-x: clip;
		background: linear-gradient(135deg, var(--wine-dark), var(--wine) 50%, var(--wine-dark));
		color: var(--gold);
		font-family: 'Archivo Black', sans-serif;
		text-transform: uppercase;
		letter-spacing: 0.18em;
	}

	/* ---------- stage: video, shade, spotlight ---------- */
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
	}
	.shade,
	.spot {
		position: fixed;
		inset: 0;
		z-index: 1;
		pointer-events: none;
	}
	.shade {
		background: radial-gradient(ellipse at center, rgba(26, 0, 5, 0.45), rgba(26, 0, 5, 0.9));
	}
	.spot {
		background: radial-gradient(ellipse 45% 75% at 50% 0%, rgba(255, 215, 0, 0.2), transparent 70%);
		animation: flicker 6s ease-in-out infinite;
	}
	@keyframes flicker {
		50% {
			opacity: 0.7;
		}
	}

	/* ---------- curtains ---------- */
	.curtain {
		position: fixed;
		top: 0;
		bottom: 0;
		z-index: 4;
		width: 50%;
		pointer-events: none;
		background:
			linear-gradient(180deg, transparent 70%, rgba(0, 0, 0, 0.55)),
			repeating-linear-gradient(
				90deg,
				#5a0414 0 26px,
				#3e010b 26px 38px,
				#7a0a1e 38px 60px,
				#3e010b 60px 74px
			);
		box-shadow: 0 0 40px rgba(0, 0, 0, 0.8);
		/* resting state = open; the animation only plays the opening */
		transform: translateX(calc(var(--dir) * 82%));
		animation: open 1.8s 0.3s cubic-bezier(0.7, 0, 0.2, 1) backwards;
	}
	.curtain.l {
		--dir: -1;
		left: 0;
	}
	.curtain.r {
		--dir: 1;
		right: 0;
	}
	@keyframes open {
		from {
			transform: none;
		}
	}
	.valance {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 5;
		height: 18px;
		pointer-events: none;
		background: linear-gradient(180deg, var(--gold-hi), var(--gold) 60%, #7a5c10);
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.7);
	}

	/* ---------- the card ---------- */
	main {
		position: relative;
		z-index: 2;
		box-sizing: border-box;
		min-height: 100vh;
		display: grid;
		place-items: center;
		padding: 72px 24px;
	}
	.card {
		position: relative;
		box-sizing: border-box;
		width: min(100%, 430px);
		padding: 44px 34px 40px;
		background: rgba(26, 0, 5, 0.72);
		backdrop-filter: blur(6px);
		border: 1px solid var(--gold);
		outline: 1px solid rgba(212, 175, 55, 0.45);
		outline-offset: 8px;
		box-shadow:
			0 20px 60px rgba(0, 0, 0, 0.7),
			inset 0 0 40px rgba(212, 175, 55, 0.08);
		animation: rise 1s 1.2s ease backwards;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
	}
	.gem {
		position: absolute;
		font-style: normal;
		font-size: 0.8rem;
		color: var(--gold-hi);
		line-height: 1;
	}
	.tl {
		top: -7px;
		left: -7px;
	}
	.tr {
		top: -7px;
		right: -7px;
	}
	.bl {
		bottom: -7px;
		left: -7px;
	}
	.br {
		bottom: -7px;
		right: -7px;
	}

	header {
		text-align: center;
	}
	.avatar {
		display: block;
		width: 110px;
		height: 140px;
		margin: 0 auto 22px;
		object-fit: cover;
		border: 3px solid var(--gold);
		border-radius: 60px 60px 0 0; /* art-deco arch */
		box-shadow: 0 0 30px rgba(212, 175, 55, 0.45);
		filter: brightness(1.05) contrast(1.15);
	}
	h1 {
		margin: 0;
		font-size: clamp(2rem, 9vw, 2.8rem);
		font-weight: 400; /* Archivo Black is already black; avoids faux bold */
		letter-spacing: 0.22em;
		/* gold foil with a slow shimmer */
		background: linear-gradient(
			100deg,
			var(--gold) 30%,
			#fff3b0 48%,
			var(--gold-hi) 52%,
			var(--gold) 70%
		);
		background-size: 250% 100%;
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
		animation: shimmer 5s linear infinite;
	}
	@keyframes shimmer {
		from {
			background-position: 100% 0;
		}
		to {
			background-position: -100% 0;
		}
	}
	.divider {
		margin: 14px 0 0;
		font-size: 0.6rem;
		letter-spacing: 0.8em;
		color: var(--rose);
	}
	.tag {
		margin: 10px 0 0;
		font-size: 0.8rem;
		color: var(--rose);
	}

	/* ---------- the menu ---------- */
	ul {
		list-style: none;
		margin: 30px 0 0;
		padding: 0;
		border-top: 1px solid rgba(212, 175, 55, 0.35);
	}
	li {
		border-bottom: 1px solid rgba(212, 175, 55, 0.35);
	}
	.item {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 14px;
		padding: 18px 12px;
		color: var(--gold);
		font-size: 0.95rem;
		text-decoration: none;
		transition:
			letter-spacing 0.3s,
			background 0.3s,
			color 0.3s;
	}
	.item::before,
	.item::after {
		content: '◆';
		font-size: 0.5rem;
		opacity: 0;
		transition: opacity 0.3s;
	}
	.item:focus {
		outline: none;
		letter-spacing: 0.3em;
		color: var(--wine-dark);
		background: linear-gradient(90deg, var(--gold), var(--gold-hi), var(--gold));
	}
	.item:focus::before,
	.item:focus::after {
		opacity: 1;
	}
	.item img {
		width: 20px;
		height: 20px;
		opacity: 0.85;
	}
	.item:focus img {
		filter: brightness(0);
	}

	.audio-message {
		position: fixed;
		right: 24px;
		bottom: 24px;
		z-index: 6;
		padding: 10px 16px;
		background: rgba(26, 0, 5, 0.85);
		border: 1px solid var(--gold);
		color: var(--gold);
		font-size: 0.65rem;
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
		.curtain {
			transform: translateX(calc(var(--dir) * 92%)); /* keep drapes off the card */
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.spot,
		h1,
		.card,
		.curtain {
			animation: none;
		}
		.item {
			transition: none;
		}
	}
</style>
