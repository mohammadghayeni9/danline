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
		sellBookData: null,
		statusItems: null,
		subjectItems: null,
		waitingBooks: null,
		collectingBooks: null,
		pictureData: null,
		pictureError: null,
		salesBooks: null,
		bookStatus: null,
		removeBookStatus: null,
		removeBookStatusError: null,
		uploadedPictureIds: [],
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
		async finalizeOrder(order) {
			try {
				this.paymentLink = null;
				const response = await axios.post("/book/buy/", {
					booklist: order.bookIds,
					back_url: "/#/payment",
					postal_code: order.postalCode,
					address: order.address,
					type: order.type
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
			try {
				const response = await axios.post("/book/sales-books/", {
					kind: bookData.kind,
					name: bookData.title,
					price: bookData.price,
					writer: bookData.author,
					description: bookData.description,
					category: bookData.subject,
					quality: bookData.status,
					course: bookData.relatedCourse,
					pictures: bookData.pictures
				});
				this.sellBookData = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getStatusItems() {
			try {
				const response = await axios.post("/book/quality-view/");
				this.statusItems = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getSubjectItems() {
			try {
				const response = await axios.post("/book/category-view/");
				this.subjectItems = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getWaitingBooks() {
			try {
				const response = await axios.post("/book/book-list-waiting/");
				this.waitingBooks = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getCollectingBooks() {
			try {
				const response = await axios.post("/book/book-list-collect/");
				this.collectingBooks = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async uploadBookPicture(picture) {
			try {
				this.pictureData = null;
				const response = await axios.post(
					"/book/add-book-picture/",
					picture,
					{
						headers: {
							"Content-Type": "multipart/form-data",
						},
					}
				);
				this.pictureData = response;
			} catch (error) {
				this.pictureError = error.response;
			}
		},
		async getSalesBooks() {
			try {
				const response = await axios.post("/book/sales-books-list/");
				this.salesBooks = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async receiveBook(bookId) {
			try {
				const response = await axios.post("/book/book-be-received/", {
					pk: bookId,
					status: "C"
				});
				this.bookStatus = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async collectBook(bookId) {
			try {
				const response = await axios.post("/book/book-be-collected/", {
					pk: bookId,
					status: "A"
				});
				this.bookStatus = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async rejectBook(bookId, actionType) {
			try {
				this.bookStatus = null;
				const response = await axios.post(actionType == "collecting" ? "/book/book-be-collected/" : "/book/book-be-received/", {
					pk: bookId,
					status: "E"
				});
				this.bookStatus = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async removeMyBook(bookId) {
			try {
				this.removeBookStatus = null;
				const response = await axios.post("/book/book-delete-view/", {
					pk: bookId,
				});
				this.removeBookStatus = response;
			} catch (error) {
				this.removeBookStatusError = error.response;
			}
		},
		addPictureId(id, index) {
			this.uploadedPictureIds[index] = id;
		}
	},
});
