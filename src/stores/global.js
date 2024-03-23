import { defineStore } from "pinia";

export const useGlobalStore = defineStore({
	id: "global",
	state: () => ({
		isOnLine: true,
	}),

	actions: {
		setIsOnLine(isOnLine) {
			this.isOnLine = isOnLine;
		},
		getIsOnLine() {
			return this.isOnLine;
		},
	},
});
