import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
import type {
    StudentWarningsListResponse,
    StudentWarningsListParams
} from '../types/student-warnings.types';

function buildParams(params: StudentWarningsListParams): Record<string, number> {
    const result: Record<string, number> = {};
    if (params.page != null) result.page = params.page;
    if (params.per_page != null) result.per_page = params.per_page;
    return result;
}

export const studentWarningsService = {
    getWarnings: (
        params: StudentWarningsListParams = {}
    ): Promise<StudentWarningsListResponse> => {
        return axiosInstance.get(API_ENDPOINTS.STUDENT.WARNINGS, {
            params: buildParams(params)
        });
    }
};
