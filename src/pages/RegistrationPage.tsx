import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '@/stores';
import { ROUTE_PATHS } from '@/config';
import { useTranslation } from 'react-i18next';
import JoinRequestForm from '@/features/auth/components/JoinRequestForm';
import JoinRequestStatusForm from '@/features/auth/components/JoinRequestStatusForm';

import logo from '@/assets/images/logo.svg';
import bgLayer from '@/assets/images/bg-layer.png';
import AuthLanguageSwitcher from '@/features/auth/components/AuthLanguageSwitcher';

const CHECK_STATUS_PARAM = 'checkStatus';

/**
 * Registration Page (student: join request + check status, no role selection)
 * Same layout as LoginPage with form from /join-request-forms/3
 */
const RegistrationPage: React.FC = () => {
    const { isAuthenticated } = useAuthStore();
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { lang } = useParams<{ lang: string }>();
    const [searchParams] = useSearchParams();
    const openCheckStatus = searchParams.get(CHECK_STATUS_PARAM) === '1' || searchParams.get(CHECK_STATUS_PARAM) === 'true';
    const [showStatusCheck, setShowStatusCheck] = useState(openCheckStatus);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    if (isAuthenticated) {
        const currentLang = lang || 'ar';
        return <Navigate to={`/${currentLang}`} replace />;
    }

    const renderContent = () => {
        if (showStatusCheck) {
            return <JoinRequestStatusForm onBack={() => setShowStatusCheck(false)} />;
        }
        return (
            <>
                <p className="text-center text-sm text-gray-600 mb-4">
                    {t('auth.check_join_status_hint', 'Need to check your join request status?')}{' '}
                    <button
                        type="button"
                        onClick={() => setShowStatusCheck(true)}
                        className="text-primary-600 hover:text-primary-700 font-medium cursor-pointer"
                    >
                        {t('auth.check_join_status_click_here', 'Click here')}
                    </button>
                </p>
                <JoinRequestForm onBack={() => navigate(`/${lang || 'ar'}/${ROUTE_PATHS.LOGIN}`)} />
            </>
        );
    };

    return (
        <div dir="ltr" className="min-h-screen bg-gradient-to-tr from-primary to-primary-900 relative overflow-hidden">
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `url(${bgLayer})`,
                    backgroundSize: 'cover'
                }}
            />

            <div className="relative z-10 min-h-screen flex">
                <div className="absolute top-4 right-4">
                    <AuthLanguageSwitcher />
                </div>

                <div className="flex-1 flex items-center lg:items-end justify-center px-8 py-8 lg:py-0">
                    <div
                        className={`w-full max-w-7xl transition-all duration-1000 ease-out transform ${
                            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                        }`}
                    >
                        <div className="lg:hidden mb-6 flex justify-center">
                            <img src={logo} alt="Tallem Logo" className="h-20 object-contain" />
                        </div>

                        <div className="bg-white rounded-2xl rounded-b-none shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
                            <div className="text-center mb-8">
                                <h3 className="text-lg text-gray-500 mb-2 font-medium">
                                    {t('auth.start_journey', 'Start Your Journey')}
                                </h3>
                                <h1 className="text-3xl font-bold text-primary mb-2 relative">
                                    {showStatusCheck
                                        ? t('auth.check_join_request_status', 'Check join request status')
                                        : t('auth.register', 'Register')}
                                </h1>
                            </div>

                            {renderContent()}
                        </div>
                    </div>
                </div>

                <div className="hidden lg:flex flex-1 justify-center px-8">
                    <div
                        className={`text-center text-white transition-all duration-1000 ease-out transform ${
                            isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
                        }`}
                    >
                        <div className="mb-8">
                            <img src={logo} alt="Tallem Logo" className="mx-auto object-contain" />
                        </div>
                        <div className="max-w-md mx-auto">
                            <h3 className="text-2xl font-bold mb-4">خيركم من تعلم القرآن وعلمه</h3>
                            <p className="text-lg font-light leading-relaxed">
                                منصتك لتعلم التلاوة الصحيحة، وحفظ كتاب الله خطوة بخطوة، بإشراف نخبة من المعلمين المتخصصين، لتتابع تقدمك وتعيش معاني القرآن في حياتك اليومية
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistrationPage;
