import { MenuItem } from '@/globals/types';
import { ROUTE_PATHS } from './routes.config';

/**
 * Student dashboard menu – no roles or permissions
 */
export const STUDENT_MENU_ITEMS: MenuItem[] = [
    { path: ROUTE_PATHS.DASHBOARD, labelKey: 'menu.dashboard', icon: 'HomeIcon' },
    { path: ROUTE_PATHS.STUDY_PLAN, labelKey: 'menu.studyPlan', icon: 'BookIcon' },
    { path: ROUTE_PATHS.ABSENCES, labelKey: 'menu.absences', icon: 'CalendarIcon' },
    { path: ROUTE_PATHS.SETTINGS, labelKey: 'menu.settings', icon: 'SettingsIcon' },
];

export const getMenuItems = (): MenuItem[] => STUDENT_MENU_ITEMS;
