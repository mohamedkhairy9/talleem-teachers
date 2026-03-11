import React, { useMemo, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { Button, Input, ReactSelect } from '@/globals/components';
import { SearchIcon, RefreshIcon, BuildingIcon, CalendarIcon, DocumentIcon } from '@/globals/icons';
import { useMyCertificates } from '../hooks';
import { CertificateCard } from './CertificateCard';
import {
    filterCertificates,
    getUniqueIssuingAuthorities,
    getUniqueCertificateTypes,
    getUniqueTimePeriods,
    type CertificateFilters
} from '../utils/filterCertificates';
import { useGetLocalizedText } from '@/utils';
import type { SelectOption } from '@/globals/types';

const PARAM_SEARCH = 'search';
const PARAM_ISSUING_AUTHORITY = 'issuing_authority';
const PARAM_CERTIFICATE_TYPE = 'certificate_type';
const PARAM_TIME_PERIOD = 'time_period';
const SEARCH_DEBOUNCE_MS = 300;

const CertificatesList: React.FC = () => {
    const { t } = useTranslation();
    const getLocalizedText = useGetLocalizedText();
    const [searchParams, setSearchParams] = useSearchParams();
    const { certificates, isLoading, error } = useMyCertificates();

    const search = searchParams.get(PARAM_SEARCH) ?? '';
    const issuingAuthority = searchParams.get(PARAM_ISSUING_AUTHORITY) ?? '';
    const certificateType = searchParams.get(PARAM_CERTIFICATE_TYPE) ?? '';
    const timePeriod = searchParams.get(PARAM_TIME_PERIOD) ?? '';

    const [localSearch, setLocalSearch] = useState(search);
    useEffect(() => {
        setLocalSearch(search);
    }, [search]);

    useEffect(() => {
        const timer = setTimeout(() => {
            const current = searchParams.get(PARAM_SEARCH) ?? '';
            if (localSearch === current) return;
            setSearchParams(
                (prev) => {
                    const p = new URLSearchParams(prev);
                    if (localSearch.trim()) p.set(PARAM_SEARCH, localSearch.trim());
                    else p.delete(PARAM_SEARCH);
                    return p;
                },
                { replace: true }
            );
        }, SEARCH_DEBOUNCE_MS);
        return () => clearTimeout(timer);
    }, [localSearch, searchParams, setSearchParams]);

    const updateParam = (key: string, value: string) => {
        setSearchParams(
            (prev) => {
                const p = new URLSearchParams(prev);
                if (value) p.set(key, value);
                else p.delete(key);
                return p;
            },
            { replace: true }
        );
    };

    const filters: CertificateFilters = useMemo(
        () => ({
            search,
            issuingAuthority,
            certificateType,
            timePeriod
        }),
        [search, issuingAuthority, certificateType, timePeriod]
    );

    const filteredCertificates = useMemo(
        () => filterCertificates(certificates, filters, getLocalizedText),
        [certificates, filters, getLocalizedText]
    );

    const issuingOptions = useMemo(
        () => getUniqueIssuingAuthorities(certificates),
        [certificates]
    );
    const certificateTypeOptions = useMemo(
        () => getUniqueCertificateTypes(certificates, getLocalizedText),
        [certificates, getLocalizedText]
    );
    const timePeriodOptions = useMemo(
        () => getUniqueTimePeriods(certificates),
        [certificates]
    );

    const issuingSelectOptions = useMemo<SelectOption[]>(
        () => [
            { value: '', label: t('common.all', 'All') },
            ...issuingOptions.map((opt) => ({ value: opt, label: opt }))
        ],
        [t, issuingOptions]
    );
    const timePeriodSelectOptions = useMemo<SelectOption[]>(
        () => [
            { value: '', label: t('common.all', 'All') },
            ...timePeriodOptions.map((opt) => ({ value: opt, label: opt }))
        ],
        [t, timePeriodOptions]
    );
    const certificateTypeSelectOptions = useMemo<SelectOption[]>(
        () => [
            { value: '', label: t('common.all', 'All') },
            ...certificateTypeOptions.map((opt) => ({ value: opt.value, label: opt.label }))
        ],
        [t, certificateTypeOptions]
    );

    const hasActiveFilters =
        search.trim() !== '' ||
        issuingAuthority !== '' ||
        certificateType !== '' ||
        timePeriod !== '';

    const resetFilters = () => {
        setLocalSearch('');
        setSearchParams(new URLSearchParams(), { replace: true });
    };

    if (error) {
        return (
            <div className="py-12 text-center text-red-600">
                {t('certificate.loadError', 'Error loading certificates. Please try again.')}
            </div>
        );
    }

    return (
        <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
            {/* Search bar - full width under header */}
            <div className="mb-4">
                <div className="relative">
                    <span className="pointer-events-none absolute start-3 top-1/2 z-10 -translate-y-1/2 text-gray-400">
                        <SearchIcon width={20} height={20} />
                    </span>
                    <Input
                        type="text"
                        placeholder={t('certificate.searchPlaceholder', 'Search for certificate...')}
                        value={localSearch}
                        onChange={(e) => setLocalSearch(e.target.value)}
                        containerClassName=""
                        className="rounded-xl ps-10 py-3 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                    />
                </div>
            </div>

            {/* Filters */}
            <div className="mb-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 shadow-sm">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-gray-700">
                        {t('certificate.filterResults', 'Filter Results')}
                    </span>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={resetFilters}
                        disabled={!hasActiveFilters}
                        className="inline-flex items-center gap-2"
                    >
                        <RefreshIcon width={16} height={16} />
                        {t('certificate.reset', 'Reset')}
                    </Button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700">
                            <BuildingIcon width={16} height={16} className="text-gray-500" />
                            {t('certificate.issuingAuthority', 'Issuing Authority')}
                        </label>
                        <ReactSelect
                            value={issuingAuthority}
                            onChange={(v) =>
                                updateParam(
                                    PARAM_ISSUING_AUTHORITY,
                                    v !== null && v !== undefined ? String(v) : ''
                                )
                            }
                            options={issuingSelectOptions}
                            placeholder={t('common.all', 'All')}
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700">
                            <CalendarIcon width={16} height={16} className="text-gray-500" />
                            {t('certificate.timePeriod', 'Time Period')}
                        </label>
                        <ReactSelect
                            value={timePeriod}
                            onChange={(v) =>
                                updateParam(
                                    PARAM_TIME_PERIOD,
                                    v !== null && v !== undefined ? String(v) : ''
                                )
                            }
                            options={timePeriodSelectOptions}
                            placeholder={t('common.all', 'All')}
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700">
                            <DocumentIcon width={16} height={16} className="text-gray-500" />
                            {t('certificate.certificateType', 'Certificate Type')}
                        </label>
                        <ReactSelect
                            value={certificateType}
                            onChange={(v) =>
                                updateParam(
                                    PARAM_CERTIFICATE_TYPE,
                                    v !== null && v !== undefined ? String(v) : ''
                                )
                            }
                            options={certificateTypeSelectOptions}
                            placeholder={t('common.all', 'All')}
                        />
                    </div>
                </div>
            </div>

            {/* Certificate cards */}
            <div className="flex-1 min-h-0 overflow-y-auto">
                {isLoading && certificates.length === 0 ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-primary-600" />
                            <p className="text-sm text-gray-600">
                                {t('common.loading', 'Loading...')}
                            </p>
                        </div>
                    </div>
                ) : filteredCertificates.length === 0 ? (
                    <div className="rounded-lg bg-white p-8 text-center text-gray-500 shadow-sm">
                        {certificates.length === 0
                            ? t('certificate.noCertificates', 'No certificates found')
                            : t('certificate.noMatchingCertificates', 'No certificates match your filters')}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredCertificates.map((cert) => (
                            <CertificateCard
                                key={cert.id}
                                certificate={cert}
                                getLocalizedText={getLocalizedText}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CertificatesList;
