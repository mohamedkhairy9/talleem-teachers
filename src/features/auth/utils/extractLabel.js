import i18n, { DEFAULT_LANG } from '@/i18n';
/**
 * Extract label based on current language from bilingual format
 * Format: "Arabic / English" or similar
 */
export const extractLabel = (label) => {
    if (!label)
        return '';
    const currentLang = i18n.language || DEFAULT_LANG;
    const separatorPattern = /\s*\/\s*/;
    if (separatorPattern.test(label)) {
        const parts = label.split(separatorPattern);
        if (parts.length === 2) {
            const first = parts[0].trim();
            const second = parts[1].trim();
            const hasArabic = /[\u0600-\u06FF]/.test(first);
            if (hasArabic)
                return currentLang === 'ar' ? first : second;
            if (/[\u0600-\u06FF]/.test(second))
                return currentLang === 'ar' ? second : first;
        }
    }
    return label;
};
