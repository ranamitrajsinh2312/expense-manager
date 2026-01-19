
import React from 'react';

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Profile</h1>
            <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">User Information</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-400">Personal details and application.</p>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-5 sm:p-0">
                    {/* Profile details placeholder */}
                    <div className="p-4">
                        <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xl font-bold">
                                UN
                            </div>
                            <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">User Name</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">user@example.com</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
