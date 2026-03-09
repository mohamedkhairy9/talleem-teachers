import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { Layout } from '@/globals/components';
import { ROUTE_PATHS } from '@/config';
import LanguageRouteWrapper from '@/utils/components/LanguageRouteWrapper';
import { DEFAULT_LANG } from '@/i18n';
import LoginPage from '@/pages/LoginPage';
import RegistrationPage from '@/pages/RegistrationPage';
import DashboardPage from '@/pages/DashboardPage';
import StudyPlanPage from '@/pages/StudyPlanPage';
import AbsencesPage from '@/pages/AbsencesPage';
import SettingsPage from '@/pages/SettingsPage';

const AppRoutes: React.FC = () => (
    <Routes>
        <Route path="/" element={<Navigate to={`/${DEFAULT_LANG}`} replace />} />
        <Route path="/login" element={<Navigate to={`/${DEFAULT_LANG}/login`} replace />} />
        <Route path="/register" element={<Navigate to={`/${DEFAULT_LANG}/register`} replace />} />

        <Route path="/:lang" element={<LanguageRouteWrapper />}>
            <Route path={ROUTE_PATHS.LOGIN} element={<LoginPage />} />
            <Route path={ROUTE_PATHS.REGISTER} element={<RegistrationPage />} />

            <Route
                element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<DashboardPage />} />
                <Route path={ROUTE_PATHS.DASHBOARD} element={<DashboardPage />} />
                <Route path={ROUTE_PATHS.STUDY_PLAN} element={<StudyPlanPage />} />
                <Route path={ROUTE_PATHS.ABSENCES} element={<AbsencesPage />} />
                <Route path={ROUTE_PATHS.SETTINGS} element={<SettingsPage />} />
            </Route>
        </Route>

        <Route path="*" element={<Navigate to={`/${DEFAULT_LANG}`} replace />} />
    </Routes>
);

export default AppRoutes;
