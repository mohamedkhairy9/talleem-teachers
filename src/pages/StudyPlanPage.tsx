import React from 'react';
import { useTranslation } from 'react-i18next';

const StudyPlanPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('menu.studyPlan', 'My Study Plan')}</h1>
            <p className="text-gray-600">{t('dashboard.comingSoon', 'Coming soon')}</p>
        </div>
    );
};

export default StudyPlanPage;
