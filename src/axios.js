import axios from 'axios';
import apiConstants from '@/constants/api';
import { useToast } from 'vue-toastification'

const toast = useToast();

const instance = axios.create({
    baseURL: apiConstants.baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
});

instance.interceptors.request.use((config) => {
    config.headers['Authorization'] = localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : null
    return config;
})

instance.interceptors.response.use((response) => {
    return response;
}, function (error) {
    if (error.response.status === 401) {
        if (error.request.responseURL.includes('account')) {
            toast.error('نام کاربری یا کلمه عبور اشتباه است');
        } else {
            toast.error('توکن شما منقضی شده است لطفا مجدد وارد شوید')
            localStorage.clear();
            setTimeout(() => {
                location.reload();
            }, 2000)
        }
    }
    return Promise.reject(error);
});


export default instance;
