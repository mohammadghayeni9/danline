<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import BaseButton from '@/components/Base/BaseButton.vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.js';
import { useToast } from 'vue-toastification';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const verificationCode = ref(null);
const timer = ref(120);
const loading = ref(false);

const decreaseTimer = () => {
    if (timer.value > 0) {
        --timer.value;
    }
}

const resendCode = async () => {
    try {
        authStore.getVerifyCode().
            then(() => {
                if (authStore.otpCodeData?.status == 200) {
                    toast.success('کد تایید با موفقیت برای شما ارسال شد');
                    timer.value = 120;
                } else {
                    toast.error('مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید')
                }
            })
    } catch (error) {
        console.log(error.response);
    }
}

const editPhoneNumber = () => {
    router.push({
        query: {
            form: 'phone-number'
        }
    })
}

function parseJwt (token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

const createUser = async () => {
    if (!verificationCode.value) {
        toast.error('کد تایید نمی‌تواند خالی باشد')
    } else {
        try {
        loading.value = true;
        authStore.createUser(verificationCode.value).
            then(() => {
                if (authStore.creationUserData?.status == 200) {
                    let decodedToken = parseJwt(authStore.creationUserData.data.token);
                    localStorage.setItem('token', authStore.creationUserData.data.token);
                    localStorage.setItem('group', decodedToken.group);
                    router.push({
                        query: {
                            form: 'register'
                        }
                    })
                } else if (authStore.creationUserError?.status == 400) {
                    toast.error('کد تایید وارد شده صحیح نمی‌باشد')
                } else {
                    toast.error('مشکلی رخ داده است لطفا دقایقی بعد مجدد تلاش کنید')
                }
                loading.value = false;
            }).catch(() => {
                loading.value = false
            })
        } catch (error) {
            loading.value = false
        }
    }
}

const setDecreaseTimerInterval = () => setInterval(decreaseTimer, 1000);
const clearDecreaseTimerInterval = () => clearInterval(setDecreaseTimerInterval)

const checkPhoneNumber = () => {
    if (!authStore.phoneNumber) {
        router.push({
            query: {
                form: 'phone-number'
            }
        })
    }
}

onMounted(() => {
    setDecreaseTimerInterval()
    checkPhoneNumber()
});

onUnmounted(() => {
    clearDecreaseTimerInterval()
});

</script>

<template>
    <div class="verification-code-form" @keyup.enter="createUser">
        <p class="mx-auto">کد تایید ثبت نام</p>
        <v-text-field v-model="verificationCode" type="number" :autofocus="true" base-color="var(--color-primary-main)"
            color="var(--color-primary-main)" label="کد تایید" variant="underlined"></v-text-field>
        <BaseButton title="فعال‌سازی" backgroundColor="var(--color-background-secondary)" color="var(--color-text-primary)"
            radius="var(--border-radius-primary)" :isLoading="loading" @click="createUser" />
        <div class="problem-code">
            <div class="timer" v-if="timer > 0">
                زمان باقی مانده: {{ timer }}
            </div>
            <div class="no-code" v-else @click="resendCode">
                کد تایید را دریافت نکرده ام
            </div>
            <div class="edit-number" @click="editPhoneNumber">ویرایش شماره</div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.verification-code-form {
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: 1rem;
    padding: 2rem .5rem;

    .problem-code {
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        text-align: center;
        font-size: .7rem;

        .no-code {
            cursor: pointer;
        }

        .edit-number {
            cursor: pointer;
        }
    }
}
</style>