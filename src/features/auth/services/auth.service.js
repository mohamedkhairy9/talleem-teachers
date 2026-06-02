import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
export const authService = {
    login: (credentials) => {
        return axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    },
    logout: () => {
        return axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
    },
    getUser: () => {
        return axiosInstance.get(API_ENDPOINTS.AUTH.USER);
    },
};
