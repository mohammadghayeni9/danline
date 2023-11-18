<script setup>
import { useRouter } from "vue-router";
import { computed } from "vue";

const router = useRouter();
const setQuery = (link) => {
	router.push({
		query: {
			setting: link,
		},
	});
};

const goToPage = (link) => {
	router.push(link);
};

const isBookRecipient = computed(
	() => localStorage.getItem("group") == "BookRecipient"
);
const isBookCollector = computed(
	() => localStorage.getItem("group") == "BookCollector"
);
</script>

<template>
	<div class="menu-card">
		<button class="menu-card__link" @click="setQuery('account-menu')">
			حساب کاربری
		</button>
		<!-- <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setQuery('app-setting')">
            تنظیمات نرم‌افزار
        </button> -->
		<!-- <div class="menu-card__line"></div>
        <button class="menu-card__link" @click="setQuery('help')">
            راهنما
        </button> -->
		<div class="menu-card__line"></div>
		<button class="menu-card__link" @click="setQuery('contact-us')">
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
