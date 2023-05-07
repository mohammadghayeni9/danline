<script setup>
import { ref } from 'vue';

const verificationCode = ref(null);
let time = "01:30"
const noHaveCode = () => {
    console.log(verificationCode);
}

</script>

<template>
    <div class="verification-code-form">
        <p>کد تایید ثبت نام:</p>
        <!-- https://github.com/suweya/vue-verification-code-input -->
        <input type="text" placeholder="09155555555" v-model="verificationCode">
        <div>
            <button class="btn-submit">ورود</button>
            <div class="problem-code">
                <p class="teme-code">
                    زمان باقی مانده: {{ time }}
                </p>
                <p class="no-code" @click="noHaveCode">
                    کد تایید را دریافت نکرده ام
                </p>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.verification-code-form {
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: 2.5rem;

    div {
        .btn-submit {
            width: 100%;
        }

        .problem-code {
            text-align: center;
            font-size: .6rem;

            .teme-code {
                padding: .7rem 0 .6rem 0;
            }
            .no-code {
                cursor: pointer;
            }
        }
    }
}
</style>