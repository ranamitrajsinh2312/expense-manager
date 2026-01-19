
import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-screen flex overflow-hidden bg-background">
            <Sidebar />
            <div className="flex flex-col w-0 flex-1 overflow-hidden md:ml-72 transition-all duration-300">
                <TopBar />
                <main className="flex-1 relative overflow-y-auto focus:outline-none scroll-smooth">
                    <div className="py-6 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
