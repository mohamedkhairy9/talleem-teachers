export const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? '/api/v1/front' : 'https://api-tallam.vocus-dev2.com/api/v1/front'),
    timeout: 30000,
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
} as const;

export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/customer-login',
        LOGOUT: '/customer-logout',
        USER: '/customer',
        REFRESH: '/customer-refresh-token',
        CHANGE_PASSWORD: '/customer-change-password',
    },
    STUDENT: {
        WARNINGS: '/me/warnings',
        MY_CERTIFICATES: '/student/my-certificates',
        ABSENCES: '/student-absences',
    },
} as const;
