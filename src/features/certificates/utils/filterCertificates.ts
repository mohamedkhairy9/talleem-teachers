import type { CertificateItem } from '../types';

type BilingualText = { en?: string; ar?: string } | string | null | undefined;

export interface CertificateFilters {
    search: string;
    issuingAuthority: string;
    certificateType: string;
    timePeriod: string;
}

export function getUniqueIssuingAuthorities(certificates: CertificateItem[]): string[] {
    const set = new Set(certificates.map((c) => c.issued_from).filter(Boolean));
    return Array.from(set).sort();
}

export function getUniqueCertificateTypes(
    certificates: CertificateItem[],
    getLocalizedText: (obj: BilingualText) => string
): { value: string; label: string }[] {
    const seen = new Set<string>();
    const result: { value: string; label: string }[] = [];
    for (const c of certificates) {
        const label = getLocalizedText(c.certificate_name) || '';
        if (label && !seen.has(label)) {
            seen.add(label);
            result.push({ value: label, label });
        }
    }
    return result.sort((a, b) => a.label.localeCompare(b.label));
}

export function getUniqueTimePeriods(certificates: CertificateItem[]): string[] {
    const years = new Set<number>();
    for (const c of certificates) {
        const dateStr = typeof c.issued_date === 'object' && c.issued_date?.gregorian
            ? c.issued_date.gregorian
            : String(c.issued_date ?? '');
        const year = dateStr ? new Date(dateStr).getFullYear() : 0;
        if (year && !isNaN(year)) years.add(year);
    }
    return Array.from(years)
        .sort((a, b) => b - a)
        .map(String);
}

function getDisplayDateYear(issuedDate: CertificateItem['issued_date']): string {
    if (!issuedDate) return '';
    const g = typeof issuedDate === 'object' && issuedDate !== null && 'gregorian' in issuedDate
        ? (issuedDate as { gregorian?: string }).gregorian
        : String(issuedDate);
    if (!g) return '';
    const year = new Date(g).getFullYear();
    return isNaN(year) ? '' : String(year);
}

export function filterCertificates(
    certificates: CertificateItem[],
    filters: CertificateFilters,
    getLocalizedText: (obj: BilingualText) => string
): CertificateItem[] {
    let list = certificates;

    const search = filters.search.trim().toLowerCase();
    if (search) {
        list = list.filter((c) => {
            const name = getLocalizedText(c.certificate_name).toLowerCase();
            const from = (c.issued_from || '').toLowerCase();
            return name.includes(search) || from.includes(search);
        });
    }

    if (filters.issuingAuthority) {
        list = list.filter((c) => c.issued_from === filters.issuingAuthority);
    }

    if (filters.certificateType) {
        list = list.filter(
            (c) => getLocalizedText(c.certificate_name) === filters.certificateType
        );
    }

    if (filters.timePeriod) {
        list = list.filter(
            (c) => getDisplayDateYear(c.issued_date) === filters.timePeriod
        );
    }

    return list;
}
