import { axiosInstance } from '@/api/axiosInstance';
import { API_ENDPOINTS } from '@/api/config';
import type { StudentAbsencesResponse, StudentAbsencesFilters } from '../types';

function buildParams(filters?: StudentAbsencesFilters): Record<string, string> | undefined {
    const type = filters?.type;
    if (!type || type === 'all') return undefined;
    return { type };
}

export const absencesService = {
    getAbsences: (filters?: StudentAbsencesFilters): Promise<StudentAbsencesResponse> =>
        axiosInstance.get(API_ENDPOINTS.STUDENT.ABSENCES, { params: buildParams(filters) })
};
