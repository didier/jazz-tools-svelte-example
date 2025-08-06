<script lang="ts">
	import '../app.css'
	import favicon from '$lib/assets/favicon.svg'

	// Jazz
	import { JazzSvelteProvider as Jazz } from 'jazz-tools/svelte'
	import { UserAccount } from '$lib/schema'
	import { PUBLIC_JAZZ_API_KEY } from '$env/static/public'

	// Example configuration for authentication and peer connection
	let sync = { peer: `wss://cloud.jazz.tools/?key=${PUBLIC_JAZZ_API_KEY}` }

	let { children } = $props()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Jazz {sync} AccountSchema={UserAccount}>
	{@render children?.()}
</Jazz>
