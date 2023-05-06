<script setup>
import { ref } from 'vue';

const verification_code = ref(null);
let time = "01:30"
const no_have_code = () => {
    console.log(verification_code);
}

</script>

<template>
    <div class="phone-number-form">
        <p>کد تایید ثبت نام:</p>
        <!-- https://github.com/suweya/vue-verification-code-input -->
        <input type="text" placeholder="09155555555" v-model="verification_code">
        <div>
            <button class="btn-submit">ورود</button>
            <div class="problem-code">
                <p class="teme-code">
                    زمان باقی مانده: {{ time }}
                </p>
                <p class="no-code" @click="no_have_code">
                    کد تایید را دریافت نکرده ام
                </p>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.phone-number-form {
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