<script setup>
const emit = defineEmits({
	closePopup: Object,
});

const closePopup = () => {
	emit("closePopup");
};
</script>

<template>
	<div class="rule-popup">
		<div class="rule-popup__main">
			<h3 class="rule-popup__main--title">دانلاینی عزیز!</h3>
			<div class="rule-popup__main--content">
				لطفا قوانین،مقررات و نکات مربوط به بخش خرید و فروش کتاب را با
				دقت مطالعه نموده و سپس نسبت به تکمیل فرایند اقدام نمایید.
			</div>
			<h3 class="rule-popup__main--title">تکمیل اطلاعات شخصی</h3>
			<div class="rule-popup__main--content">
				تکمیل اطلاعات شخصی در زبانه پروفایل نرم افزار جهت استفاده از بخش
				خرید و فروش کتاب الزامی است؛ لذا حتما نسبت به درج اطلاعات صحیح 
				خود پیش از شروع این فرایند اقدام نمایید.
			</div>
			<h3 class="rule-popup__main--title">
				درج عناوین و اطلاعات دقیق کتاب و جزوه
			</h3>
			<div class="rule-popup__main--content">
				درج عناوین و اطلاعات دقیق کتابها و جزوه‌هایی که قصد فروش آنها را
				دارید الزامی است. این اطلاعات در موقع تحویل کتاب توسط شما به
				کتاب‌یار مورد بازبینی و صحت سنجی قرار میگیرد.
			</div>
			<h3 class="rule-popup__main--title">بارگذاری تصاویر</h3>
			<div class="rule-popup__main--content">
				در بخش بارگذاری تصاویر، از تصاویر واضح و باکیفیت نهایتا تا حجم
				500 کیلوبایت استفاده نمایید.
			</div>
			<h3 class="rule-popup__main--title">قیمت گذاری</h3>
			<div class="rule-popup__main--content">
				جهت تسریع در فرایند فروش،از قیمت های رقابتی استفاده نمایید تا قصد
				خرید در میان مخاطبان تقویت گردد.
			</div>
			<h3 class="rule-popup__main--title">تحویل کتاب</h3>
			<div class="rule-popup__main--content">
				فروشنده موظف است، پس از تکمیل فرایند، کتاب‌ها و جزوه‌های خود را
				به آدرس زیر تحویل دهد تا پس از بررسی اطلاعات توسط کتاب‌یار، در
				لیست فروش نمایش داده شود.
				<ul>
					<li>
						مشهد، زیرگذر ایستگاه قطار شهری پارک ملت،
						<span
							style="
								color: var(--color-background-red);
								font-weight: bold;
								white-space: nowrap;
							"
							>«پاتوق کتاب»</span
						>
					</li>
				</ul>
			</div>
			<h3 class="rule-popup__main--title">پرداخت هزینه فروش</h3>
			<div class="rule-popup__main--content">
				هزینه فروش کتاب‌ها و جزوه‌ها، تا
				<span
					style="
						color: var(--color-background-red);
						font-weight: bold;
						white-space: nowrap;
					"
					>3 روز کاری</span
				>
				پس از خرید و واریز وجه آن توسط خریدار، پس از کسر
				<span
					style="
						color: var(--color-background-red);
						font-weight: bold;
						white-space: nowrap;
					"
					>9 درصد</span
				>
				قیمت فروش توسط نرم افزار، به حساب شما واریز خواهد شد.
			</div>
		</div>
		<button class="rule-popup--btn" @click="closePopup">می‌پذیرم</button>
	</div>
</template>

<style lang="scss" scoped>
.rule-popup {
	position: fixed;
	left: 0;
	right: 0;
	top: 0;
	bottom: 0;
	margin: auto;
	background-color: var(--color-background-primary);
	border-radius: var(--border-radius-primary);
	padding: 24px 12px;
	box-shadow: var(--box-shadow-primary);
	display: flex;
	flex-direction: column;
	gap: 1rem;
	z-index: 1100;
	max-width: 350px;
	max-height: 95vh;
	overflow-y: auto;
	padding-bottom: 4rem;
	text-align: start;

	&__main {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;

		&--title {
		}

		&--content {
			font-size: 0.9rem;
			li {
				list-style-position: inside;
			}
		}
	}

	&--btn {
		position: fixed;
		bottom: 30px;
		left: 0;
		right: 0;
		margin: auto;
		background-color: var(--color-primary-main);
		font-size: 0.8rem;
		padding: 0.4rem 0.8rem;
		border-radius: var(--border-radius-secondary);
		color: var(--color-text-white);
		width: fit-content;
		margin-right: auto;
		display: flex;
		justify-content: flex-end;
		box-shadow: var(--box-shadow-primary);
	}
}
</style>
