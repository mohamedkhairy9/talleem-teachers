import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
function buildParams(filters) {
    const type = filters?.type;
    if (!type || type === 'all')
        return undefined;
    return { type };
}
export const absencesService = {
    getAbsences: (filters) => axiosInstance.get(API_ENDPOINTS.STUDENT.ABSENCES, { params: buildParams(filters) })
};
