<script setup>
import { useProfileStore } from "@/stores/profile.js";
import { useRouter } from "vue-router";
import { computed } from "vue";

const router = useRouter();

const profileStore = useProfileStore();

const setActiveProfileTab = (tabName) =>
	profileStore.setActiveProfileTab(tabName);

const goToPage = (link) => {
	router.push(link);
};

const isBookRecipient = computed(
	() => localStorage.getItem("group") == "BookRecipient"
);
const isBookCollector = computed(
	() => localStorage.getItem("group") == "BookCollector"
);

const usernameComputed = computed(() => localStorage.getItem("username"))
</script>

<template>
	<div class="menu-card">
		<button class="menu-card__link" @click="setActiveProfileTab('account-menu')">
			حساب کاربری
		</button>
		<!-- <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setActiveProfileTab('app-setting')">
            تنظیمات نرم‌افزار
        </button> -->
		<!-- <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setActiveProfileTab('help')">
            راهنما
        </button> -->
		<div class="menu-card__line"></div>
		<button class="menu-card__link" @click="setActiveProfileTab('contact-us')">
			ارتباط با ما
		</button>
		<div class="menu-card__line" v-if="isBookRecipient"></div>
		<button
			class="menu-card__link"
			v-if="isBookRecipient"
			@click="goToPage('/book-recipient')"
		>
			تحویل کتاب
		</button>
		<div class="menu-card__line" v-if="isBookCollector"></div>
		<button
			class="menu-card__link"
			v-if="isBookCollector"
			@click="goToPage('/book-collector')"
		>
			جمع‌آوری کتاب
		</button>
		<!-- <div class="menu-card__line" v-if="usernameComputed == 'mohammad9' || usernameComputed == 'mahdi123' || usernameComputed == 'admin'"></div>
		<button
			class="menu-card__link"
			v-if="usernameComputed == 'mohammad9' || usernameComputed == 'mahdi123' || usernameComputed == 'admin' "
			@click="goToPage('/questionnaires')"
		>
			پرسشنامه
		</button> -->
	</div>
</template>

<style scoped lang="scss">
.menu-card {
	// display: flex;
	// flex-direction: column;
	// align-items: start;

	&__link {
		width: 100%;
		text-align: start;
		padding: 5px 10px;
		font-size: 0.9rem;
	}

	&__line {
		width: 100%;
		border-top: 1px solid var(--color-border-primary);
		margin: 5px auto;
	}
}
</style>
