import axios from 'axios';
import apiConstants from '@/constants/api'; 

const instance = axios.create({
  baseURL: apiConstants.baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  },
});

export default instance;
