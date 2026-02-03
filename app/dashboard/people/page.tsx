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

interface People {
    peopleId: number;
    peopleCode: string | null;
    peopleName: string;
    email: string;
    mobileNo: string;
    description: string | null;
    isActive: boolean;
}

export default function PeoplePage() {
    const [people, setPeople] = useState<People[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        peopleCode: "",
        peopleName: "",
        email: "",
        mobileNo: "",
        password: "",
        description: "",
        isActive: true,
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
            const res = await fetch(`/api/peoples?userId=${userId}`);
            if (res.ok) setPeople(await res.json());
        } catch (error) {
            console.error("Error fetching people:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const payload = {
            peopleCode: formData.peopleCode || null,
            peopleName: formData.peopleName,
            email: formData.email,
            mobileNo: formData.mobileNo,
            password: formData.password || "default123",
            description: formData.description || null,
            isActive: formData.isActive,
            userId,
        };

        try {
            const url = editingId ? `/api/peoples/${editingId}` : "/api/peoples";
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
            console.error("Error saving people:", error);
        }
    };

    const handleEdit = (person: People) => {
        setEditingId(person.peopleId);
        setFormData({
            peopleCode: person.peopleCode || "",
            peopleName: person.peopleName,
            email: person.email,
            mobileNo: person.mobileNo,
            password: "",
            description: person.description || "",
            isActive: person.isActive,
        });
        setIsOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this person?")) return;
        
        try {
            const res = await fetch(`/api/peoples/${id}`, { method: "DELETE" });
            if (res.ok) fetchData();
        } catch (error) {
            console.error("Error deleting person:", error);
        }
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            peopleCode: "",
            peopleName: "",
            email: "",
            mobileNo: "",
            password: "",
            description: "",
            isActive: true,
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
                <h1 className="text-3xl font-bold text-gray-900">People</h1>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-emerald-600 hover:bg-emerald-700">
                            <Plus className="h-4 w-4 mr-2" /> Add Person
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>{editingId ? "Edit Person" : "Add New Person"}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Name *</Label>
                                    <Input
                                        value={formData.peopleName}
                                        onChange={(e) => setFormData({ ...formData, peopleName: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label>Code</Label>
                                    <Input
                                        value={formData.peopleCode}
                                        onChange={(e) => setFormData({ ...formData, peopleCode: e.target.value })}
                                        placeholder="Optional"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label>Email *</Label>
                                <Input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <Label>Mobile No *</Label>
                                <Input
                                    value={formData.mobileNo}
                                    onChange={(e) => setFormData({ ...formData, mobileNo: e.target.value })}
                                    required
                                />
                            </div>

                            {!editingId && (
                                <div>
                                    <Label>Password</Label>
                                    <Input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="Default: default123"
                                    />
                                </div>
                            )}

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
                                {editingId ? "Update Person" : "Add Person"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All People</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Code</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Mobile</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {people.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center text-gray-500 py-8">
                                        No people found. Add your first person!
                                    </TableCell>
                                </TableRow>
                            ) : (
                                people.map((person) => (
                                    <TableRow key={person.peopleId}>
                                        <TableCell>{person.peopleCode || "-"}</TableCell>
                                        <TableCell className="font-medium">{person.peopleName}</TableCell>
                                        <TableCell>{person.email}</TableCell>
                                        <TableCell>{person.mobileNo}</TableCell>
                                        <TableCell>
                                            <Badge variant={person.isActive ? "default" : "secondary"}>
                                                {person.isActive ? "Active" : "Inactive"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(person)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(person.peopleId)}>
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
