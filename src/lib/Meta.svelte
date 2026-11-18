<script>
	/** @type {{ profile: { name: string, description?: string | null, avatar: string } }} */
	let { profile } = $props();
	const title = $derived(`${profile.name} - Links`);
	const description = $derived(profile.description ?? '');
</script>

<svelte:head>
	<title>{title}</title>
	<meta
		name="description"
		content="Enlaces de {profile.name}{description && ` - ${description}`}"
	/>
	<meta name="author" content={profile.name} />
	<meta property="og:title" content={title} />
	{#if description}<meta property="og:description" content={description} />{/if}
	<meta property="og:image" content={profile.avatar} />
	<meta property="og:type" content="profile" />
</svelte:head>
