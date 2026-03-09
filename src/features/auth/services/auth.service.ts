import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';

interface LoginCredentials {
    email: string;
    password: string;
}

export const authService = {
    login: (credentials: LoginCredentials): Promise<unknown> => {
        return axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    },
    logout: (): Promise<void> => {
        return axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
    },
    getUser: (): Promise<unknown> => {
        return axiosInstance.get(API_ENDPOINTS.AUTH.USER);
    },
};
