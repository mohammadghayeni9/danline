import { defineStore } from "pinia";

export const useProfileStore = defineStore({
	id: "profile",
	state: () => ({
		activeProfileTab: null,
	}),

	actions: {
		setActiveProfileTab(tabName) {
			this.activeProfileTab = tabName;
		},
		getActiveProfileTab() {
			return this.activeProfileTab;
		},
	},
});
