import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/globals/components';
import WarningsList from '@/features/warnings/components/WarningsList';

const WarningsPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="flex min-h-full flex-col space-y-6">
            <PageHeader
                title={t('warning.listTitle', 'My Warnings')}
                subtitle={t('warning.listDescription', 'View your warnings and follow-up notes')}
            />
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-white p-6 shadow-sm">
                <WarningsList />
            </div>
        </div>
    );
};

export default WarningsPage;
