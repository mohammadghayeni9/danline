import axios from 'axios';
import apiConstants from '@/constants/api';

const instance = axios.create({
  baseURL: apiConstants.baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : null
  },
});

export default instance;
