<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import placeholderImage from "@/assets/images/placeholder.png";
import cameraImage from "@/assets/images/camera.png";
import logoutIcon from "@/assets/images/logout.png";
import MenuCardSetting from "@/components/settingCards/MenuCardSetting.vue";
import AccountMenu from "@/components/settingCards/account/AccountMenu.vue";
import ProfileForm from "@/components/settingCards/account/ProfileForm.vue";
import FinancialForm from "@/components/settingCards/account/FinancialForm.vue";
import ChangePassword from "@/components/settingCards/account/ChangePassword.vue";
import ContactusCard from "@/components/settingCards/ContactusCard.vue";
import backSVG from "@/components/svgs/back.svg";
import apiConstants from "@/constants/api";
import AppSettingCard from "@/components/settingCards/AppSettingCard.vue";
import loadingCircle from "@/components/loadingCircle.vue";

import { useAuthStore } from "@/stores/auth.js";
import { computed, ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useToast } from "vue-toastification";
import { version } from "../../package.json";
import { useProfileStore } from "@/stores/profile.js";

const username = ref(localStorage.getItem("username"));

const authStore = useAuthStore();
const toast = useToast();
const route = useRoute();
const profileStore = useProfileStore();

const getActiveProfileTab = () => profileStore.getActiveProfileTab();

const setActiveProfileTab = (tabName) =>
	profileStore.setActiveProfileTab(tabName);

const activeComponent = computed(() => {
	switch (getActiveProfileTab()) {
		case "menu":
			return MenuCardSetting;

		case "account-menu":
			return AccountMenu;

		case "account-profile":
			return ProfileForm;

		case "account-financial":
			return FinancialForm;

		case "account-change-password":
			return ChangePassword;

		// case 'app-setting':
		//     return AppSettingCard;

		case "contact-us":
			return ContactusCard;

		// case 'help':
		//     return ContactusCard;

		default:
			setActiveProfileTab("menu");
			return MenuCardSetting;
	}
});

const imageFile = computed(
	() =>
		apiConstants.baseURL +
		authStore.userProfileData?.data?.data?.information_of_user?.picture
);
const profileImageComputed = computed(() =>
	imageFile.value?.length ? imageFile.value : placeholderImage
);
const userProfile = computed(
	() => authStore.userProfileData?.data?.data?.information_of_user
);

const imageLoadingRef = ref(false);

const uploadImage = (e) => {
	const file = e.target?.files?.[0];
	if (file) {
		if (file.size <= 1024000) {
			imageLoadingRef.value = true;
			const formData = new FormData();
			formData.append("picture", file);
			authStore
				.uploadProfilePicture(formData)
				.then(async () => {
					if (authStore.uploadProfilePictureData?.status == 200) {
						await authStore.getUserProfile();
						toast.success("عکس با موفقیت بارگذاری شد");
					} else {
						toast.error(
							"مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید"
						);
					}
					setTimeout(() => (imageLoadingRef.value = false), 1000);
				})
				.catch(() => {
					imageLoadingRef.value = false;
					toast.error(
						"مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید"
					);
				});
		} else {
			toast.error("لطفا عکس با کیفیت کمتر از یک مگابایت بارگذاری کنید");
		}
	}
};

const logout = () => {
	localStorage.clear();
	location.reload();
};

const goToPreviousTab = () => {
	if (
		getActiveProfileTab() == "account-change-password" ||
		getActiveProfileTab() == "account-financial" ||
		getActiveProfileTab() == "account-profile"
	) {
		setActiveProfileTab("account-menu")
	} else {
		setActiveProfileTab("menu");
	}
};

const fullnameComputed = computed(() => {
	if (!userProfile.value?.first_name && !userProfile.value?.last_name) {
		return "بدون نام";
	} else {
		return (
			(userProfile.value?.first_name ?? "") +
			" " +
			(userProfile.value?.last_name ?? "")
		);
	}
});

const loading = ref(false);

onMounted(() => {
	loading.value = true;
	authStore.getUserProfile().then(() => (loading.value = false));
	authStore.getFinancialInfo();
});
</script>

<template>
	<div class="profile">
		<Background />
		<HeaderPage back-url="/" />
		<div class="profile__personal-info">
			<div class="profile__personal-info__image">
				<img
					:src="profileImageComputed"
					class="profile__personal-info__image--profile"
					alt=""
				/>
				<loadingCircle
					v-if="loading || imageLoadingRef"
					class="profile__personal-info__image--loading"
				/>
				<label
					for="upload-image"
					class="profile__personal-info__image--upload"
				>
					<img :src="cameraImage" alt="" />
				</label>
				<input
					type="file"
					@change="uploadImage"
					hidden
					id="upload-image"
					capture="user"
					accept="image/*"
				/>
			</div>
			<div class="profile__personal-info__info">
				<div class="profile__personal-info__info--name">
					{{ fullnameComputed }}
				</div>
				<div class="profile__personal-info__info--id">
					<v-text-field
						v-model="username"
						base-color="var(--color-primary-main)"
						color="var(--color-primary-main)"
						label="نام کاربری"
						variant="underlined"
						readonly
					></v-text-field>
				</div>
				<!-- <div class="profile__personal-info__info-bio">
                    <div class="profile__personal-info__info-bio__title">بیوگرافی</div>
                    <div class="profile__personal-info__info-bio__text">استاد هیئت علمی دانشگاه فردوسی</div>
                </div> -->
			</div>
		</div>
		<div class="profile__card">
			<backSVG
				class="back-svg"
				v-if="route.query.setting !== 'menu'"
				@click="goToPreviousTab"
			/>
			<component :is="activeComponent" />
		</div>
		<div class="profile__logout" @click="logout">
			<span>خروج از حساب کاربری</span>
			<img :src="logoutIcon" />
		</div>
		<div class="profile__version">{{ version }}</div>
	</div>
</template>

<style lang="scss" scoped>
.profile {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	display: flex;
	flex-direction: column;
	gap: 20px;

	&__card {
		padding: 14px;
		position: relative;
		border-radius: var(--border-radius-primary);
		background-color: var(--color-background-lighter);
		border: 2px solid var(--color-background-lighter);
		transition: all 2.4s ease;
		font-size: 0.9rem;
	}

	&__personal-info {
		margin-top: 2rem;
		margin-bottom: 1rem;
		display: flex;
		justify-content: space-around;
		align-items: flex-start;

		&__image {
			border-radius: 50%;
			border: 8px solid var(--color-background-primary);
			position: relative;
			max-width: 141px;
			max-height: 141px;
			min-width: 141px;
			min-height: 141px;

			&--loading {
				position: absolute;
				top: 0;
				bottom: 0;
				left: 0;
				right: 0;
				margin: auto;
			}

			&--profile {
				max-width: 125px;
				max-height: 125px;
				min-width: 125px;
				min-height: 125px;
				object-fit: cover;
				border-radius: 50%;
			}

			&--upload {
				position: absolute;
				bottom: -2px;
				right: -8px;
				transform: scale(1.25);
				cursor: pointer;
				padding: 10px;
			}
		}

		&__info {
			flex-grow: 1;
			padding: 0 20px 0 10px;

			&--name {
				margin-top: 1.75rem;
				margin-bottom: 0.75rem;
			}

			&--id {
				font-size: 0.85rem;
			}

			&-bio {
				margin-top: -0.75rem;

				&__title {
					font-size: 0.65rem;
					color: var(--color-text-light);
					margin-bottom: 0.2rem;
				}

				&__text {
					font-size: 0.8rem;
				}
			}
		}
	}

	&__logout {
		display: flex;
		align-items: center;
		margin-right: auto;
		gap: 5px;
		margin-top: 0.5rem;
		cursor: pointer;
		max-width: fit-content;

		span {
			font-size: 0.8rem;
		}

		img {
			max-width: 30px;
		}
	}

	&__version {
		position: absolute;
		bottom: 8rem;
		right: 50%;
		transform: translateX(40%);
		display: flex;
		align-items: end;
		justify-content: center;
		background-color: var(--color-primary-main);
		width: fit-content;
		color: var(--color-text-white);
		border-radius: var(--border-radius-secondary);
		padding: 3px 12px;
	}

	.back-svg {
		cursor: pointer;
		margin-right: auto;
		position: absolute;
		left: 1rem;
		top: 1rem;
		scale: 0.8;
		z-index: 20;
	}
}
</style>
