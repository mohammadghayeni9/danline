import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles';
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const vuetify = createVuetify({
	components,
	directives,
});

import App from './App.vue'
import router from './router'

import './assets/css/main.css'

const app = createApp(App)
const pinia = createPinia()
const toastOptions = {
	position: 'top-center',
	closeOnClick: true,
	pauseOnFocusLoss: true,
	pauseOnHover: true,
	draggable: true,
	draggablePercent: 0.6,
	showCloseButtonOnHover: false,
	hideProgressBar: true,
	closeButton: "button",
	icon: true,
	rtl: true,
	transition: "Vue-Toastification__bounce",
	maxToasts: 20,
	newestOnTop: true,
	timeout: 4000,
	filterBeforeCreate: (toast, toasts) => {
		if (toasts.filter(
		  t => t.type === toast.type
		).length !== 0) {
		  return false;
		}
		return toast;
	}
};

app.use(pinia)
app.use(router)
app.use(vuetify)
app.use(Toast, toastOptions);

app.mount('#app')
