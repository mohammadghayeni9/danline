<script setup>
import { toRefs, ref, computed } from "vue";
import cameraImage from "@/assets/images/camera.png";
import { useBookStore } from "@/stores/book";
import { useToast } from "vue-toastification";
import { useGlobalStore } from "@/stores/global";

const bookStore = useBookStore();
const toast = useToast();
const globalStore = useGlobalStore();

const props = defineProps({
	title: "سایر",
	sequence: {
		type: Number,
	},
});

const uploadedPicture = ref(null);
const coverPicture = ref(null);

const uploadCover = (event) => {
	uploadedPicture.value = event.target?.files?.[0];
	let reader = new FileReader();
	reader.readAsDataURL(uploadedPicture.value);
	reader.onload = function () {
		coverPicture.value = reader.result;
		bookStore.uploadedPictureIds[sequence.value] = null;
	};
};

const savePicture = async () => {
	if (uploadedPicture?.value) {
		globalStore.visibleLoading();
		const formData = new FormData();
		formData.append("picture", uploadedPicture.value);
		bookStore
			.uploadBookPicture(formData)
			.then(() => {
				if (bookStore?.pictureData?.status == 200) {
					bookStore.addPictureId(
						bookStore.pictureData.data.data.image_id,
						sequence.value
					);
					toast.success("عکس با موفقیت ثبت شد");
				} else if (bookStore?.pictureError?.status == 413) {
					toast.error(
						"حجم عکس ارسالی بالا می‌باشد، عکس با حجم کمتر بارگذاری کنید"
					);
				} else {
					toast.error(
						"ثبت عکس با مشکل مواجه شد، دقایقی بعد مجدد تلاش کنید"
					);
				}
				globalStore.inVisibleLoading();
			})
			.catch(() => {
				toast.error(
					"ثبت عکس با مشکل مواجه شد، دقایقی بعد مجدد تلاش کنید"
				);
				globalStore.inVisibleLoading();
			});
	}
};

const pictureIsSubmitted = computed(
	() => bookStore.uploadedPictureIds[sequence.value] != null
);

const { title, sequence } = toRefs(props);
</script>
<template>
	<div class="picture-box">
		<div class="picture-box__wrapper">
			<img
				v-if="coverPicture"
				:src="coverPicture"
				class="picture-box__wrapper--image"
			/>
			<label :for="sequence" class="picture-box__wrapper--upload">
				<img :src="cameraImage" v-if="!coverPicture" />
			</label>
			<span class="picture-box__wrapper--title">
				{{ title }}
			</span>
			<input
				type="file"
				@change="uploadCover"
				hidden
				:id="sequence"
				accept="image/*"
			/>
			<div
				class="picture-box__wrapper--submit-btn"
				v-if="coverPicture && !pictureIsSubmitted"
				@click="savePicture"
			>
				ثبت
			</div>
			<div
				class="picture-box__wrapper--submitted-btn"
				v-else-if="coverPicture"
			>
				ثبت شده
			</div>
		</div>
	</div>
</template>
<style scoped lang="scss">
.picture-box {
	&__wrapper {
		position: relative;
		width: 100px;
		height: 135px;
		border: 1px solid;
		border-radius: 5px;
		border: 2px solid var(--color-background-yellow);
		display: flex;
		flex-direction: column;

		&--image {
			width: 96px;
			height: 135px;
			max-height: 131px;
			object-fit: contain;
		}

		&--title {
			position: absolute;
			right: 0;
			left: 0;
			bottom: 2px;
			margin: auto;
			font-size: 0.65rem;
			white-space: nowrap;
		}

		&--upload {
			position: absolute;
			right: 0;
			left: 0;
			top: 0;
			margin: auto;
			background-color: var(--color-background-lighter-25);
			height: 100%;

			img {
				top: 50%;
				transform: translateY(-50%);
			}
		}

		&--submit-btn {
			position: absolute;
			bottom: -40px;
			left: 0;
			right: 0;
			margin: auto;
			display: flex;
			justify-content: center;
			padding: 3px 15px;
			font-size: 0.82rem;
			color: var(--color-text-white);
			background-color: var(--color-background-green);
			border-radius: var(--border-radius-secondary);
			white-space: nowrap;
			cursor: pointer;
			text-align: center;
		}
		&--submitted-btn {
			position: absolute;
			bottom: -40px;
			left: 0;
			right: 0;
			// transform: translateX(50%);
			margin: auto;
			display: flex;
			justify-content: center;
			padding: 3px 15px;
			font-size: 0.82rem;
			border: 1px solid var(--color-background-green);
			border-radius: var(--border-radius-secondary);
			white-space: nowrap;
		}
	}
}
</style>
