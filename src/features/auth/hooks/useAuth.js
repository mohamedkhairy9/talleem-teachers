import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { useAuthStore } from '@/stores';
const normalizeRoles = (roles) => {
    return roles.map(role => role.toLowerCase().replace(/\s+/g, '_'));
};
export const useLoginMutation = () => {
    const setUser = useAuthStore(state => state.setUser);
    const setLoading = useAuthStore(state => state.setLoading);
    return useMutation({
        mutationFn: (credentials) => authService.login(credentials),
        onSuccess: (response) => {
            const body = response?.data ?? response;
            const inner = body?.data ?? body;
            const data = inner;
            const token = data?.front_access_token ?? data?.token ?? body?.front_access_token ?? body?.token;
            let user = data?.user ?? body?.user ?? inner;
            if (typeof user !== 'object' || user === null)
                user = { id: 0, roles: [], permissions: [] };
            const u = user;
            if (u.roles && Array.isArray(u.roles))
                u.roles = normalizeRoles(u.roles);
            else
                u.roles = u.roles ?? [];
            if (!Array.isArray(u.permissions))
                u.permissions = u.permissions ?? [];
            setUser(u, token);
            setLoading(false);
        },
        onError: () => setLoading(false),
        onMutate: () => setLoading(true)
    });
};
export const useLogoutMutation = () => {
    const logout = useAuthStore(state => state.logout);
    return useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => logout(),
        onError: () => logout()
    });
};
