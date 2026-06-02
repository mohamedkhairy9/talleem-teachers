import { axiosInstance } from '@/api/axiosInstance';
/**
 * Registration Service (student: fixed form id 2)
 * Uses same API as users-dashboard: /join-request-forms, /join-requests, /join-request/status
 */
export const registrationService = {
    /** Get join request form structure (student form id = 3) */
    getJoinRequestForm: async () => {
        return axiosInstance.get('/join-request-forms/2');
    },
    /** Submit join request (FormData with join_request_form_id=3) */
    submitJoinRequest: async (data) => {
        return axiosInstance.post('/join-requests', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    /** Check join request status by request_number */
    checkJoinRequestStatus: async (data) => {
        return axiosInstance.post('/join-request/status', data);
    },
    /** Submit a join request step (e.g. upload documents) */
    submitJoinRequestStep: async (joinRequestId, formData) => {
        return axiosInstance.post(`/join-request/${joinRequestId}/submit-step`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    getCities: async (params) => {
        return axiosInstance.get('/cities', { params });
    },
    getNeighborhoods: async (params) => {
        return axiosInstance.get('/neighborhoods', { params });
    },
    getBranches: async (params) => {
        return axiosInstance.get('/branches', { params });
    },
    getSessionModes: async (params) => {
        return axiosInstance.get('/session-modes', { params });
    },
    getNationalities: async (params) => {
        return axiosInstance.get('/nationalities', { params });
    },
    getMajors: async (params) => {
        return axiosInstance.get('/majors', { params });
    },
    getAcademicQualifications: async (params) => {
        return axiosInstance.get('/academic-qualifications', { params });
    },
    getMainPrograms: async (params) => {
        return axiosInstance.get('/main-programs', { params });
    },
    getEntities: async (params) => {
        return axiosInstance.get('/entities', { params });
    },
    getEducationProgramEntityTypes: async (params) => {
        return axiosInstance.get('/education-program-entity-types', { params });
    },
    getMemorizationProgramEntityTypes: async (params) => {
        return axiosInstance.get('/memorization-program-entity-types', { params });
    },
    getAcademicLevels: async (params) => {
        return axiosInstance.get('/academic-levels', { params });
    },
    getSpecifications: async (params) => {
        return axiosInstance.get('/specifications', { params });
    },
    getKinships: async (params) => {
        return axiosInstance.get('/kinships', { params });
    },
};
