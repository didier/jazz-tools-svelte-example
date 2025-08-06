import { Account, Profile, coField } from 'jazz-tools'

export class MyProfile extends Profile {
	name = coField.string
	counter = coField.number
}

export class UserAccount extends Account {
	profile = coField.ref(MyProfile)
}
