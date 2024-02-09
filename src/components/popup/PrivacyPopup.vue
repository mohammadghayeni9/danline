<script setup>
const emit = defineEmits({
	closePopup: Object
});

const closePopup = () => {
	emit("closePopup");
};
</script>

<template>
	<div class="privacy-popup">
		<div class="privacy-popup__main">
			<h3 class="privacy-popup__main--title">سیاست نامه حریم خصوصی</h3>
			<div class="privacy-popup__main--content">
				«دانلاین» به حریم خصوصی کاربران خود احترام می‌گذارد و متعهد به
				حفاظت از اطلاعات شخصی است که شما در اختیار آن می‌گذارید. از آنجا
				که جمع‌آوری و پردازش اطلاعات شخصی بخش غیرقابل اجتنابی در ارائه
				خدمات ما به شما است، لذا به منظور آگاهی کامل از سیاست و عملکرد
				دانلاین در این زمینه، مطالعه این سند تحت عنوان «سیاست نامه حریم
				خصوصی» و هر گونه پیام دیگری که در خصوص جمع‌آوری و پردازش اطلاعات
				توسط دانلاین به حساب کاربری شما ارسال می‌شود، ضروری است. این سند
				مشتمل بر موارد ذیل در خصوص اطلاعات شخصی است که مطالعه آن را برای
				درک بهتر اصطلاحات تخصصی پیشنهاد می‌کنیم.
			</div>
			<h3 class="privacy-popup__main--title">درباره دانلاین</h3>
			<div class="privacy-popup__main--content">
				دانلاین یک سامانه دانشجویی است که در زمینه‌های مختلفی از جمله
				ارزشیابی اساتید، خرید و فروش کتاب، اخبار و اطلاعیه‌ها، پرسشنامه
				و ... به دانشجویان خدمت‌رسانی می‌کند که اولین نسخه آن در بهمن
				۱۴۰۲ توسط جمعی از دانشجویان مهندسی کامپیوتر دانشگاه فردوسی طراحی
				و منتشر شد.
			</div>
			<h3 class="privacy-popup__main--title">تغییرات سند</h3>
			<div class="privacy-popup__main--content">
				تغییرات این سند این سند ممکن است دستخوش تغییرات و تجدیدنظر شود و
				در صورتی که اطلاع‌رسانی تغییرات به موجب قانون الزامی باشد، این
				تغییرات از طریق از طریق سایت و برنامه کاربردی دانلاین به کاربران
				اطلاع داده خواهد شد. این سند، آخرین بار در تاریخ ۲۰ بهمن ۱۴۰۲
				مورد بازبینی و به‌روزرسانی قرار گرفت.
			</div>
			<h3 class="privacy-popup__main--title">
				کدام اطلاعات توسط دانلاین جمع‌اوری می‌شود
			</h3>
			<div class="privacy-popup__main--content">
				<ul>
					<li>
						اطلاعات مربوط به حساب کاربری شامل شماره تلفن، نام و نام
						خانوادگی، تاریخ تولد، جنسیت، دانشگاه و دانشکده محل تحصیل
						شما
					</li>
					<li>
						اطلاعات مربوط به حساب مالی شامل شماره کارت و شماره شبای
						یکی از حساب‌های شخصی شما
					</li>
				</ul>
			</div>
			<h3 class="privacy-popup__main--title">
				دانلاین از اطلاعات چه استفاده‌ای می کند
			</h3>
			<div class="privacy-popup__main--content">
				استفاده دانلاین از اطلاعات حساب کاربری برای ایجاد حساب کاربری و
				همچنین نمایش اطلاعات متناسب با شماست و همچنین استفاده از اطلاعات
				مالی به منظور فروش کتاب و جزوه در نرم افزار می‌باشد و اگر قصد
				فروش کتاب یا جزوه در نرم‌افزار را ندارید می‌توانید قسمت اطلاعات
				مالی را خالی بگذارید.
			</div>
			<h3 class="privacy-popup__main--title">
				اطلاعات در اختیار چه کسانی قرار می گیرد
			</h3>
			<div class="privacy-popup__main--content">
				<ul>
					<li>
						دانلاین ممکن است در راستای مطابقت عملکردش با قوانین و
						مقررات کشور اطلاعات موضوع این سند را در جریان رسیدگی
						قضایی و/یا در پاسخ به دستور مراجع قضایی ذی‌صلاح در
						اختیار نهادهای ذی‌ربط قرار دهد.
					</li>
					<li>
						چنانچه دانلاین با شرکتی دیگر ادغام شود یا به ساماندهی
						مجدد یا به فروش دارایی‌هایش اقدام کند، همچنان تمام
						اطلاعات شخصی محرمانه باقی خواهند ماند و هرگونه تصمیم به
						انتقال اطلاعات کاربران یا تغییر سیاست حریم شخصی به اطلاع
						کاربران خواهد رسید.
					</li>
				</ul>
			</div>
			<h3 class="privacy-popup__main--title">امنیت اطلاعات</h3>
			<div class="privacy-popup__main--content">
				دانلاین در کشور جمهوری اسلامی ایران مستقر بوده و کلیه اطلاعات
				جمع‌آوری شده، در دیتاسنترهای مورد تایید سازمان فن‌آوری اطلاعات و
				ارتباطات ایران و بر روی سرورهای داخل کشور نگهداری و ذخیره‌سازی
				می‌گردند که این امر موجب بالا رفتن امنیت اطلاعات خصوصی شما خواهد
				شد.
			</div>
		</div>
        <button class="privacy-popup--btn" @click="closePopup">می‌پذیرم</button>
	</div>
</template>

<style lang="scss" scoped>
.privacy-popup {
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
	z-index: 100;
	max-width: 340px;
	max-height: 95vh;
	overflow-y: auto;
    padding-bottom: 4rem;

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
