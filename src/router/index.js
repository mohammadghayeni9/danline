import { createRouter, createWebHashHistory } from "vue-router";
import homeView from "@/views/home.view.vue";
import booksView from "@/views/books.view.vue";
import accountView from "@/views/account.view.vue";
import teacherEvaluationView from "@/views/teacherEvaluation.view.vue";
import teacherEvaluationCommentsView from "@/views/teacherEvaluationComments.view.vue";
import teacherSearchView from "@/views/teacherSearch.view.vue";
import bookSearchView from "@/views/bookSearch.view.vue";
import newsNotificationsView from "@/views/newsAndNotifications.view.vue";
import newsView from "@/views/news.view.vue";
import notificationsView from "@/views/notifications.view.vue";
import newsAndNotificationsDetailView from "@/views/newsAndNotificationsDetail.view.vue";
import questionnairesView from "@/views/questionnaires.view.vue";
import questionnaireDetailView from "@/views/questionnaireDetail.view.vue";
import questionnaireQuestionsView from "@/views/questionnaireQuestions.view.vue";
import profileView from "@/views/profile.view.vue";
import paymentView from "@/views/payment.view.vue";
import basketView from "@/views/basket.view.vue";
import ordersHistoryView from "@/views/ordersHistory.view.vue";
import orderDetailView from "@/views/orderDetail.view.vue";
import sellBookFormView from "@/views/sellBookForm.view.vue";
import bookRecipientView from "@/views/bookRecipient.view.vue";
import bookCollectorView from "@/views/bookCollector.view.vue";
import sellBookListView from "@/views/sellBookList.view.vue";
import { useGlobalStore } from "@/stores/global.js";

const router = createRouter({
	history: createWebHashHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: "/",
			name: "home",
			component: homeView,
		},
		{
			path: "/account",
			name: "account",
			component: accountView,
		},
		{
			path: "/teacher-evaluation/:id",
			name: "teacher-evaluation",
			component: teacherEvaluationView,
		},
		{
			path: "/teacher-evaluation/:id/comments",
			name: "teacher-evaluation-comments",
			component: teacherEvaluationCommentsView,
		},
		{
			path: "/teacher-search",
			name: "teacher-search",
			component: teacherSearchView,
		},
		{
			path: "/book/:id",
			name: "book",
			component: booksView,
		},
		{
			path: "/book-search",
			name: "book-search",
			component: bookSearchView,
		},
		{
			path: "/news-notifications",
			name: "news-notifications",
			component: newsNotificationsView,
		},
		{
			path: "/news",
			name: "news",
			component: newsView,
		},
		{
			path: "/notifications",
			name: "notifications",
			component: notificationsView,
		},
		{
			path: "/news/:id",
			name: "newsDetail",
			component: newsAndNotificationsDetailView,
		},
		{
			path: "/notifications/:id",
			name: "notificationDetail",
			component: newsAndNotificationsDetailView,
		},
		{
			path: "/questionnaires",
			name: "questionnaires",
			component: questionnairesView,
		},
		{
			path: "/questionnaires/:id",
			name: "questionnaire-detail",
			component: questionnaireDetailView,
		},
		{
			path: "/questionnaires/questions/:id",
			name: "questionnaire-questions",
			component: questionnaireQuestionsView,
		},
		{
			path: "/profile",
			name: "profile",
			component: profileView,
		},
		{
			path: "/payment",
			name: "payment",
			component: paymentView,
		},
		{
			path: "/basket",
			name: "basket",
			component: basketView,
		},
		{
			path: "/orders-history",
			name: "orders-history",
			component: ordersHistoryView,
		},
		{
			path: "/order-detail/:id",
			name: "order-detail",
			component: orderDetailView,
		},
		{
			path: "/sell-book-form",
			name: "sell-book-form",
			component: sellBookFormView,
		},
		{
			path: "/book-recipient",
			name: "book-recipient",
			component: bookRecipientView,
		},
		{
			path: "/book-collector",
			name: "book-collector",
			component: bookCollectorView,
		},
		{
			path: "/sell-basket",
			name: "sell-basket",
			component: sellBookListView,
		},
	],
});

router.beforeEach((to, from, next) => {
	useGlobalStore().setIsOnLine(navigator.onLine);
	if (to.name !== "account") {
		if (localStorage.getItem("token")) next();
		else {
			next({ name: "account" });
			localStorage.clear();
		}
	} else {
		if (localStorage.getItem("token")) {
			if (to.query.form === "register" || to.query.form === "invite-code") {
				next();
			} else {
				next({ name: "home" });
			}
		} else {
			next();
			localStorage.clear();
		}
	}
});

export default router;
