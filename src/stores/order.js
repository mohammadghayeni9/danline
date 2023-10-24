import { defineStore } from "pinia";
import axios from "../axios";

export const useOrderStore = defineStore({
	id: "order",
	state: () => ({
		orders: null,
		orderDetail: null,
	}),

	actions: {
		async getOrders() {
			try {
				const response = await axios.post("/book/get-status/");
				this.orders = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getBookDetail(pk) {
			// try {
			// 	const response = await axios.post("", {
			// 		pk,
			// 	});
			// 	this.orderDetail = response;
			// } catch (error) {
			// 	console.log(error.response);
			// }
		},
	},
});
