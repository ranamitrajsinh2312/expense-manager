
import React from 'react';

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Reports & Analytics</h1>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg h-64 flex items-center justify-center">
                    <span className="text-gray-500">Chart Placeholder</span>
                </div>
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg h-64 flex items-center justify-center">
                    <span className="text-gray-500">Chart Placeholder</span>
                </div>
                <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg h-64 flex items-center justify-center">
                    <span className="text-gray-500">Chart Placeholder</span>
                </div>
            </div>
        </div>
    );
}
