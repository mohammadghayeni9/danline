import axios from 'axios';
import apiConstants from '@/constants/api';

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
            console.log('نام کاربری یا رمز عبور اشتباه است');
        } else {
            localStorage.clear();
            location.reload();
        }
    }
    return Promise.reject(error);
});


export default instance;
