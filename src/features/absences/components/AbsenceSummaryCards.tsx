import React from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarIcon, UsersIcon } from '@/globals/icons';
import type { AbsenceSummary } from '../utils/absenceStats';
import type { AbsenceFilterType } from '../types';

interface AbsenceSummaryCardsProps {
    summary: AbsenceSummary;
    activeType: AbsenceFilterType;
    onTypeSelect: (type: AbsenceFilterType) => void;
}

const cardBase =
    'rounded-xl p-4 shadow-sm text-start transition-colors cursor-pointer focus:outline-none';

export const AbsenceSummaryCards: React.FC<AbsenceSummaryCardsProps> = ({
    summary,
    activeType,
    onTypeSelect
}) => {
    const { t } = useTranslation();

    return (
        <div className="grid grid-cols-2 gap-3 mb-6 sm:grid-cols-3 lg:grid-cols-4">
            <button
                type="button"
                onClick={() => onTypeSelect('without_excuse')}
                className={`${cardBase} ${
                    activeType === 'without_excuse'
                        ? 'border-2 border-primary-600 bg-primary-50 text-primary-900'
                        : 'border border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
            >
                <p className="text-sm font-medium text-gray-600 mb-1">
                    {t('absence.withoutExcuse', 'Absence without excuse')}
                </p>
                <p className="text-2xl font-bold text-gray-900">{summary.withoutExcuse}</p>
                <div className="mt-2 flex justify-start">
                    <UsersIcon width={20} height={20} className="text-gray-400" />
                </div>
            </button>
            <button
                type="button"
                onClick={() => onTypeSelect('all')}
                className={`${cardBase} ${
                    activeType === 'all'
                        ? 'border-2 border-primary-600 bg-primary-600 text-white'
                        : 'border border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
            >
                <p className={`text-sm font-medium mb-1 ${activeType === 'all' ? 'text-primary-100' : 'text-gray-600'}`}>
                    {t('absence.totalAbsences', 'Total Absences')}
                </p>
                <p className={`text-2xl font-bold ${activeType === 'all' ? 'text-white' : 'text-gray-900'}`}>
                    {summary.totalDays} {t('absence.days', 'days')}
                </p>
                <div className="mt-2 flex justify-start">
                    <CalendarIcon
                        width={20}
                        height={20}
                        className={activeType === 'all' ? 'text-primary-200' : 'text-gray-400'}
                    />
                </div>
            </button>
            <button
                type="button"
                onClick={() => onTypeSelect('with_excuse')}
                className={`${cardBase} ${
                    activeType === 'with_excuse'
                        ? 'border-2 border-primary-600 bg-primary-50 text-primary-900'
                        : 'border border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
            >
                <p className="text-sm font-medium text-gray-600 mb-1">
                    {t('absence.withExcuse', 'Absence with excuse')}
                </p>
                <p className="text-2xl font-bold text-gray-900">{summary.withExcuse}</p>
                <div className="mt-2 flex justify-start">
                    <UsersIcon width={20} height={20} className="text-gray-400" />
                </div>
            </button>
            <button
                type="button"
                onClick={() => onTypeSelect('force_majeure')}
                className={`${cardBase} ${
                    activeType === 'force_majeure'
                        ? 'border-2 border-primary-600 bg-primary-50 text-primary-900'
                        : 'border border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
            >
                <p className="text-sm font-medium text-gray-600 mb-1">
                    {t('absence.forceMajeure', 'Force majeure')}
                </p>
                <p className="text-2xl font-bold text-gray-900">{summary.forceMajeure}</p>
                <div className="mt-2 flex justify-start">
                    <UsersIcon width={20} height={20} className="text-gray-400" />
                </div>
            </button>
        </div>
    );
};
