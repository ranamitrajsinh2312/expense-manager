'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, Folder, CreditCard, PieChart, Settings, Layers, DollarSign, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'People', href: '/people', icon: Users },
    { name: 'Categories', href: '/categories', icon: Layers },
    { name: 'Projects', href: '/projects', icon: Folder },
    { name: 'Expenses', href: '/expenses', icon: CreditCard },
    { name: 'Incomes', href: '/incomes', icon: DollarSign },
    { name: 'Reports', href: '/reports', icon: PieChart },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function SidebarContent() {
    const pathname = usePathname();

    return (
        <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border/50 text-sidebar-foreground transition-all duration-300">
            {/* Logo Section */}
            <div className="flex items-center justify-center h-20 px-6 border-b border-sidebar-border/30 bg-gradient-to-r from-sidebar to-sidebar-accent/10">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <DollarSign className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sidebar-foreground to-sidebar-foreground/70 tracking-tight">
                            FINTRACK
                        </h1>
                        <span className="text-[10px] font-medium text-sidebar-foreground/50 uppercase tracking-widest pl-0.5">
                            Premium Edition
                        </span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 flex flex-col overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
                <nav className="space-y-1.5">
                    {navigation.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "group relative flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        "mr-3 h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110",
                                        isActive ? "text-primary-foreground" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground"
                                    )}
                                    aria-hidden="true"
                                />
                                <span className={cn("tracking-wide", isActive && "font-semibold")}>
                                    {item.name}
                                </span>
                                {isActive && (
                                    <div className="absolute right-2 h-1.5 w-1.5 rounded-full bg-white/40 ring-2 ring-white/10" />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* User Profile */}
            <div className="p-4 border-t border-sidebar-border/30 bg-sidebar-accent/5">
                <div className="flex items-center p-3 rounded-xl bg-sidebar-card border border-sidebar-border/20 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="flex-shrink-0 relative">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-sm font-bold shadow-sm ring-2 ring-background">
                            JD
                        </div>
                        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-sidebar" />
                    </div>
                    <div className="ml-3 flex-1 min-w-0">
                        <p className="text-sm font-semibold text-sidebar-foreground truncate group-hover:text-primary transition-colors">
                            John Doe
                        </p>
                        <p className="text-xs text-sidebar-foreground/50 truncate">
                            Pro Member
                        </p>
                    </div>
                    <LogOut className="h-4 w-4 text-sidebar-foreground/40 group-hover:text-destructive transition-colors ml-2" />
                </div>
            </div>
        </div>
    );
}

export function Sidebar() {
    return (
        <div className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-50">
            <SidebarContent />
        </div>
    );
}
