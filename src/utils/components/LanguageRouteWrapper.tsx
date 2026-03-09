import React, { useEffect } from 'react';
import { useParams, Navigate, Outlet } from 'react-router-dom';
import i18n, { DEFAULT_LANG } from '@/i18n';

const LanguageRouteWrapper: React.FC = () => {
    const { lang } = useParams<{ lang: string }>();

    useEffect(() => {
        if (lang && ['en', 'ar'].includes(lang) && i18n.language !== lang) {
            i18n.changeLanguage(lang);
        }
    }, [lang]);

    if (lang && !['en', 'ar'].includes(lang)) {
        const currentPath = window.location.pathname.replace(`/${lang}`, '');
        return <Navigate to={`/${DEFAULT_LANG}${currentPath}`} replace />;
    }

    return <Outlet />;
};

export default LanguageRouteWrapper;
