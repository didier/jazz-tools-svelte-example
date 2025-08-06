<script lang="ts">
	import { CoState, AccountCoState } from 'jazz-tools/svelte'
	import { MyProfile, UserAccount } from '$lib/schema'

	const me = new AccountCoState(UserAccount)
	const profile = new CoState(MyProfile, me.current?._refs.profile?.id)

	if (profile.current?.counter === undefined) {
		profile.current.counter = 0
	}

	function increment() {
		if (!profile.current) return
		profile.current.counter = profile.current.counter + 1
	}
</script>

<button onclick={increment}>
	Count: {profile.current?.counter}
</button>
