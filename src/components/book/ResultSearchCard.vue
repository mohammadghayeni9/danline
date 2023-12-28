<script setup>
import { computed, toRefs } from "vue";
import bookIcon from "@/assets/icons/book.png";
import handoutIcon from "@/assets/icons/handout.png";
import subjectIcon from "@/assets/icons/subject.png";
import authorIcon from "@/assets/icons/author.png";

const props = defineProps({
	bookCardData: {
		type: Object,
		default: {},
	},
});

const { bookCardData } = toRefs(props);

const bookCardIconComputed = computed(() => {
	switch (bookCardData.value?.kind) {
		case "B":
			return bookIcon;
		case "H":
			return handoutIcon;
		case "S":
			return subjectIcon;
		case "A":
			return authorIcon;
		default:
			return bookIcon;
	}
});
</script>

<template>
	<div class="book-card">
		<img :src="bookCardIconComputed" alt="" />
		<div class="book-card__content">
			<div class="book-card__content--title">
				{{
					bookCardData.name?.length > 48
						? bookCardData.name?.slice(0, 48) + " ..."
						: bookCardData.name
				}}
			</div>
			<div class="book-card__content__info">
				<div class="book-card__content__info--author">{{
					bookCardData?.writer
				}}</div>
				<div class="book-card__content__info--category">{{
					bookCardData?.category
				}}</div>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.book-card {
	background-color: var(--color-background-lighter);
	border-radius: var(--border-radius-secondary);
	display: flex;
	justify-content: flex-start;
	align-items: center;
	gap: 10px;
	padding-left: 10px;
	cursor: pointer;
	box-shadow: var(--box-shadow-secondary);
    width: 100%;

	img {
		min-width: 60px;
		min-height: 60px;
		max-width: 60px;
		max-height: 60px;
	}

	&__content {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;

		&--title {
			font-size: 0.9rem;
			text-align: start;
			color: black;
		}

        &__info {
            display: flex;
            align-items: center;
            gap: 24px;
            &--author {
                font-size: 0.7rem;
            }

            &--category {
                font-size: 0.7rem;
            }
        }
	}
}
</style>
