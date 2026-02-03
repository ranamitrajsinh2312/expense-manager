"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, TrendingUp, Users, FolderOpen } from "lucide-react";

interface DashboardStats {
    totalExpenses: number;
    totalIncomes: number;
    totalPeople: number;
    totalProjects: number;
    recentExpenses: Array<{
        expenseId: number;
        expenseDate: string;
        amount: number;
        expenseDetail: string | null;
        category: { categoryName: string } | null;
    }>;
    recentIncomes: Array<{
        incomeId: number;
        incomeDate: string;
        amount: number;
        incomeDetail: string | null;
        category: { categoryName: string } | null;
    }>;
}

export default function DashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const res = await fetch("/api/auth/session");
                if (res.ok) {
                    const data = await res.json();
                    setUserId(data.user.userId);
                }
            } catch (error) {
                console.error("Session error:", error);
            }
        };
        fetchSession();
    }, []);

    useEffect(() => {
        if (!userId) return;

        const fetchStats = async () => {
            try {
                const [expensesRes, incomesRes, peopleRes, projectsRes] = await Promise.all([
                    fetch(`/api/expenses?userId=${userId}`),
                    fetch(`/api/incomes?userId=${userId}`),
                    fetch(`/api/peoples?userId=${userId}`),
                    fetch(`/api/projects?userId=${userId}`),
                ]);

                const expenses = expensesRes.ok ? await expensesRes.json() : [];
                const incomes = incomesRes.ok ? await incomesRes.json() : [];
                const people = peopleRes.ok ? await peopleRes.json() : [];
                const projects = projectsRes.ok ? await projectsRes.json() : [];

                const totalExpenses = expenses.reduce((sum: number, e: { amount: number }) => sum + Number(e.amount), 0);
                const totalIncomes = incomes.reduce((sum: number, i: { amount: number }) => sum + Number(i.amount), 0);

                setStats({
                    totalExpenses,
                    totalIncomes,
                    totalPeople: people.length,
                    totalProjects: projects.length,
                    recentExpenses: expenses.slice(0, 5),
                    recentIncomes: incomes.slice(0, 5),
                });
            } catch (error) {
                console.error("Error fetching stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [userId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    const balance = (stats?.totalIncomes || 0) - (stats?.totalExpenses || 0);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Expenses</CardTitle>
                        <TrendingDown className="h-5 w-5 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            ₹{stats?.totalExpenses.toLocaleString() || 0}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Total Income</CardTitle>
                        <TrendingUp className="h-5 w-5 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            ₹{stats?.totalIncomes.toLocaleString() || 0}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Balance</CardTitle>
                        <TrendingUp className={`h-5 w-5 ${balance >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ₹{balance.toLocaleString()}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">Projects</CardTitle>
                        <FolderOpen className="h-5 w-5 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">
                            {stats?.totalProjects || 0}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Transactions */}
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingDown className="h-5 w-5 text-red-500" />
                            Recent Expenses
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {stats?.recentExpenses && stats.recentExpenses.length > 0 ? (
                            <div className="space-y-3">
                                {stats.recentExpenses.map((expense) => (
                                    <div key={expense.expenseId} className="flex items-center justify-between border-b pb-2">
                                        <div>
                                            <p className="font-medium">{expense.expenseDetail || "Expense"}</p>
                                            <p className="text-sm text-gray-500">
                                                {expense.category?.categoryName || "Uncategorized"} • {new Date(expense.expenseDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <span className="font-semibold text-red-600">-₹{Number(expense.amount).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-4">No expenses yet</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-green-500" />
                            Recent Income
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {stats?.recentIncomes && stats.recentIncomes.length > 0 ? (
                            <div className="space-y-3">
                                {stats.recentIncomes.map((income) => (
                                    <div key={income.incomeId} className="flex items-center justify-between border-b pb-2">
                                        <div>
                                            <p className="font-medium">{income.incomeDetail || "Income"}</p>
                                            <p className="text-sm text-gray-500">
                                                {income.category?.categoryName || "Uncategorized"} • {new Date(income.incomeDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <span className="font-semibold text-green-600">+₹{Number(income.amount).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-4">No income yet</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
