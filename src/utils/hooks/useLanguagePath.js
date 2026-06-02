import { useParams, useNavigate, useLocation } from 'react-router-dom';
import i18n, { DEFAULT_LANG } from '@/i18n';
export const useLanguagePath = () => {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const currentLang = params.lang || i18n.language || DEFAULT_LANG;
    const getPath = (path, lang) => {
        const language = lang || currentLang;
        if (!path || path === '/' || path === '')
            return `/${language}`;
        const cleanPath = path.startsWith('/') ? path.slice(1) : path;
        return `/${language}/${cleanPath}`;
    };
    const navigateWithLang = (path, lang, options) => {
        const language = lang || currentLang;
        navigate(getPath(path, language), options);
    };
    const getCurrentPathWithoutLang = () => {
        const path = location.pathname;
        const langMatch = path.match(/^\/(en|ar)(\/|$)/);
        if (langMatch) {
            const pathWithoutLang = path.replace(/^\/(en|ar)/, '') || '';
            return pathWithoutLang === '' ? '' : pathWithoutLang;
        }
        return path === '/' ? '' : path;
    };
    return { currentLang, getPath, navigateWithLang, getCurrentPathWithoutLang };
};
