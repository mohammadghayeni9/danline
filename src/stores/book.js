import { defineStore } from 'pinia'
import axios from '../axios'

export const useBookStore = defineStore({
	id: 'book',
	state: () => ({
		searchBooksResult: null,
		bookDetail: null,
		writerDetail: null,
		subjectDetail: null,
		basketIsVisible: false,
		paymentLink: null,
	}),

	actions: {
		async searchBooks(searchText) {
			try {
				const response = await axios.get(`/book/book-search-view/?search=${searchText}`)
				this.searchBooksResult = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getBookDetail(pk) {
			try {
				const response = await axios.post('/book/book-detail-view/', {
					pk
				})
				this.bookDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getWriterDetail(pk) {
			try {
				const response = await axios.post('/book/writer-detail-view/', {
					pk
				})
				this.writerDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async getSubjectDetail(pk) {
			try {
				const response = await axios.post('/book/category-detail-view/', {
					pk
				})
				this.subjectDetail = response;
			} catch (error) {
				console.log(error.response);
			}
		},
		async buyBook(pk) {
			try {
				const response = await axios.post('/book/buy/', {
					book: pk,
					back_url: 'https://danline.ir'
				})
				this.paymentLink = response;
			} catch (error) {
				console.log(error.response);
			}
		}
	}
})
