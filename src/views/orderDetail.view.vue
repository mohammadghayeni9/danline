<script setup>
import HeaderPage from "@/components/header/HeaderPage.vue";
import Background from "@/components/background/Background.vue";
import BasketBookCard from "@/components/book/BasketBookCard.vue";
import { useRoute } from "vue-router";

const orderDetailComputed = {
	id: 1,
	name: "سفارش اول",
	status: "تحویل‌شده",
    address: "مشهد - دانشگاه فردوسی - خوابگاه فجر",
	books: [
		{
			id: 6,
			pictures: ["/media/book_picture/111.jpg"],
			kind: "B",
			name: "آتش بدون دود",
			description:
				"آتش، بدون دود، رمان بلندی است اثر نادر ابراهیمی که در هفت جلد منتشر شده و نویسنده در آن پس از اشاره به زیبایی‌های ترکمن‌صحرا در سه جلد اول ، در چهار جلد بعد به شیوه‌ای داستانی-تاریخی به بیان مبارزات انقلابی معاصر پرداخته است.",
			price: "7500000",
			publisher: null,
			quality: "نو",
			writer: "نادر ابراهیمی",
			date_create: 1697385020.526509,
			teacher: null,
			field: "رمان",
			course: null,
		},
		{
			id: 8,
			pictures: ["/media/book_picture/3680993732083304.jpg"],
			kind: "B",
			name: "قمارباز",
			description:
				"کتاب صوتی قمارباز یکی از آثار جذاب و در عین‌حال ممتاز فئودور داستایوفسکی است که با ترجمه سروش حبیبی و صدای آرمان سلطان زاده اجرا شده است.\r\nفیودور داستایوسکی (Fyodor Dostoyevsky) این رمان را در شرایطی خاص در سن ۴۵ سالگی و در مدت‌زمانی کوتاه (حدود ۲۶ روز) نوشته است؛ اما خلاقیت بی‌پایان و هنرمندانه او در این مدت اندک به خلق اثری جاودان انجامیده است.",
			price: "15000000",
			publisher: null,
			quality: "نو",
			writer: "داستایوفسکی",
			date_create: 1697385947.176714,
			teacher: null,
			field: "رمان",
			course: null,
		},
	],
};

const route = useRoute();
</script>

<template>
	<div class="order-detail">
		<Background />
		<HeaderPage back-url="/orders-history" />
		<div class="order-detail__container">
			<div class="order-detail__container__header">
				<div class="order-detail__container__header--title">
					{{ orderDetailComputed?.name }}
				</div>
				<div class="order-detail__container__header--status">
					{{ orderDetailComputed?.status }}
				</div>
			</div>
			<div class="order-detail__container__basket">
                <div class="order-detail__container__basket--title">محصولات</div>
				<BasketBookCard
					v-for="book in orderDetailComputed?.books"
					:bookCardData="book"
					:isCounterVisible="false"
				/>
			</div>
            <div class="order-detail__container__address">
                <div class="order-detail__container__address--header">آدرس</div>
                <div class="order-detail__container__address--main">{{ orderDetailComputed?.address }}</div>
            </div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.order-detail {
	min-height: 100vh;
	width: 100%;
	background-color: var(--color-background-primary);
	position: relative;
	overflow-x: hidden;

	&__container {
		display: flex;
		flex-direction: column;

		&__header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-top: 7rem;

			&--title {
				font-size: 1rem;
				font-weight: 600;
			}

			&--status {
				font-size: 0.9rem;
				padding: 4px 8px;
				border: 1px solid var(--color-background-yellow);
				border-radius: var(--border-radius-secondary);
				color: var(--color-primary-main);
			}
		}

		&__basket {
			width: 100%;
			display: flex;
			flex-direction: column;
			margin-top: 24px;
			gap: 12px;

            &--title {
                font-size: 0.9rem;
                font-weight: 600;
            }
		}

        &__address {
            margin-top: 24px;
            display: flex;
            flex-direction: column;
            gap: 12px;

            &--header {
                font-size: 0.9rem;
                font-weight: 600;
            }

            &--main {
                font-size: 0.8rem;
                font-weight: 500;
            }
        }
	}
}
</style>
