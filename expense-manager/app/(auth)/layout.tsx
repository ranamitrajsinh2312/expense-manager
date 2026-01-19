
import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
                        Expense Manager
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Manage your finances efficiently
                    </p>
                </div>
                {children}
            </div>
        </div>
    );
}
