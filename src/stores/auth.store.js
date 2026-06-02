import { create } from 'zustand';
import { cookieService } from '@/utils/cookies';
function compactEntityToEntity(compact) {
    if (!compact)
        return undefined;
    return { id: compact.id ?? 0 };
}
export const useAuthStore = create((set, get) => {
    const initializeFromCookies = () => {
        const token = cookieService.getToken();
        const userData = cookieService.getUserData();
        if (token && userData) {
            const user = {
                id: userData.id || 0,
                roles: userData.roles || [],
                permissions: userData.permissions || [],
                entity: compactEntityToEntity(userData.entity)
            };
            return { user, isAuthenticated: true };
        }
        return { user: null, isAuthenticated: false };
    };
    return {
        ...initializeFromCookies(),
        isLoading: false,
        setUser: (user, token) => {
            if (token)
                cookieService.setToken(token);
            if (user)
                cookieService.setUserData(user);
            else
                cookieService.setUserData(null);
            set({ user, isAuthenticated: !!token && !!user });
        },
        setLoading: (isLoading) => set({ isLoading }),
        logout: () => {
            cookieService.removeToken();
            cookieService.removeUserData();
            set({ user: null, isAuthenticated: false });
        },
        updateUser: (updatedFields) => {
            const { user } = get();
            if (user) {
                const updatedUser = { ...user, ...updatedFields };
                set({ user: updatedUser });
                cookieService.setUserData(updatedUser);
            }
        },
        hasRole: (role) => get().user?.roles?.includes(role) ?? false,
        hasAnyRole: (roles) => {
            const r = get().user?.roles;
            return !!r && roles.some(role => r.includes(role));
        },
        hasPermission: (permission) => get().user?.permissions?.includes(permission) ?? false,
        hasAnyPermission: (permissions) => {
            const p = get().user?.permissions;
            return !!p && permissions.some(perm => p.includes(perm));
        },
        initializeAuth: () => {
            const { user, isAuthenticated } = get();
            if (user && isAuthenticated)
                return cookieService.getToken() || null;
            const token = cookieService.getToken();
            const userData = cookieService.getUserData();
            if (token && userData) {
                const user = {
                    id: userData.id || 0,
                    roles: userData.roles || [],
                    permissions: userData.permissions || [],
                    entity: compactEntityToEntity(userData.entity)
                };
                set({ user, isAuthenticated: true });
                return token;
            }
            return null;
        }
    };
});
