import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
function buildParams(params) {
    const result = {};
    if (params.page != null)
        result.page = params.page;
    if (params.per_page != null)
        result.per_page = params.per_page;
    return result;
}
export const studentWarningsService = {
    getWarnings: (params = {}) => {
        return axiosInstance.get(API_ENDPOINTS.STUDENT.WARNINGS, {
            params: buildParams(params)
        });
    }
};
