import Cookies from 'js-cookie';
const TOKEN_KEY = 'tallem_student_dashboard_auth_token';
const USER_DATA_KEY = 'tallem_student_dashboard_user_data';
const COOKIE_OPTIONS = {
    expires: 7,
    secure: import.meta.env.PROD,
    sameSite: 'strict',
    path: '/'
};
export const cookieService = {
    setToken: (token) => {
        Cookies.set(TOKEN_KEY, token, COOKIE_OPTIONS);
    },
    getToken: () => Cookies.get(TOKEN_KEY),
    removeToken: () => Cookies.remove(TOKEN_KEY, { path: '/' }),
    hasToken: () => !!Cookies.get(TOKEN_KEY),
    setUserData: (userData) => {
        if (!userData) {
            Cookies.remove(USER_DATA_KEY, { path: '/' });
            return;
        }
        const compactData = {
            id: userData.id,
            roles: userData.roles || [],
            permissions: userData.permissions || [],
            entity: userData.entity
        };
        Cookies.set(USER_DATA_KEY, JSON.stringify(compactData), COOKIE_OPTIONS);
    },
    getUserData: () => {
        const data = Cookies.get(USER_DATA_KEY);
        if (!data)
            return null;
        try {
            return JSON.parse(data);
        }
        catch {
            Cookies.remove(USER_DATA_KEY, { path: '/' });
            return null;
        }
    },
    removeUserData: () => Cookies.remove(USER_DATA_KEY, { path: '/' })
};
