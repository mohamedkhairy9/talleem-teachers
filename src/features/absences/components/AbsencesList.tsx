import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { useStudentAbsences } from '../hooks';
import { AbsenceSummaryCards } from './AbsenceSummaryCards';
import { AbsenceCard } from './AbsenceCard';
import { useGetLocalizedText } from '@/utils';
import type { AbsenceFilterType } from '../types';

const PARAM_TYPE = 'type';

const AbsencesList: React.FC = () => {
    const { t } = useTranslation();
    const getLocalizedText = useGetLocalizedText();
    const [searchParams, setSearchParams] = useSearchParams();
    const type: AbsenceFilterType = (searchParams.get(PARAM_TYPE) as AbsenceFilterType) || 'all';

    const filters = useMemo(() => (type && type !== 'all' ? { type } : undefined), [type]);
    const { list, isLoading, error, summary } = useStudentAbsences(filters);

    const setType = (value: AbsenceFilterType) => {
        setSearchParams(
            (prev) => {
                const p = new URLSearchParams(prev);
                if (value && value !== 'all') p.set(PARAM_TYPE, value);
                else p.delete(PARAM_TYPE);
                return p;
            },
            { replace: true }
        );
    };

    if (error) {
        return (
            <div className="py-12 text-center text-red-600">
                {t('absence.loadError', 'Error loading absences. Please try again.')}
            </div>
        );
    }

    return (
        <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
            <AbsenceSummaryCards
                summary={summary}
                activeType={type}
                onTypeSelect={setType}
            />

            <div className="flex-1 min-h-0 overflow-y-auto">
                {isLoading && list.length === 0 ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-primary-600" />
                            <p className="text-sm text-gray-600">
                                {t('common.loading', 'Loading...')}
                            </p>
                        </div>
                    </div>
                ) : list.length === 0 ? (
                    <div className="rounded-lg bg-white p-8 text-center text-gray-500 shadow-sm">
                        {t('absence.noAbsences', 'No absences found')}
                    </div>
                ) : (
                    <div className="space-y-3">
                        {list.map((record, index) => (
                            <AbsenceCard
                                key={`${record.date}-${record.time}-${index}`}
                                record={record}
                                getLocalizedText={getLocalizedText}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AbsencesList;
