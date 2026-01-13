// src/api/axiosInstance.ts
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const axiosInstance = axios.create({
  baseURL: 'http://192.168.1.107:5056/', // ton backend
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token'); // 🔑 récupère le token
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`; // 🔑 ajoute le token
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
