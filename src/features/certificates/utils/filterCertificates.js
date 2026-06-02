export function getUniqueIssuingAuthorities(certificates) {
    const set = new Set(certificates.map((c) => c.issued_from).filter(Boolean));
    return Array.from(set).sort();
}
export function getUniqueCertificateTypes(certificates, getLocalizedText) {
    const seen = new Set();
    const result = [];
    for (const c of certificates) {
        const label = getLocalizedText(c.certificate_name) || '';
        if (label && !seen.has(label)) {
            seen.add(label);
            result.push({ value: label, label });
        }
    }
    return result.sort((a, b) => a.label.localeCompare(b.label));
}
export function getUniqueTimePeriods(certificates) {
    const years = new Set();
    for (const c of certificates) {
        const dateStr = typeof c.issued_date === 'object' && c.issued_date?.gregorian
            ? c.issued_date.gregorian
            : String(c.issued_date ?? '');
        const year = dateStr ? new Date(dateStr).getFullYear() : 0;
        if (year && !isNaN(year))
            years.add(year);
    }
    return Array.from(years)
        .sort((a, b) => b - a)
        .map(String);
}
function getDisplayDateYear(issuedDate) {
    if (!issuedDate)
        return '';
    const g = typeof issuedDate === 'object' && issuedDate !== null && 'gregorian' in issuedDate
        ? issuedDate.gregorian
        : String(issuedDate);
    if (!g)
        return '';
    const year = new Date(g).getFullYear();
    return isNaN(year) ? '' : String(year);
}
export function filterCertificates(certificates, filters, getLocalizedText) {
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
        list = list.filter((c) => getLocalizedText(c.certificate_name) === filters.certificateType);
    }
    if (filters.timePeriod) {
        list = list.filter((c) => getDisplayDateYear(c.issued_date) === filters.timePeriod);
    }
    return list;
}
