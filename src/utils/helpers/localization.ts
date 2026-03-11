import { useTranslation } from 'react-i18next';

/**
 * Bilingual object shape from API (en/ar)
 */
export type BilingualText = { en?: string; ar?: string } | string | null | undefined;

export interface GetLocalizedTextOptions {
    /** Preferred language (e.g. 'ar' | 'en'). Defaults to 'ar' when not provided. */
    lang?: string;
    /** Fallback when no value is found. Defaults to 'N/A'. */
    fallback?: string;
}

/**
 * Returns the localized string for a bilingual object based on the given language.
 * Use for API fields like name: { en, ar }.
 */
export function getLocalizedText(
    obj: BilingualText,
    options: GetLocalizedTextOptions = {}
): string {
    const { lang = 'ar', fallback = 'N/A' } = options;

    if (typeof obj === 'string') return obj;
    if (obj == null || typeof obj !== 'object') return fallback;
    if (lang === 'ar' && obj.ar) return obj.ar;
    if (obj.en) return obj.en;
    return fallback;
}

/**
 * Hook that returns getLocalizedText bound to current i18n language and common fallback.
 * Use in components that need to display bilingual API fields.
 */
export function useGetLocalizedText(): (obj: BilingualText) => string {
    const { t, i18n } = useTranslation();
    const lang = i18n.language || 'ar';
    const fallback = t('common.not_available', 'N/A');
    return (obj: BilingualText) => getLocalizedText(obj, { lang, fallback });
}
