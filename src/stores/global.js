import { defineStore } from "pinia";

export const useGlobalStore = defineStore({
	id: "global",
	state: () => ({
		isOnLine: true,
		isGlobalLoading: false
	}),

	actions: {
		setIsOnLine(isOnLine) {
			this.isOnLine = isOnLine;
		},
		getIsOnLine() {
			return this.isOnLine;
		},
		visibleLoading() {
			this.isGlobalLoading = true;
		},
		inVisibleLoading() {
			this.isGlobalLoading = false;
		},
		getLoading() {
			return this.isGlobalLoading;
		},
	},
});
