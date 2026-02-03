"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface Expense {
    expenseId: number;
    expenseDate: string;
    amount: number;
    expenseDetail: string | null;
    description: string | null;
    people: { peopleName: string };
    category: { categoryName: string } | null;
    subCategory: { subCategoryName: string } | null;
    project: { projectName: string } | null;
}

interface People {
    peopleId: number;
    peopleName: string;
}

interface Category {
    categoryId: number;
    categoryName: string;
    subCategories?: SubCategory[];
}

interface SubCategory {
    subCategoryId: number;
    subCategoryName: string;
}

interface Project {
    projectId: number;
    projectName: string;
}

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [people, setPeople] = useState<People[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        expenseDate: new Date().toISOString().split("T")[0],
        amount: "",
        expenseDetail: "",
        description: "",
        peopleId: "",
        categoryId: "",
        subCategoryId: "",
        projectId: "",
    });

    useEffect(() => {
        const fetchSession = async () => {
            const res = await fetch("/api/auth/session");
            if (res.ok) {
                const data = await res.json();
                setUserId(data.user.userId);
            }
        };
        fetchSession();
    }, []);

    useEffect(() => {
        if (!userId) return;
        fetchData();
    }, [userId]);

    const fetchData = async () => {
        try {
            const [expensesRes, peopleRes, categoriesRes, projectsRes] = await Promise.all([
                fetch(`/api/expenses?userId=${userId}`),
                fetch(`/api/peoples?userId=${userId}`),
                fetch(`/api/categories?userId=${userId}`),
                fetch(`/api/projects?userId=${userId}`),
            ]);

            if (expensesRes.ok) setExpenses(await expensesRes.json());
            if (peopleRes.ok) setPeople(await peopleRes.json());
            if (categoriesRes.ok) setCategories(await categoriesRes.json());
            if (projectsRes.ok) setProjects(await projectsRes.json());
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const payload = {
            expenseDate: new Date(formData.expenseDate).toISOString(),
            amount: parseFloat(formData.amount),
            expenseDetail: formData.expenseDetail || null,
            description: formData.description || null,
            peopleId: parseInt(formData.peopleId),
            categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
            subCategoryId: formData.subCategoryId ? parseInt(formData.subCategoryId) : null,
            projectId: formData.projectId ? parseInt(formData.projectId) : null,
            userId,
        };

        try {
            const url = editingId ? `/api/expenses/${editingId}` : "/api/expenses";
            const method = editingId ? "PUT" : "POST";
            
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                setIsOpen(false);
                resetForm();
                fetchData();
            }
        } catch (error) {
            console.error("Error saving expense:", error);
        }
    };

    const handleEdit = (expense: Expense) => {
        setEditingId(expense.expenseId);
        setFormData({
            expenseDate: new Date(expense.expenseDate).toISOString().split("T")[0],
            amount: String(expense.amount),
            expenseDetail: expense.expenseDetail || "",
            description: expense.description || "",
            peopleId: String(expense.people ? people.find(p => p.peopleName === expense.people.peopleName)?.peopleId : ""),
            categoryId: expense.category ? String(categories.find(c => c.categoryName === expense.category?.categoryName)?.categoryId) : "",
            subCategoryId: expense.subCategory ? String(expense.subCategory.subCategoryName) : "",
            projectId: expense.project ? String(projects.find(p => p.projectName === expense.project?.projectName)?.projectId) : "",
        });
        setIsOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this expense?")) return;
        
        try {
            const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
            if (res.ok) fetchData();
        } catch (error) {
            console.error("Error deleting expense:", error);
        }
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            expenseDate: new Date().toISOString().split("T")[0],
            amount: "",
            expenseDetail: "",
            description: "",
            peopleId: "",
            categoryId: "",
            subCategoryId: "",
            projectId: "",
        });
    };

    const selectedCategory = categories.find(c => c.categoryId === parseInt(formData.categoryId));

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-emerald-600 hover:bg-emerald-700">
                            <Plus className="h-4 w-4 mr-2" /> Add Expense
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>{editingId ? "Edit Expense" : "Add New Expense"}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.expenseDate}
                                        onChange={(e) => setFormData({ ...formData, expenseDate: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label>Amount</Label>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        value={formData.amount}
                                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <Label>Person</Label>
                                <Select value={formData.peopleId} onValueChange={(v) => setFormData({ ...formData, peopleId: v })}>
                                    <SelectTrigger><SelectValue placeholder="Select person" /></SelectTrigger>
                                    <SelectContent>
                                        {people.map((p) => (
                                            <SelectItem key={p.peopleId} value={String(p.peopleId)}>{p.peopleName}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Category</Label>
                                <Select value={formData.categoryId} onValueChange={(v) => setFormData({ ...formData, categoryId: v, subCategoryId: "" })}>
                                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                                    <SelectContent>
                                        {categories.filter(c => c.isExpense !== false).map((c) => (
                                            <SelectItem key={c.categoryId} value={String(c.categoryId)}>{c.categoryName}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {selectedCategory?.subCategories && selectedCategory.subCategories.length > 0 && (
                                <div>
                                    <Label>Sub Category</Label>
                                    <Select value={formData.subCategoryId} onValueChange={(v) => setFormData({ ...formData, subCategoryId: v })}>
                                        <SelectTrigger><SelectValue placeholder="Select sub category" /></SelectTrigger>
                                        <SelectContent>
                                            {selectedCategory.subCategories.map((sc) => (
                                                <SelectItem key={sc.subCategoryId} value={String(sc.subCategoryId)}>{sc.subCategoryName}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            <div>
                                <Label>Project (Optional)</Label>
                                <Select value={formData.projectId} onValueChange={(v) => setFormData({ ...formData, projectId: v })}>
                                    <SelectTrigger><SelectValue placeholder="Select project" /></SelectTrigger>
                                    <SelectContent>
                                        {projects.map((p) => (
                                            <SelectItem key={p.projectId} value={String(p.projectId)}>{p.projectName}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Detail</Label>
                                <Input
                                    value={formData.expenseDetail}
                                    onChange={(e) => setFormData({ ...formData, expenseDetail: e.target.value })}
                                    placeholder="What was this expense for?"
                                />
                            </div>

                            <div>
                                <Label>Description</Label>
                                <Textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Additional notes..."
                                />
                            </div>

                            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                                {editingId ? "Update Expense" : "Add Expense"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Detail</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Person</TableHead>
                                <TableHead>Project</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {expenses.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                                        No expenses found. Add your first expense!
                                    </TableCell>
                                </TableRow>
                            ) : (
                                expenses.map((expense) => (
                                    <TableRow key={expense.expenseId}>
                                        <TableCell>{new Date(expense.expenseDate).toLocaleDateString()}</TableCell>
                                        <TableCell>{expense.expenseDetail || "-"}</TableCell>
                                        <TableCell>{expense.category?.categoryName || "-"}</TableCell>
                                        <TableCell>{expense.people?.peopleName || "-"}</TableCell>
                                        <TableCell>{expense.project?.projectName || "-"}</TableCell>
                                        <TableCell className="text-right font-semibold text-red-600">
                                            ₹{Number(expense.amount).toLocaleString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(expense)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(expense.expenseId)}>
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
