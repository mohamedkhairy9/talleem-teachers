import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/globals/components';
import CertificatesList from '@/features/certificates/components/CertificatesList';

const CertificatesPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="flex min-h-full flex-col space-y-6">
            <PageHeader
                title={t('certificate.listTitle', 'My Certificates')}
                subtitle={t('certificate.listDescription', 'View and download your certificates')}
            />
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg bg-white p-6 shadow-sm">
                <CertificatesList />
            </div>
        </div>
    );
};

export default CertificatesPage;
