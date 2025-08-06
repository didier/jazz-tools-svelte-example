import { co, z } from 'jazz-tools'

export const MyProfile = co.profile({
	name: z.string(),
	counter: z.number().default(0)
})

export const root = co.map({})

export const UserAccount = co.account({
	root,
	profile: MyProfile
})
