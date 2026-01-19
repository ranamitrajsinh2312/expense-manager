'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseList from './components/ExpenseList';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="space-y-2">
            <h1 className="text-5xl font-bold tracking-tight text-white">
              💰 Expense Manager
            </h1>
            <p className="text-lg text-slate-400">
              Track and manage your expenses with ease
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Expense Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-slate-700 bg-slate-800">
              <h2 className="text-2xl font-bold mb-6 text-white">Add Expense</h2>
              <AddExpenseForm onExpenseAdded={() => setRefreshKey(prev => prev + 1)} />
            </Card>
          </div>

          {/* Expense List */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-slate-700 bg-slate-800">
              <h2 className="text-2xl font-bold mb-6 text-white">Recent Expenses</h2>
              <ExpenseList key={refreshKey} />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
