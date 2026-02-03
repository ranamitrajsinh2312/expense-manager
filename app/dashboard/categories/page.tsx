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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface Category {
    categoryId: number;
    categoryName: string;
    logoPath: string | null;
    isExpense: boolean;
    isIncome: boolean;
    isActive: boolean;
    description: string | null;
    sequence: number | null;
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        categoryName: "",
        logoPath: "",
        isExpense: true,
        isIncome: false,
        isActive: true,
        description: "",
        sequence: "",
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
            const res = await fetch(`/api/categories?userId=${userId}`);
            if (res.ok) setCategories(await res.json());
        } catch (error) {
            console.error("Error fetching categories:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const payload = {
            categoryName: formData.categoryName,
            logoPath: formData.logoPath || null,
            isExpense: formData.isExpense,
            isIncome: formData.isIncome,
            isActive: formData.isActive,
            description: formData.description || null,
            sequence: formData.sequence ? parseFloat(formData.sequence) : null,
            userId,
        };

        try {
            const url = editingId ? `/api/categories/${editingId}` : "/api/categories";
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
            console.error("Error saving category:", error);
        }
    };

    const handleEdit = (category: Category) => {
        setEditingId(category.categoryId);
        setFormData({
            categoryName: category.categoryName,
            logoPath: category.logoPath || "",
            isExpense: category.isExpense,
            isIncome: category.isIncome,
            isActive: category.isActive,
            description: category.description || "",
            sequence: category.sequence ? String(category.sequence) : "",
        });
        setIsOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this category?")) return;
        
        try {
            const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
            if (res.ok) fetchData();
        } catch (error) {
            console.error("Error deleting category:", error);
        }
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            categoryName: "",
            logoPath: "",
            isExpense: true,
            isIncome: false,
            isActive: true,
            description: "",
            sequence: "",
        });
    };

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
                <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-emerald-600 hover:bg-emerald-700">
                            <Plus className="h-4 w-4 mr-2" /> Add Category
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>{editingId ? "Edit Category" : "Add New Category"}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label>Category Name *</Label>
                                <Input
                                    value={formData.categoryName}
                                    onChange={(e) => setFormData({ ...formData, categoryName: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <Label>Logo Path</Label>
                                <Input
                                    value={formData.logoPath}
                                    onChange={(e) => setFormData({ ...formData, logoPath: e.target.value })}
                                    placeholder="Optional URL or path"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isExpense"
                                        checked={formData.isExpense}
                                        onChange={(e) => setFormData({ ...formData, isExpense: e.target.checked })}
                                        className="h-4 w-4"
                                    />
                                    <Label htmlFor="isExpense">For Expenses</Label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isIncome"
                                        checked={formData.isIncome}
                                        onChange={(e) => setFormData({ ...formData, isIncome: e.target.checked })}
                                        className="h-4 w-4"
                                    />
                                    <Label htmlFor="isIncome">For Income</Label>
                                </div>
                            </div>

                            <div>
                                <Label>Sequence</Label>
                                <Input
                                    type="number"
                                    value={formData.sequence}
                                    onChange={(e) => setFormData({ ...formData, sequence: e.target.value })}
                                    placeholder="Display order"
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

                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={formData.isActive}
                                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                    className="h-4 w-4"
                                />
                                <Label htmlFor="isActive">Active</Label>
                            </div>

                            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                                {editingId ? "Update Category" : "Add Category"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Categories</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Sequence</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                                        No categories found. Add your first category!
                                    </TableCell>
                                </TableRow>
                            ) : (
                                categories.map((category) => (
                                    <TableRow key={category.categoryId}>
                                        <TableCell className="font-medium">{category.categoryName}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-1">
                                                {category.isExpense && <Badge variant="destructive">Expense</Badge>}
                                                {category.isIncome && <Badge className="bg-green-600">Income</Badge>}
                                            </div>
                                        </TableCell>
                                        <TableCell>{category.sequence || "-"}</TableCell>
                                        <TableCell>
                                            <Badge variant={category.isActive ? "default" : "secondary"}>
                                                {category.isActive ? "Active" : "Inactive"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(category)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(category.categoryId)}>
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
