import React from 'react';
import { useTranslation } from 'react-i18next';

const DashboardPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('dashboard.title', 'Dashboard')}</h1>
            <p className="text-gray-600">{t('dashboard.welcome', 'Welcome to your student dashboard')}</p>
        </div>
    );
};

export default DashboardPage;
