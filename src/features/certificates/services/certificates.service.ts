import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
import type { MyCertificatesResponse } from '../types';

export const certificatesService = {
    getMyCertificates: (): Promise<MyCertificatesResponse> =>
        axiosInstance.get(API_ENDPOINTS.STUDENT.MY_CERTIFICATES)
};
