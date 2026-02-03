import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 p-4 md:p-8">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute -left-10 -top-10 h-72 w-72 rounded-full bg-purple-500/20 blur-[100px]" />
                <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />
                <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
            </div>

            <div className="relative z-10 w-full max-w-lg">
                {children}
            </div>
        </div>
    );
}
