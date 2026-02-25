export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login',
        LOGOUT: '/auth/logout',
        REGISTER: '/auth/register',
    },
    USER: {
        PROFILE: '/user/profile',
        UPDATE: '/user/update',
    },
} as const;

export const API_TIMEOUT = 30000;
