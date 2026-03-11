import React from 'react';
import { useTranslation } from 'react-i18next';
import { UsersIcon, CameraIcon } from '@/globals/icons';
import { ImageWithViewer } from '@/globals/components';
import type { AbsenceRecord } from '../types';

interface AbsenceCardProps {
    record: AbsenceRecord;
    getLocalizedText: (obj: { ar?: string; en?: string } | string | null | undefined) => string;
}

function formatDateWithWeekday(dateStr: string, locale: string): string {
    try {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        return new Intl.DateTimeFormat(locale, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(d);
    } catch {
        return dateStr;
    }
}

export const AbsenceCard: React.FC<AbsenceCardProps> = ({ record, getLocalizedText }) => {
    const { t, i18n } = useTranslation();
    const locale = i18n.language === 'ar' ? 'ar' : 'en';

    const dateLabel = formatDateWithWeekday(record.date, locale);
    const attendanceLabel = getLocalizedText(
        typeof record.attendance_type === 'object' && record.attendance_type !== null && 'name' in record.attendance_type
            ? record.attendance_type.name
            : record.attendance_type
    );
    const halaqaLabel = getLocalizedText(
        typeof record.halaqa === 'object' && record.halaqa !== null && 'name' in record.halaqa
            ? record.halaqa.name
            : record.halaqa
    );

    return (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm">
                <div className="flex-1 min-w-0">
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-2.5 py-1 text-xs font-medium text-white">
                        <UsersIcon width={14} height={14} />
                        {attendanceLabel}
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{dateLabel}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1.5">
                        {t('absence.halaqa', 'Halaqa')}: {halaqaLabel}
                        {record.image_url ? (
                            <span className="inline-flex flex-shrink-0">
                                <ImageWithViewer
                                    src={record.image_url}
                                    alt={halaqaLabel}
                                    imgClassName="w-5 h-5 object-cover rounded"
                                    className="inline-block"
                                    fallback={<CameraIcon width={18} height={18} className="text-gray-400" />}
                                />
                            </span>
                        ) : (
                            <CameraIcon
                                width={18}
                                height={18}
                                className="text-gray-300 flex-shrink-0"
                                aria-hidden
                            />
                        )}
                    </p>
                </div>
        </div>
    );
};
