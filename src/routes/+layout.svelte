<script>
	import { onMount } from 'svelte';
	import { loadAnalytics } from '#lib/analytics.js';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();

	onMount(loadAnalytics);
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" />
</svelte:head>

{@render children()}

<style>
	:global(body) {
		margin: 0;
	}
</style>
