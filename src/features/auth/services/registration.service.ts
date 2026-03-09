import { JoinRequestFormResponse } from '../types/registration.types';
import { axiosInstance } from '@/api/axiosInstance';

export interface SelectOption {
    id: number | string;
    name?: string | { ar?: string; en?: string };
    label?: string;
    value?: number | string;
    [key: string]: unknown;
}

export interface ListParams {
    page?: number;
    per_page?: number;
    search?: string;
}

/**
 * Registration Service (student: fixed form id 2)
 * Uses same API as users-dashboard: /join-request-forms, /join-requests, /join-request/status
 */
export const registrationService = {
    /** Get join request form structure (student form id = 3) */
    getJoinRequestForm: async (): Promise<JoinRequestFormResponse> => {
        return axiosInstance.get('/join-request-forms/2');
    },

    /** Submit join request (FormData with join_request_form_id=3) */
    submitJoinRequest: async (data: FormData): Promise<unknown> => {
        return axiosInstance.post('/join-requests', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },

    /** Check join request status by email or national_id */
    checkJoinRequestStatus: async (data: { email?: string; national_id?: string }): Promise<unknown> => {
        return axiosInstance.post('/join-request/status', data);
    },

    /** Submit a join request step (e.g. upload documents) */
    submitJoinRequestStep: async (joinRequestId: number, formData: FormData): Promise<unknown> => {
        return axiosInstance.post(`/join-request/${joinRequestId}/submit-step`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },

    getCities: async (params?: ListParams & Record<string, unknown>): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/cities', { params });
    },
    getNeighborhoods: async (params?: { city_id?: number | string } & ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/neighborhoods', { params });
    },
    getBranches: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/branches', { params });
    },
    getSessionModes: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/session-modes', { params });
    },
    getNationalities: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/nationalities', { params });
    },
    getMajors: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/majors', { params });
    },
    getAcademicQualifications: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/academic-qualifications', { params });
    },
    getMainPrograms: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/main-programs', { params });
    },
    getEntities: async (params?: { branch_id?: number | string; main_program_id?: number | string } & ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/entities', { params });
    },
    getEducationProgramEntityTypes: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/education-program-entity-types', { params });
    },
    getMemorizationProgramEntityTypes: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/memorization-program-entity-types', { params });
    },
    getAcademicLevels: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/academic-levels', { params });
    },
    getSpecifications: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/specifications', { params });
    },
    getKinships: async (params?: ListParams): Promise<{ data: SelectOption[]; meta?: { current_page?: number; last_page?: number } }> => {
        return axiosInstance.get('/kinships', { params });
    },
};
