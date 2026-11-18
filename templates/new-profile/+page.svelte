<script>
	import Meta from '#lib/Meta.svelte';
	import { world } from '#lib/world.js';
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
<svelte:head></svelte:head>
<svelte:document onclick={unmute} />

<!-- Anything with [data-link] gets the hover/click sounds and click tracking. -->
<div class="world" use:world={profile}>
	<div class="background-container">
		{#if profile.backgroundVideo}
			<video
				bind:this={video}
				id="bgVideo"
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
			<div class="audio-message" class:hidden={!muted} role="status" aria-live="polite">
				🔊 Click para activar audio
			</div>
		{:else if profile.backgroundImage}
			<div
				class="background-media background-image"
				style:background-image="url({profile.backgroundImage})"
				role="img"
				aria-label="Imagen de fondo del perfil de {profile.name}"
			></div>
		{:else}
			<div class="background-media background-fallback" aria-hidden="true"></div>
		{/if}
	</div>

	<div class="container">
		<div class="content-wrapper">
			<header class="profile-header">
				<img
					src={profile.avatar}
					class="avatar"
					width="64"
					height="64"
					alt="Avatar de {profile.name}"
					fetchpriority="high"
				/>
				<h1 class="profile-name" data-text={profile.name}>{profile.name}</h1>
			</header>

			{#if profile.description}
				<p class="profile-description">{profile.description}</p>
			{/if}

			<nav class="links-container" aria-label="Enlaces de redes sociales">
				{#each profile.links as link (link.url)}
					<a
						data-link
						class="link-button button button-default"
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="{link.label} - Se abre en una nueva pestaña"
					>
						<img
							class="link-icon icon"
							aria-hidden="true"
							src="/images/icons/{link.icon}.svg"
							alt=""
							width="20"
							height="20"
						/>
						{link.label}
					</a>
				{/each}
			</nav>
			<br />
		</div>
	</div>
</div>

<style>
	/* ==========================================================================
   BASE STYLES - Estilos compartidos entre todos los perfiles
   ========================================================================== */

	/* Reset y configuración básica */
	*,
	*::before,
	*::after {
		box-sizing: border-box;
		margin: 0;
		padding: 0;
	}

	:global(html) {
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		scroll-behavior: smooth;
	}

	.world {
		margin: 0;
		padding: 0;
		min-height: 100vh;
		overflow-x: hidden;
		position: relative;
	}

	/* ==========================================================================
   BACKGROUND CONTAINER
   ========================================================================== */

	.background-container {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
		overflow: hidden;
	}

	.background-media {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
	}

	.background-media.background-image {
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
	}

	.background-fallback {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}

	/* Video específico */
	video.background-media {
		object-fit: cover;
		pointer-events: none;
	}

	/* ==========================================================================
   AUDIO MESSAGE
   ========================================================================== */

	.audio-message {
		position: fixed;
		bottom: 20px;
		right: 20px;
		padding: 12px 20px;
		background: rgba(0, 0, 0, 0.7);
		color: white;
		border-radius: 8px;
		font-size: 14px;
		font-weight: 600;
		z-index: 100;
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		animation: pulse 2s ease-in-out infinite;
		transition:
			opacity 0.3s ease,
			transform 0.3s ease;
		cursor: pointer;
	}

	.audio-message:hover {
		transform: scale(1.05);
		background: rgba(0, 0, 0, 0.85);
	}

	.audio-message.hidden {
		animation: none; /* else the pulse keyframes override opacity: 0 */
		opacity: 0;
		pointer-events: none;
		transform: translateY(20px);
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.7;
		}
	}

	/* ==========================================================================
   MAIN CONTAINER
   ========================================================================== */

	.container {
		width: 90%;
		max-width: 600px;
		margin: 0 auto;
		padding: 20px;
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		z-index: 1;
	}

	.container.u-pull-left {
		float: left;
	}

	.content-wrapper {
		width: 100%;
		animation: fadeInUp 0.6s ease-out;
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* ==========================================================================
   PROFILE HEADER
   ========================================================================== */

	.profile-header {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
		margin-bottom: 1.5rem;
		flex-wrap: wrap;
	}

	.avatar {
		border-radius: 50%;
		object-fit: cover;
		transition:
			transform 0.3s ease,
			box-shadow 0.3s ease;
	}

	.avatar:hover {
		transform: scale(1.05);
	}

	.profile-name {
		font-size: 2rem;
		font-weight: 700;
		margin: 0;
		text-align: center;
	}

	.profile-description {
		text-align: center;
		margin: 0 0 2rem 0;
		font-size: 1rem;
		line-height: 1.5;
		opacity: 0.9;
	}

	/* ==========================================================================
   LINKS CONTAINER
   ========================================================================== */

	.links-container {
		display: flex;
		flex-direction: column;
		gap: 12px;
		width: 100%;
	}

	/* ==========================================================================
   LINK BUTTONS
   ========================================================================== */

	.link-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		padding: 14px 20px;
		text-decoration: none;
		font-weight: 600;
		font-size: 16px;
		border-radius: 8px;
		transition: all 0.3s ease;
		cursor: pointer;
		position: relative;
		overflow: hidden;
		background: rgba(255, 255, 255, 0.1);
		border: 2px solid rgba(255, 255, 255, 0.2);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
	}

	.link-button::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: rgba(255, 255, 255, 0.1);
		transition: left 0.3s ease;
	}

	.link-button:hover::before,
	.link-button:focus::before {
		left: 0;
	}

	.link-button:hover,
	.link-button:focus {
		transform: translateY(-2px);
		box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
		outline: none;
	}

	.link-button:active {
		transform: translateY(0);
	}

	.link-icon {
		margin-right: 10px;
		width: 20px;
		height: 20px;
		flex-shrink: 0;
	}

	/* ==========================================================================
   LOADING STATE
   ========================================================================== */

	.loading-container {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		z-index: 9999;
	}

	.loading-spinner {
		font-size: 1.5rem;
		color: white;
		font-weight: 600;
		animation: pulse 1.5s ease-in-out infinite;
	}

	/* ==========================================================================
   RESPONSIVE DESIGN
   ========================================================================== */

	@media (max-width: 768px) {
		.container {
			width: 95%;
			padding: 15px;
		}

		.container.u-pull-left {
			padding-left: 15px;
		}

		.profile-name {
			font-size: 1.75rem;
		}

		.profile-description {
			font-size: 0.95rem;
		}

		.link-button {
			padding: 12px 16px;
			font-size: 15px;
		}

		.audio-message {
			bottom: 15px;
			right: 15px;
			font-size: 12px;
			padding: 10px 16px;
		}
	}

	@media (max-width: 480px) {
		.profile-header {
			flex-direction: column;
			gap: 12px;
		}

		.profile-name {
			font-size: 1.5rem;
		}

		.link-button {
			font-size: 14px;
		}
	}

	/* ==========================================================================
   ACCESSIBILITY
   ========================================================================== */

	/* Focus visible para navegación por teclado */
	:focus-visible {
		outline: 2px solid rgba(255, 255, 255, 0.8);
		outline-offset: 2px;
	}

	/* Reducir movimiento para usuarios que lo prefieran */
	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			animation-duration: 0.01ms !important;
			animation-iteration-count: 1 !important;
			transition-duration: 0.01ms !important;
			scroll-behavior: auto !important;
		}
	}

	/* Alto contraste */
	@media (prefers-contrast: high) {
		.link-button {
			border-width: 3px;
		}
	}

	/* ==========================================================================
   UTILITIES
   ========================================================================== */

	.hidden {
		display: none !important;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border-width: 0;
	}

	.world {
		color: #fff;
		font-family: system-ui, sans-serif;
	}

	/* Needed so the fixed background (z-index: -1) paints above .world's own background. */
	.world {
		position: relative;
		z-index: 0;
		min-height: 100vh;
	}
</style>
