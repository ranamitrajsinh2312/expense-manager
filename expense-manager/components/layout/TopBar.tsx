
import { Bell, Search, User, Menu, X } from 'lucide-react';
import { MobileSidebar } from './MobileSidebar';
import { Button } from '@/components/ui/button';

export function TopBar() {
    return (
        <header className="sticky top-0 z-40 w-full">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md border-b border-border/50" />

            <div className="relative flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4">
                    {/* Mobile Menu Trigger */}
                    <div className="md:hidden">
                        <MobileSidebar />
                    </div>

                    {/* Search Bar */}
                    <div className="relative hidden sm:block w-72 lg:w-96 transition-all duration-300 focus-within:w-full focus-within:max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search expenses, people, or projects..."
                            className="block w-full rounded-2xl border border-input bg-secondary/50 py-2 pl-10 pr-4 text-sm focus:bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all duration-200 placeholder:text-muted-foreground/70"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <span className="hidden lg:inline text-xs text-muted-foreground border border-border px-1.5 py-0.5 rounded">⌘K</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    {/* Quick Action Button - Visible on larger screens */}
                    <button className="hidden sm:flex items-center justify-center h-9 px-4 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors">
                        + Quick Add
                    </button>

                    {/* Notifications */}
                    <button className="relative p-2 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20">
                        <span className="sr-only">View notifications</span>
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background animate-pulse" />
                    </button>

                    {/* Divider */}
                    <div className="h-6 w-px bg-border mx-1" />

                    {/* Profile Dropdown Trigger */}
                    <div className="relative ml-1">
                        <div className="flex items-center gap-3 cursor-pointer p-1.5 rounded-full hover:bg-secondary/80 transition-colors border border-transparent hover:border-border/50">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-2 ring-background">
                                <span className="text-xs font-bold text-white">JD</span>
                            </div>
                            <div className="hidden lg:flex flex-col items-start pr-2">
                                <span className="text-sm font-medium text-foreground leading-none">John Doe</span>
                                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-0.5">Admin</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
