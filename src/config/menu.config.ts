import { MenuItem } from '@/globals/types';
import { ROUTE_PATHS } from './routes.config';

/**
 * Student dashboard menu – no roles or permissions
 */
export const STUDENT_MENU_ITEMS: MenuItem[] = [
    { path: ROUTE_PATHS.WARNINGS, labelKey: 'menu.warnings', icon: 'AlertTriangleIcon' },
];

export const getMenuItems = (): MenuItem[] => STUDENT_MENU_ITEMS;
