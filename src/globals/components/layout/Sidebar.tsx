import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores';
import { useLogoutMutation } from '@/features/auth';
import { useLocale } from '@/utils';
import { getMenuItems } from '@/config';
import { useLanguagePath } from '@/utils/hooks/useLanguagePath';
import { Button } from '@/globals/components';
import {
    HomeIcon,
    BookIcon,
    CalendarIcon,
    AlertTriangleIcon,
    DocumentIcon,
    SettingsIcon,
    LogoutIcon
} from '@/globals/icons';

interface SidebarProps {
    isCollapsed: boolean;
    onToggleCollapse: () => void;
    direction?: 'ltr' | 'rtl';
}

const iconMap: Record<string, React.ComponentType<{ width?: number; height?: number; className?: string }>> = {
    HomeIcon,
    BookIcon,
    CalendarIcon,
    AlertTriangleIcon,
    DocumentIcon,
    SettingsIcon
};

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggleCollapse, direction = 'ltr' }) => {
    const { user } = useAuthStore();
    const logout = useLogoutMutation();
    const { currentLocale, t } = useLocale();
    const { getPath, getCurrentPathWithoutLang } = useLanguagePath();

    const getUserDisplayName = (): string => {
        if (!user) return t('common.user', 'User');
        if (typeof user.name === 'object' && user.name !== null) {
            const name = currentLocale === 'ar' ? (user.name as { ar?: string; en?: string }).ar : (user.name as { ar?: string; en?: string }).en;
            return name ?? (user.name as { ar?: string; en?: string }).en ?? (user.name as { ar?: string; en?: string }).ar ?? t('common.user', 'User');
        }
        return (user.name as string) || user.email || t('common.user', 'User');
    };

    const visibleMenuItems = getMenuItems();
    const rawCurrentPath = getCurrentPathWithoutLang();
    const currentPath = rawCurrentPath.replace(/^\/+|\/+$/g, '') || '';

    const getIcon = (iconName?: string) => {
        if (!iconName) return null;
        const IconComponent = iconMap[iconName];
        if (!IconComponent) return null;
        return <IconComponent width={isCollapsed ? 24 : 20} height={isCollapsed ? 24 : 20} className="shrink-0" />;
    };

    const normalizeMenuPath = (path: string): string => (path ?? '').replace(/^\/+|\/+$/g, '') || '';

    const isPathActive = (itemPath: string): boolean => {
        const normalized = normalizeMenuPath(itemPath);
        if (currentPath === normalized) return true;
        if (normalized && currentPath.startsWith(normalized + '/')) return true;
        return false;
    };

    const handleLinkClick = () => {
        if (window.innerWidth < 1024) onToggleCollapse();
    };

    return (
        <>
            {!isCollapsed && (
                <div
                    className="fixed top-20 left-0 right-0 bottom-0 z-[45] bg-black/20 lg:hidden"
                    onClick={onToggleCollapse}
                    aria-hidden="true"
                />
            )}
            <aside
                className={`
                    fixed start-0 top-20 bottom-0 z-[46]
                    ${isCollapsed ? 'w-16 lg:w-16' : 'w-64 lg:w-64'} bg-white shadow-xl border-e border-gray-200
                    transform transition-all duration-300 ease-in-out
                    ${isCollapsed
                        ? direction === 'rtl'
                            ? 'translate-x-full lg:translate-x-0'
                            : '-translate-x-full lg:translate-x-0'
                        : 'translate-x-0'}
                    flex flex-col
                `}
            >
                <nav className={`${isCollapsed ? 'p-2' : 'p-4'} flex-1 overflow-y-auto`}>
                    <ul className="space-y-1 lg:space-y-0.5">
                        {visibleMenuItems.map((item) => {
                            const itemPath = getPath(item.path);
                            const isActive = isPathActive(item.path);
                            return (
                                <li key={item.path}>
                                    <Link
                                        to={itemPath}
                                        onClick={handleLinkClick}
                                        className={`w-full flex items-center gap-3 ${isCollapsed ? 'px-2 py-2 justify-center' : 'px-3 py-2'} rounded-lg transition-colors text-sm lg:text-xs ${
                                            isActive ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                        title={isCollapsed ? (item.labelKey ? t(item.labelKey, item.label || '') : item.label) : undefined}
                                    >
                                        {getIcon(item.icon)}
                                        {!isCollapsed && (
                                            <span>{item.labelKey ? t(item.labelKey, item.label || '') : item.label}</span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                {!isCollapsed && (
                    <div className="p-4 border-t border-gray-200 space-y-3">
                        <div className="px-4 py-2">
                            <p className="text-xs text-gray-500 mb-1">{t('common.user', 'User')}</p>
                            <p className="text-sm font-medium text-gray-800 truncate">{getUserDisplayName()}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => logout.mutate()} loading={logout.isPending} className="w-full">
                            <LogoutIcon width={16} height={16} className="me-2" />
                            {t('navbar.logout', 'Logout')}
                        </Button>
                    </div>
                )}
                {isCollapsed && (
                    <div className="p-2 border-t border-gray-200 lg:block hidden">
                        <button
                            onClick={() => logout.mutate()}
                            disabled={logout.isPending}
                            className="w-full p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center"
                            title={t('navbar.logout', 'Logout')}
                        >
                            {logout.isPending ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600" />
                            ) : (
                                <LogoutIcon width={20} height={20} />
                            )}
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
};

export default Sidebar;
