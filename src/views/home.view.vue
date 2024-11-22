<script setup>
import logoHome from "@/assets/images/logo-home.png";
import sliderImage1 from "@/assets/images/slider/1.jpg";
import sliderImage2 from "@/assets/images/slider/2.jpg";
import sliderImage3 from "@/assets/images/slider/3.jpg";
import sliderImage4 from "@/assets/images/slider/4.jpg";
import teacherImage from "@/assets/images/dashboard/teacher.png";
import newsImage from "@/assets/images/dashboard/news.png";
import answerImage from "@/assets/images/dashboard/answer.png";
import bookImage from "@/assets/images/dashboard/book.png";
import questionnaireImage from "@/assets/images/dashboard/questionnaire.png";
import placeholderImage from "@/assets/images/placeholder.png";
import apiConstants from "@/constants/api";
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { version } from "../../package.json";
import { useAuthStore } from "@/stores/auth.js";

const toast = useToast();
const authStore = useAuthStore();
const router = useRouter();
const sliderImages = ref([
	{
		image: sliderImage1,
		link: "teacher-search",
	},
	{
		image: sliderImage2,
		link: "book-search",
	},
	{
		image: sliderImage3,
		link: "news-notifications",
	},
	{
		image: sliderImage4,
		link: "questionnaires",
	},
]);
const usernameComputed = computed(() => localStorage.getItem("username"));

const isUpdateRequired = ref(false);

const showToastForDisableItems = () => {
	toast.info("این بخش غیرفعال می‌باشد و به زودی فعال خواهد شد");
};

const checkForUpdate = async () => {
	await authStore.getVersion();
	if (JSON.parse(localStorage.getItem("isUpdateRequired")) == null) {
		const clientVersionArray = version.split(".");
		const serverVersionArray =
			authStore.versionData?.data?.data?.version?.split(".");
		if (Number(clientVersionArray[0]) < Number(serverVersionArray[0])) {
			isUpdateRequired.value = true;
		} else if (
			Number(clientVersionArray[0]) == Number(serverVersionArray[0]) &&
			Number(clientVersionArray[1]) < Number(serverVersionArray[1])
		) {
			isUpdateRequired.value = true;
		} else if (
			Number(clientVersionArray[0]) == Number(serverVersionArray[0]) &&
			Number(clientVersionArray[1]) == Number(serverVersionArray[1]) &&
			Number(clientVersionArray[2]) < Number(serverVersionArray[2])
		) {
			isUpdateRequired.value = true;
		} else {
			isUpdateRequired.value = false;
		}
	} else {
		setTimeout(() => localStorage.removeItem("isUpdateRequired"), 60000);
	}
};

const getUserProfile = () => authStore.getUserProfile();
const imageFile = computed(
	() =>
		apiConstants.baseURL +
		authStore.userProfileData?.data?.data?.information_of_user?.picture
);
const profileImageComputed = computed(() =>
	imageFile.value?.length ? imageFile.value : placeholderImage
);

const reload = () => {
	localStorage.setItem("isUpdateRequired", JSON.stringify(false));
	location.reload();
};

const goToPofile = () => {
	router.push('/profile')
}

onMounted(() => {
	getUserProfile();
	setTimeout(() => checkForUpdate(), 2000);
});
</script>

<template>
	<div class="home">
		<div class="home-header">
			<div class="home-header__username" @click="goToPofile">
				<div class="home-header__username__image">
					<img :src="profileImageComputed" />
				</div>
				<span>{{ usernameComputed }}</span>
			</div>
			<div class="home-header__icon">
				<img :src="logoHome" />
			</div>
		</div>
		<div class="home-slider">
			<v-carousel cycle height="200" :show-arrows="false" touch>
				<router-link
					v-for="sliderImage in sliderImages"
					:to="sliderImage.link"
				>
					<v-carousel-item
						:key="sliderImage.link"
						:src="sliderImage.image"
						contain
					>
					</v-carousel-item>
				</router-link>
			</v-carousel>
		</div>
		<div class="home-tiles">
			<div class="home-tiles__wrapper">
				<router-link
					to="/teacher-search"
					class="home-tiles__wrapper__tile item1"
				>
					<img :src="teacherImage" />
					<span> ارزشیابی اساتید </span>
				</router-link>
				<router-link
					to="/questionnaires"
					class="home-tiles__wrapper__tile item2"
				>
					<span>پرسشنامه</span>
					<img :src="questionnaireImage" />
				</router-link>
				<router-link
					to="/news-notifications"
					class="home-tiles__wrapper__tile item3"
				>
					<div class="item3-text">
						<span>اخبار</span>
						<span>اطلاعیه</span>
					</div>
					<img :src="newsImage" />
				</router-link>
				<router-link
					to="/book-search"
					class="home-tiles__wrapper__tile item4"
				>
					<span>کتاب و جزوه</span>
					<img :src="bookImage" />
				</router-link>
				<router-link
					to="/"
					@click="showToastForDisableItems"
					class="home-tiles__wrapper__tile item5"
				>
					<img :src="answerImage" />
					<div class="item5-text">
						<span>پرسش</span>
						<span>پاسخ</span>
					</div>
				</router-link>
			</div>
		</div>
		<div class="home__update-wrapper" v-if="isUpdateRequired">
			<div class="home__update-wrapper--text">
				نسخه بروزرسانی شده نرم افزار در دسترس می‌باشد
			</div>
			<div class="home__update-wrapper__version">
				<span class="home__update-wrapper__version--old"
					>نسخه شما: {{ version }}</span
				>
				<span class="home__update-wrapper__version--new"
					>نسخه جدید:
					{{ authStore.versionData?.data?.data?.version }}</span
				>
			</div>
			<div class="home__update-wrapper--btn" @click="reload">
				دریافت نسخه جدید
			</div>
		</div>
	</div>
</template>

<style lang="scss">
.home {
	position: relative;
	&-slider {
		.v-carousel__controls {
			background-color: transparent;
			bottom: -10px;
		}

		.v-carousel-item {
			.v-img__img {
				object-position: top;
				border-radius: var(--border-radius-primary);
			}
		}
	}
}
</style>

<style lang="scss" scoped>
.home {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;

	&-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: -20px;
		margin-bottom: 12px;

		&__username {
			display: flex;
			align-items: center;
			gap: 5px;
			font-weight: bold;
			margin-top: -5px;
			cursor: pointer;

			&__image {
				border-radius: 50%;
				border: 2px solid var(--color-primary-main);
				overflow: hidden;
				min-width: 39px;
				min-height: 39px;
				max-width: 39px;
				max-height: 39px;

				img {
					min-width: 35px;
					min-height: 35px;
					max-width: 35px;
					max-height: 35px;
					object-fit: cover;
				}
			}
		}

		&__icon {
			img {
				width: 130px;
				max-width: 50vw;
			}
		}
	}

	&-slider {
		margin-bottom: 20px;
		overflow: hidden;
		border-radius: var(--border-radius-secondary);
	}

	&-tiles {
		display: flex;
		flex-direction: column;
		align-items: center;

		&__title {
			padding: 2rem 0;
		}

		&__wrapper {
			display: grid;
			grid-template-areas:
				"teacher teacher teacher teacher teacher questionnaire questionnaire"
				"answer answer news news news questionnaire questionnaire"
				"answer answer book book book book book";
			gap: 8px;

			&__tile {
				background-color: var(--color-background-lighter);
				border-radius: var(--border-radius-secondary);
				color: var(--color-text-primary);
				padding: 12px;
				text-align: center;
				box-shadow: var(--box-shadow-primary);
				cursor: pointer;
				font-weight: bold;
				user-select: none;

				&.item1 {
					grid-area: teacher;
					height: 105px;
					min-width: 230px;
					background-color: var(--color-background-green-light);
					color: var(--color-primary-main);
					display: flex;
					align-items: center;

					img {
						max-width: 120px;
						margin-right: -25px;
						transform: scale(1.05);
					}

					span {
						font-size: 1.65rem;
						margin-right: -10px;
						white-space: nowrap;
						font-family: ordibehesht;
					}
				}

				&.item2 {
					grid-area: questionnaire;
					background-color: var(--color-background-red);
					min-width: 117px;
					min-height: 213px;
					display: flex;
					align-items: center;
					justify-content: space-between;
					font-size: 1rem;
					// pointer-events: none;

					img {
						max-width: 46px;
						transform: translateX(45%) scale(2.3);
					}

					span {
						font-size: 1.4rem;
						font-family: ordibehesht;
					}
				}

				&.item3 {
					grid-area: news;
					height: 100px;
					min-width: 134px;
					background-color: var(--color-background-secondary);
					display: flex;
					align-items: center;

					.item3-text {
						display: flex;
						flex-direction: column;
						color: var(--color-primary-main);

						span {
							font-size: 1.4rem;
							font-family: ordibehesht;
						}
					}

					img {
						max-width: 78px;
						margin-left: -15px;
						margin-top: -8px;
						transform: scale(1.1);
					}
				}

				&.item4 {
					grid-area: book;
					height: 85px;
					min-width: 259px;
					background-image: linear-gradient(
						90deg,
						var(--color-primary-main),
						var(--color-text-primary)
					);
					color: var(--color-text-white);
					display: flex;
					align-items: center;
					// pointer-events: none;

					img {
						max-width: 150px;
						transform: translate(5px, -10px) scale(1.5);
					}

					span {
						white-space: nowrap;
						font-size: 1.6rem;
						transform: translateX(-30px);
						font-family: ordibehesht;
					}
				}

				&.item5 {
					grid-area: answer;
					background-color: var(--color-background-light);
					height: 193px;
					min-width: 89px;
					opacity: 0.5;
					display: flex;
					flex-direction: column;
					justify-content: space-evenly;
					align-items: center;
					filter: grayscale(100%);
					// pointer-events: none;

					img {
						margin-top: -12px;
						max-width: 65px;
						transform: scale(1.25);
					}

					.item5-text {
						margin-top: -12px;
						font-size: 1.6rem;
						display: flex;
						flex-direction: column;

						span {
							font-family: ordibehesht;
						}
					}
				}
			}
		}
	}

	&__update-wrapper {
		position: absolute;
		left: 0;
		right: 0;
		top: 16rem;
		margin: auto;
		background-color: var(--color-background-primary);
		border-radius: var(--border-radius-primary);
		padding: 24px 12px;
		box-shadow: var(--box-shadow-primary);
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 24px;
		z-index: 100;
		width: 90%;

		&__version {
			display: flex;
			justify-content: space-around;
			align-items: center;
			font-size: 0.85rem;

			&--old {
				color: var(--color-background-red);
			}

			&--new {
				color: var(--color-background-green);
			}
		}

		&--text {
			text-align: center;
			font-size: 0.9rem;
			font-weight: 600;
		}

		&--btn {
			font-size: 0.9rem;
			padding: 6px 16px;
			background-color: var(--color-background-yellow);
			border-radius: var(--border-radius-secondary);
			color: var(--color-primary-main);
			width: fit-content;
			text-align: center;
			margin: auto;
			cursor: pointer;
		}
	}
}
</style>
