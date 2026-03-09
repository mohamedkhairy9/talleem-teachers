import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { useAuthStore } from '@/stores';

interface LoginCredentials {
    email: string;
    password: string;
}

const normalizeRoles = (roles: string[]): string[] => {
    return roles.map(role => role.toLowerCase().replace(/\s+/g, '_'));
};

export const useLoginMutation = () => {
    const setUser = useAuthStore(state => state.setUser);
    const setLoading = useAuthStore(state => state.setLoading);

    return useMutation({
        mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
        onSuccess: (response: unknown) => {
            const body = (response as { data?: unknown })?.data ?? response;
            const inner = (body as { data?: unknown })?.data ?? body;
            const data = inner as {
                front_access_token?: string;
                token?: string;
                user?: { id?: number; roles?: string[]; permissions?: string[]; [k: string]: unknown };
            };
            const token = data?.front_access_token ?? data?.token ?? (body as { front_access_token?: string })?.front_access_token ?? (body as { token?: string })?.token;
            let user = data?.user ?? (body as { user?: unknown })?.user ?? inner;
            if (typeof user !== 'object' || user === null) user = { id: 0, roles: [], permissions: [] } as typeof user;
            const u = user as { id?: number; roles?: string[]; permissions?: string[]; [k: string]: unknown };
            if (u.roles && Array.isArray(u.roles)) u.roles = normalizeRoles(u.roles);
            else u.roles = u.roles ?? [];
            if (!Array.isArray(u.permissions)) u.permissions = u.permissions ?? [];
            setUser(u as import('@/globals/types').User, token as string);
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
