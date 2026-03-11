import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/globals/components';
import AbsencesList from '@/features/absences/components/AbsencesList';

const AbsencesPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="flex min-h-full flex-col space-y-6">
            <PageHeader
                title={t('absence.listTitle', 'My Absences')}
                subtitle={t('absence.listDescription', 'View your absence records and statistics')}
            />
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-white p-6 shadow-sm">
                <AbsencesList />
            </div>
        </div>
    );
};

export default AbsencesPage;
