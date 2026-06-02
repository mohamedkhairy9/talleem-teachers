import { ROUTE_PATHS } from './routes.config';
/**
 * Student dashboard menu – no roles or permissions
 */
export const STUDENT_MENU_ITEMS = [
    { path: ROUTE_PATHS.ABSENCES, labelKey: 'menu.absences', icon: 'CalendarIcon' },
    { path: ROUTE_PATHS.WARNINGS, labelKey: 'menu.warnings', icon: 'AlertTriangleIcon' },
    { path: ROUTE_PATHS.CERTIFICATES, labelKey: 'menu.certificates', icon: 'DocumentIcon' },
];
export const getMenuItems = () => STUDENT_MENU_ITEMS;
