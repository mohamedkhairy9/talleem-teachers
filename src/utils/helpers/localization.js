import { useTranslation } from 'react-i18next';
/**
 * Returns the localized string for a bilingual object based on the given language.
 * Use for API fields like name: { en, ar }.
 */
export function getLocalizedText(obj, options = {}) {
    const { lang = 'ar', fallback = 'N/A' } = options;
    if (typeof obj === 'string')
        return obj;
    if (obj == null || typeof obj !== 'object')
        return fallback;
    if (lang === 'ar' && obj.ar)
        return obj.ar;
    if (obj.en)
        return obj.en;
    return fallback;
}
/**
 * Hook that returns getLocalizedText bound to current i18n language and common fallback.
 * Use in components that need to display bilingual API fields.
 */
export function useGetLocalizedText() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language || 'ar';
    const fallback = t('common.not_available', 'N/A');
    return (obj) => getLocalizedText(obj, { lang, fallback });
}
