import { TableColumn } from '@/globals/types';
import { DateCell } from '@/globals/components';
import type { StudentWarningResponse } from '../types/student-warnings.types';
import type { TFunction } from 'i18next';

export function createWarningsListColumns(params: {
    t: TFunction;
    getLocalizedText: (obj: { en?: string; ar?: string } | string | null | undefined) => string;
}): TableColumn<StudentWarningResponse>[] {
    const { t, getLocalizedText } = params;

    return [
        {
            header: t('warning.date', 'Date'),
            cellClassName: 'whitespace-normal align-top',
            accessor: (row: StudentWarningResponse) => <DateCell value={row.date} />
        },
        {
            header: t('warning.warningReason', 'Warning Reason'),
            accessor: (row: StudentWarningResponse) =>
                getLocalizedText(row.warning_reason?.name) || '-'
        },
        {
            header: t('warning.branch', 'Branch / Location'),
            accessor: (row: StudentWarningResponse) => {
                const name = getLocalizedText(row.branch?.name);
                if (name && name !== '-') return name;
                return getLocalizedText(row.student?.entity?.name) || '-';
            }
        },
        {
            header: t('warning.note', 'Note'),
            accessor: (row: StudentWarningResponse) => row.note || '-'
        },
        {
            header: t('warning.createdBy', 'Created By'),
            accessor: (row: StudentWarningResponse) =>
                getLocalizedText(row.created_by?.name) || '-'
        },
        {
            header: t('warning.updatedAt', 'Updated At'),
            cellClassName: 'whitespace-normal align-top',
            accessor: (row: StudentWarningResponse) => <DateCell value={row.updated_at} />
        },
        {
            header: t('warning.updatedBy', 'Updated By'),
            accessor: (row: StudentWarningResponse) =>
                getLocalizedText(row.updated_by?.name) || '-'
        },
        {
            header: t('warning.status', 'Status'),
            accessor: (row: StudentWarningResponse) => (
                <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                        row.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                >
                    {row.status ? t('common.active', 'Active') : t('common.inactive', 'Inactive')}
                </span>
            )
        }
    ];
}
