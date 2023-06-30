import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://backend.danline.ir',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  },
});

export default instance;
