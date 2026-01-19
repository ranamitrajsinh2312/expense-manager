'use client';

import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('/api/expenses');
      if (!response.ok) {
        throw new Error('Failed to fetch expenses');
      }
      const data = await response.json();
      setExpenses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-2 text-slate-400">Loading expenses...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="border-red-500 bg-red-50">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="text-red-800">{error}</AlertDescription>
      </Alert>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400 text-lg">No expenses found. Start by adding one!</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-700 overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-700">
          <TableRow className="border-slate-700 hover:bg-slate-700">
            <TableHead className="text-slate-200">Date</TableHead>
            <TableHead className="text-slate-200">Amount</TableHead>
            <TableHead className="text-slate-200">Detail</TableHead>
            <TableHead className="text-slate-200">Category</TableHead>
            <TableHead className="text-slate-200">Person</TableHead>
            <TableHead className="text-slate-200">Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => (
            <TableRow 
              key={expense.expenseId} 
              className="border-slate-700 hover:bg-slate-700 transition-colors"
            >
              <TableCell className="text-slate-300 font-medium">
                {new Date(expense.expenseDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </TableCell>
              <TableCell className="text-slate-300 font-semibold">
                <span className="text-green-400">
                  ${parseFloat(expense.amount.toString()).toFixed(2)}
                </span>
              </TableCell>
              <TableCell className="text-slate-300">
                {expense.expenseDetail || '-'}
              </TableCell>
              <TableCell>
                {expense.category?.categoryName ? (
                  <Badge variant="outline" className="bg-blue-500 text-white border-blue-600">
                    {expense.category.categoryName}
                  </Badge>
                ) : (
                  <span className="text-slate-400">-</span>
                )}
              </TableCell>
              <TableCell className="text-slate-300">
                {expense.people?.peopleName || '-'}
              </TableCell>
              <TableCell className="text-slate-400 text-sm max-w-xs truncate">
                {expense.description || '-'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Summary */}
      <div className="border-t border-slate-700 bg-slate-700 p-4">
        <div className="flex justify-between items-center">
          <span className="text-slate-300 font-medium">Total Expenses:</span>
          <span className="text-2xl font-bold text-green-400">
            ${expenses
              .reduce((sum, exp) => sum + parseFloat(exp.amount.toString()), 0)
              .toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ExpenseList;
