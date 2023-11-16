import { defineStore } from "pinia";
import axios from "../axios";

export const useBookStore = defineStore({
	id: "book",
	state: () => ({
		searchBooksResult: null,
		bookDetail: null,
		writerDetail: null,
		subjectDetail: null,
		basketIsVisible: false,
		paymentLink: null,
		basket: [],
		sellBookData: null
	}),

	actions: {
		async searchBooks(searchText) {
			try {
				const response = await axios.get(
					`/book/book-search-view/?search=${searchText}`
				);
				this.searchBooksResult = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getBookDetail(pk) {
			try {
				const response = await axios.post("/book/book-detail-view/", {
					pk,
				});
				this.bookDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getWriterDetail(pk) {
			try {
				const response = await axios.post("/book/writer-detail-view/", {
					pk,
				});
				this.writerDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getSubjectDetail(pk) {
			try {
				const response = await axios.post(
					"/book/category-detail-view/",
					{
						pk,
					}
				);
				this.subjectDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async finalizeOrder(bookIds, postalCode, address) {
			try {
				const response = await axios.post("/book/buy/", {
					booklist: bookIds,
					back_url: "/#/payment",
					postal_code: postalCode,
					address: address,
				});
				this.paymentLink = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		addBookToBasket(book) {
			this.basket.push(book);
			localStorage.setItem("basket", JSON.stringify(this.basket));
		},
		removeBookFromBasket(book) {
			this.basket = JSON.parse(localStorage.getItem("basket"));
			this.basket = this.basket.filter((b) => b.id != book.id);
			localStorage.setItem("basket", JSON.stringify(this.basket));
		},
		removeAllBooks() {
			this.basket = [];
			localStorage.setItem("basket", JSON.stringify(this.basket));
		},
		async saveBookForSale(bookData) {
			console.log(bookData)
			try {
				const response = await axios.post("/book/sales-books/", {
					kind: bookData.kind,
					name: bookData.title,
					price: bookData.price,
					description: bookData.description,
					category: bookData.subject
				});
				this.sellBookData = response;
			} catch (error) {
				console.log(error.response);
			}
		},
	},
});
