import Cookies from 'js-cookie';

const TOKEN_KEY = 'tallem_student_dashboard_auth_token';
const USER_DATA_KEY = 'tallem_student_dashboard_user_data';

const COOKIE_OPTIONS = {
    expires: 7,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/'
};

export interface CompactEntity {
    id?: number;
}

export interface CompactUserData {
    id?: number;
    roles?: string[];
    permissions?: string[];
    entity?: CompactEntity;
}

export const cookieService = {
    setToken: (token: string): void => {
        Cookies.set(TOKEN_KEY, token, COOKIE_OPTIONS);
    },
    getToken: (): string | undefined => Cookies.get(TOKEN_KEY),
    removeToken: (): void => Cookies.remove(TOKEN_KEY, { path: '/' }),
    hasToken: (): boolean => !!Cookies.get(TOKEN_KEY),

    setUserData: (userData: CompactUserData | null): void => {
        if (!userData) {
            Cookies.remove(USER_DATA_KEY, { path: '/' });
            return;
        }
        const compactData: CompactUserData = {
            id: userData.id,
            roles: userData.roles || [],
            permissions: userData.permissions || [],
            entity: userData.entity
        };
        Cookies.set(USER_DATA_KEY, JSON.stringify(compactData), COOKIE_OPTIONS);
    },

    getUserData: (): CompactUserData | null => {
        const data = Cookies.get(USER_DATA_KEY);
        if (!data) return null;
        try {
            return JSON.parse(data) as CompactUserData;
        } catch {
            Cookies.remove(USER_DATA_KEY, { path: '/' });
            return null;
        }
    },

    removeUserData: (): void => Cookies.remove(USER_DATA_KEY, { path: '/' })
};
