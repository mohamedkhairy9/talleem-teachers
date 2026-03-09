import React, { useState } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useDateFormatStore } from '@/stores';

const Layout: React.FC = () => {
    const { lang } = useParams<{ lang: string }>();
    useDateFormatStore((s) => s.dateFormat);
    const direction = lang === 'ar' ? 'rtl' : 'ltr';
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    return (
        <div dir={direction} className="min-h-screen bg-gray-50">
            <Navbar
                isSidebarOpen={!isSidebarCollapsed}
                onToggleSidebar={() => setIsSidebarCollapsed((p) => !p)}
                direction={direction}
            />
            <div className="flex min-h-[calc(100vh-5rem)] flex-row relative">
                <Sidebar
                    isCollapsed={isSidebarCollapsed}
                    onToggleCollapse={() => setIsSidebarCollapsed((p) => !p)}
                    direction={direction}
                />
                <main
                    className={`flex flex-1 flex-col min-h-[calc(100vh-5rem)] pt-20 overflow-y-auto overflow-x-hidden relative z-10 bg-gray-50 transition-all duration-300 ${
                        isSidebarCollapsed ? 'lg:ms-16' : 'lg:ms-64'
                    }`}
                >
                    <div className="flex min-h-full flex-col p-6">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
