import React from 'react';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function Page() {
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold text-gray-900 dark:text-white'>Categories</h1>
        <Link href='/categories/add'>
            <button className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'>
                <Plus className='h-5 w-5 mr-2' />
                Add New
            </button>
        </Link>
      </div>

      <div className='bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md'>
        <div className='px-4 py-5 sm:p-6 text-center text-gray-500 dark:text-gray-400'>
            No items found. Create one to get started.
        </div>
      </div>
    </div>
  );
}
