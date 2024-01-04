<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import mainLogoSVG from "@/components/svgs/main-logo.svg";
import BaseSearch from "@/components/Base/BaseSearch.vue";
import TeacherCard from "@/components/teacher/TeacherCard.vue";
import BaseButton from "@/components/Base/BaseButton.vue";
import loadingDots from "@/components/loadingDots.vue";
import SimilarTeacherCard from "@/components/teacher/SimilarTeacherCard.vue";
import { useRouter } from "vue-router";
import { useTeacherStore } from "@/stores/teacher";
import { computed, onMounted, ref } from "vue";

const router = useRouter();
const teacherStore = useTeacherStore();

const searchInputValue = ref(null);
const activeSearch = ref(false);
const loading = ref(false);
const searchTeachersResult = computed(
	() => teacherStore.searchTeachersResult?.data
);
const bestTeachersComputed = computed(
	() => teacherStore.bestTeachers?.data?.data?.best_masters
);

const goToDetailPageWithId = (id) =>
	router.push({ name: "teacher-evaluation", params: { id } });

const searchTeachers = async () => {
	if (searchInputValue.value) {
		try {
			loading.value = true;
			activeSearch.value = true;
			teacherStore.searchTeachers(searchInputValue.value).then(() => {
				loading.value = false;
			});
		} catch (error) {
			console.log(error.response);
			loading.value = false;
		}
	}
};

onMounted(() => {
	teacherStore.getBestTeachers();
});
</script>

<template>
	<div class="teacher-search">
		<Background />
		<HeaderPage back-url="/" />
		<div class="teacher-search__header" :class="{ active: activeSearch }">
			<mainLogoSVG class="teacher-search__header-logo" />
			<BaseSearch
				@keyup.enter="searchTeachers"
				class="teacher-search__header-search"
				:placeholder="'نام استاد، دانشگاه ...'"
				v-model="searchInputValue"
				:buttonSearchIsVisible="activeSearch"
				:searchHandler="searchTeachers"
			/>
			<BaseButton
				color="var(--color-text-white)"
				background-color="var(--color-background-main)"
				radius="15px"
				class="teacher-search__header-btn"
				title="جستجو"
				height="40px"
				v-if="!activeSearch"
				@click="searchTeachers"
			/>
			<loadingDots
				v-else-if="loading"
				class="teacher-search__header-loading"
			/>
		</div>
		<div class="teacher-search__content" v-if="activeSearch && !loading">
			<TeacherCard
				v-for="teacher in searchTeachersResult"
				:teacherCardData="teacher"
				@click="goToDetailPageWithId(teacher.id)"
			/>
		</div>
		<div
			class="text-center"
			v-if="!loading && activeSearch && !searchTeachersResult?.length > 0"
		>
			استاد مورد نظر یافت نشد
		</div>
		<div class="teacher-search__content" v-if="!loading && !activeSearch">
			<div class="teacher-search__content--title">برترین اساتید</div>
			<div
				class="teacher-search__content__similar-teachers"
				v-if="bestTeachersComputed"
			>
				<SimilarTeacherCard
					v-for="teacher in bestTeachersComputed"
					:teacherCardData="teacher"
					@click="goToDetailPageWithId(teacher.id)"
				/>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.teacher-search {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;
	text-align: center;

	&__header {
		margin-top: 6.5rem;
		transition: all 0.4s ease;

		&-logo {
			transition: all 0.2s ease;
			opacity: 1;
		}

		&.active {
			margin-top: -5rem;

			.teacher-search__header-logo {
				opacity: 0;
			}

			.teacher-search__header-search {
				margin-top: -4.5rem;
			}
		}

		&-search {
			border: 1px solid var(--color-primary-main);
			padding: 5px;
		}

		&-btn {
			width: 120px;
			margin: auto;
			margin-top: 20px;
		}

		&-loading {
			margin: auto;
			margin-top: 32px;
		}
	}

	&__content {
		display: flex;
		flex-direction: column;
		row-gap: 1.15rem;
		padding: 2rem 0;

		&__similar-teachers {
			margin-top: 10px;
			padding: 30px 4px;
			overflow-x: auto;
			display: flex;
			gap: 25px;
			margin-bottom: 1rem;
		}

		&--title {
			color: var(--color-primary-text);
			font-size: 1.1rem;
			margin-left: auto;
			font-weight: bold;
			margin-top: -1rem;
		}
	}
}
</style>
