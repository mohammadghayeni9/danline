<script setup>
import bookPlaceholderImage from "@/assets/images/book-placeholder.png";
import apiConstants from "@/constants/api";
import authorIcon from "@/assets/icons/author.png";
import { computed, toRefs } from "vue";

const props = defineProps({
	images: {
		type: Array,
	},
	title: {
		type: String,
	},
	author: {
		type: String,
	},
});

const bookImages = computed(() => {

})

const { images, title, author } = toRefs(props);
</script>

<template>
	<div class="book-profile">
		<div class="book-profile__image">
			<v-carousel height="350" touch dir="ltr">
				<v-carousel-item
                    width="300"
					v-for="(image, i) in images"
					:key="i"
					:src="apiConstants.baseURL + image"
                    transition="fade-transition"
					contain
				></v-carousel-item>
			</v-carousel>
			<!-- <img :src="image" /> -->
		</div>
		<div class="book-profile__title">{{ title }}</div>
		<div class="book-profile__author">
			<img :src="authorIcon" />
			<span>{{ author }}</span>
		</div>
	</div>
</template>

<style lang="scss">
.book-profile {
    .v-carousel {
        .v-window__controls {
            padding: 0 4px;

            button {
                background-color: var(--color-background-lighter-50);
                width: 40px;
                height: 40px;
            }
        }
        img {
			border-radius: 5px;
        }

        &__controls {
            background: none;
        }
    }
}
</style>

<style lang="scss" scoped>
.book-profile {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;

	&__title {
		padding: 6px 0 0 0;
		font-size: 0.9rem;
	}

	&__author {
		display: flex;
		align-items: center;
		font-size: 0.8rem;

		img {
			filter: grayscale(100%);
			max-width: 40px;
			max-height: 40px;
		}
	}
}
</style>
