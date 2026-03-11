import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangleIcon, UserIcon, BuildingIcon } from '@/globals/icons';
import type { StudentWarningResponse } from '../types/student-warnings.types';
import { getDisplayDate } from '@/utils';
import { useDateFormatStore } from '@/stores';

interface WarningsListMobileProps {
    list: StudentWarningResponse[];
    isLoading: boolean;
    hasError: boolean;
    errorMessage?: string;
    emptyMessage: string;
    getLocalizedText: (obj: { en?: string; ar?: string } | string | null | undefined) => string;
}

export const WarningsListMobile: React.FC<WarningsListMobileProps> = ({
    list,
    isLoading,
    hasError,
    errorMessage,
    emptyMessage,
    getLocalizedText
}) => {
    const { t } = useTranslation();
    useDateFormatStore((s) => s.dateFormat);

    if (isLoading && list.length === 0) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="flex flex-col items-center gap-2">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-primary-600" />
                    <p className="text-sm text-gray-600">{t('common.loading', 'Loading...')}</p>
                </div>
            </div>
        );
    }

    if (hasError) {
        return (
            <div className="rounded-lg bg-white p-8 text-center text-red-600 shadow-sm">
                {errorMessage || t('warning.loadError', 'Error loading warnings.')}
            </div>
        );
    }

    if (list.length === 0) {
        return (
            <div className="rounded-lg bg-white p-8 text-center text-gray-500 shadow-sm">
                {emptyMessage}
            </div>
        );
    }

    return (
        <div className="space-y-4 overflow-y-auto p-4">
            {list.map((row) => {
                const locationName =
                    getLocalizedText(row.branch?.name) ||
                    getLocalizedText(row.student?.entity?.name) ||
                    '-';
                const studentName = getLocalizedText(row.student?.name) || '-';
                const reasonName = getLocalizedText(row.warning_reason?.name) || '-';
                const dateDisplay = getDisplayDate(row.date);

                return (
                    <div
                        key={row.id}
                        className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                    >
                        {/* Top: Warning reason (bold) + warning icon | Date badge */}
                        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                            <div className="flex flex-1 items-center gap-2 min-w-0">
                                <span className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-600">
                                    <AlertTriangleIcon width={18} height={18} />
                                </span>
                                <h3 className="text-base font-bold text-gray-900 truncate">
                                    {reasonName}
                                </h3>
                            </div>
                            <span className="flex-shrink-0 rounded-lg bg-gray-700 px-2.5 py-1 text-xs font-medium text-white">
                                {dateDisplay}
                            </span>
                        </div>

                        {/* Middle: Location + Student */}
                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-700">
                            <div className="flex items-center gap-1.5">
                                <BuildingIcon
                                    width={16}
                                    height={16}
                                    className="flex-shrink-0 text-gray-400"
                                />
                                <span>{locationName}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <UserIcon
                                    width={16}
                                    height={16}
                                    className="flex-shrink-0 text-gray-400"
                                />
                                <span>{studentName}</span>
                            </div>
                        </div>

                        {/* Created by, Updated at, Updated by */}
                        <dl className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 text-sm">
                            <div className="flex justify-between gap-2">
                                <span className="text-gray-500">
                                    {t('warning.createdBy', 'Created By')}
                                </span>
                                <span className="text-gray-900 text-end">
                                    {getLocalizedText(row.created_by?.name) || '-'}
                                </span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span className="text-gray-500">
                                    {t('warning.updatedAt', 'Updated At')}
                                </span>
                                <span className="text-gray-900 text-end">
                                    {getDisplayDate(row.updated_at)}
                                </span>
                            </div>
                            {row.updated_by && (
                                <div className="flex justify-between gap-2">
                                    <span className="text-gray-500">
                                        {t('warning.updatedBy', 'Updated By')}
                                    </span>
                                    <span className="text-gray-900 text-end">
                                        {getLocalizedText(row.updated_by.name) || '-'}
                                    </span>
                                </div>
                            )}
                        </dl>

                        {/* Bottom: Note (Reason) */}
                        {row.note && (
                            <p className="mt-3 text-sm text-gray-700 border-t border-gray-100 pt-3">
                                <span className="font-medium text-gray-600">
                                    {t('warning.reasonLabel', 'السبب :')}
                                </span>{' '}
                                {row.note}
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
