import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
export const certificatesService = {
    getMyCertificates: () => axiosInstance.get(API_ENDPOINTS.STUDENT.MY_CERTIFICATES)
};
