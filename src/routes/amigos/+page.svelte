<script>
	// Every folder in src/routes with a profile.js shows up here automatically.
	const people = Object.entries(
		import.meta.glob('../*/profile.js', { eager: true, import: 'default' })
	)
		.map(([path, p]) => ({ user: path.split('/')[1], .../** @type {any} */ (p) }))
		.sort((a, b) => a.name.localeCompare(b.name));
</script>

<svelte:head>
	<title>Amigos - Links</title>
	<meta name="description" content="Los perfiles de links.nicolhetti.com" />
</svelte:head>

<div class="world">
	<div class="grain" aria-hidden="true"></div>
	<main>
		<p class="kicker">Con la participación de</p>
		<ul>
			{#each people as p, i (p.user)}
				<li style:--i={i}>
					<a href="/{p.user}">
						{#if p.description}<span class="role">{p.description}</span>{/if}
						<span class="name">{p.name}</span>
					</a>
				</li>
			{/each}
		</ul>
	</main>
</div>

<style>
	@font-face {
		font-display: swap;
		font-family: 'Press Gothic';
		font-weight: 600;
		src: url('/fonts/pressgothic.otf');
	}

	.world {
		position: relative;
		z-index: 0;
		min-height: 100vh;
		background: radial-gradient(ellipse at 50% 30%, #1c1c18, #070706 75%);
		color: #fff;
		font-family:
			'Press Gothic', sans-serif; /* defined in /nicolhetti; falls back to sans-serif here */
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}
	.grain {
		position: fixed;
		inset: -50px;
		pointer-events: none;
		opacity: 0.09;
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
		animation: grain 0.6s steps(6) infinite;
	}
	@keyframes grain {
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
	}
	main {
		position: relative;
		box-sizing: border-box;
		min-height: 100vh;
		padding: 12vh 24px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8vh;
		text-align: center;
	}
	.kicker {
		margin: 0;
		font-size: 0.8rem;
		letter-spacing: 0.4em;
		color: rgba(251, 247, 176, 0.7);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 6vh;
	}
	li {
		animation: in 1s calc(var(--i) * 0.35s + 0.2s) ease-out backwards;
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
	}
	a {
		display: block;
		color: rgba(255, 255, 255, 0.6);
		text-decoration: none;
		transition:
			color 0.2s,
			text-shadow 0.2s;
	}
	a:hover,
	a:focus-visible {
		color: #fff;
		text-shadow: 0 0 24px rgba(251, 247, 176, 0.5);
		outline: none;
	}
	.role {
		display: block;
		margin-bottom: 6px;
		font-size: 0.75rem;
		letter-spacing: 0.25em;
		color: rgba(251, 247, 176, 0.55);
	}
	.name {
		font-size: clamp(2rem, 7vw, 3.4rem);
		line-height: 1;
	}
	@media (prefers-reduced-motion: reduce) {
		.grain,
		li {
			animation: none;
		}
	}
</style>
