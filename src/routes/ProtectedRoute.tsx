import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores';
import { cookieService } from '@/utils/cookies';
import { Loader } from '@/globals/components';
import { ROUTE_PATHS } from '@/config';
import { DEFAULT_LANG } from '@/i18n';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

/**
 * Protected Route – authentication only (no roles/permissions)
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { isAuthenticated, initializeAuth } = useAuthStore();
    const location = useLocation();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        initializeAuth();
        setLoading(false);
    }, [initializeAuth]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader size="lg" />
            </div>
        );
    }

    if (!isAuthenticated || !cookieService.hasToken()) {
        const lang = location.pathname.split('/')[1] || DEFAULT_LANG;
        return <Navigate to={`/${lang}/${ROUTE_PATHS.LOGIN}`} state={{ from: location }} replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
