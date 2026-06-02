import axios from 'axios';
import { API_CONFIG } from './config';
import { cookieService } from '@/utils/cookies';
import { useAuthStore } from '@/stores';
import i18n, { DEFAULT_LANG } from '@/i18n';
export const axiosInstance = axios.create({
    baseURL: API_CONFIG.baseURL,
    timeout: API_CONFIG.timeout,
    headers: API_CONFIG.headers,
    withCredentials: true
});
axiosInstance.interceptors.request.use((config) => {
    const token = cookieService.getToken();
    if (token && config.headers)
        config.headers.Authorization = `Bearer ${token}`;
    const currentLanguage = i18n.language || DEFAULT_LANG;
    if (config.headers)
        config.headers['Accept-Language'] = currentLanguage;
    if (config.params) {
        const cleanedParams = {};
        Object.keys(config.params).forEach(key => {
            const value = config.params[key];
            if (value !== null && value !== undefined && value !== '' &&
                !(Array.isArray(value) && value.length === 0)) {
                cleanedParams[key] = value;
            }
        });
        config.params = cleanedParams;
    }
    return config;
}, (error) => Promise.reject(error));
axiosInstance.interceptors.response.use((response) => response.data, async (error) => {
    const normalizedError = {
        status: error.response?.status,
        message: error.response?.data?.message || error.message,
        data: error.response?.data,
        errors: error.response?.data?.errors || {}
    };
    if (error.response?.status === 401) {
        useAuthStore.getState().logout();
        const currentPath = window.location.pathname;
        const lang = currentPath.split('/')[1] || DEFAULT_LANG;
        if (!currentPath.includes('/login'))
            window.location.href = `/${lang}/login`;
    }
    if (error.response?.status === 403) {
        const currentPath = window.location.pathname;
        const lang = currentPath.split('/')[1] || DEFAULT_LANG;
        if (!currentPath.includes('/unauthorized'))
            window.location.href = `/${lang}/unauthorized`;
    }
    return Promise.reject(normalizedError);
});
export default axiosInstance;
