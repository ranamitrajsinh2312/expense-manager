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
import { Plus, Pencil, Trash2, Calendar } from "lucide-react";

interface Project {
    projectId: number;
    projectName: string;
    projectLogo: string | null;
    projectStartDate: string | null;
    projectEndDate: string | null;
    projectDetail: string | null;
    description: string | null;
    isActive: boolean;
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        projectName: "",
        projectLogo: "",
        projectStartDate: "",
        projectEndDate: "",
        projectDetail: "",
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
            const res = await fetch(`/api/projects?userId=${userId}`);
            if (res.ok) setProjects(await res.json());
        } catch (error) {
            console.error("Error fetching projects:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const payload = {
            projectName: formData.projectName,
            projectLogo: formData.projectLogo || null,
            projectStartDate: formData.projectStartDate ? new Date(formData.projectStartDate).toISOString() : null,
            projectEndDate: formData.projectEndDate ? new Date(formData.projectEndDate).toISOString() : null,
            projectDetail: formData.projectDetail || null,
            description: formData.description || null,
            isActive: formData.isActive,
            userId,
        };

        try {
            const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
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
            console.error("Error saving project:", error);
        }
    };

    const handleEdit = (project: Project) => {
        setEditingId(project.projectId);
        setFormData({
            projectName: project.projectName,
            projectLogo: project.projectLogo || "",
            projectStartDate: project.projectStartDate ? new Date(project.projectStartDate).toISOString().split("T")[0] : "",
            projectEndDate: project.projectEndDate ? new Date(project.projectEndDate).toISOString().split("T")[0] : "",
            projectDetail: project.projectDetail || "",
            description: project.description || "",
            isActive: project.isActive,
        });
        setIsOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this project?")) return;
        
        try {
            const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
            if (res.ok) fetchData();
        } catch (error) {
            console.error("Error deleting project:", error);
        }
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            projectName: "",
            projectLogo: "",
            projectStartDate: "",
            projectEndDate: "",
            projectDetail: "",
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
                <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
                <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) resetForm(); }}>
                    <DialogTrigger asChild>
                        <Button className="bg-emerald-600 hover:bg-emerald-700">
                            <Plus className="h-4 w-4 mr-2" /> Add Project
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>{editingId ? "Edit Project" : "Add New Project"}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label>Project Name *</Label>
                                <Input
                                    value={formData.projectName}
                                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <Label>Project Logo URL</Label>
                                <Input
                                    value={formData.projectLogo}
                                    onChange={(e) => setFormData({ ...formData, projectLogo: e.target.value })}
                                    placeholder="Optional URL"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Start Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.projectStartDate}
                                        onChange={(e) => setFormData({ ...formData, projectStartDate: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <Label>End Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.projectEndDate}
                                        onChange={(e) => setFormData({ ...formData, projectEndDate: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <Label>Project Detail</Label>
                                <Textarea
                                    value={formData.projectDetail}
                                    onChange={(e) => setFormData({ ...formData, projectDetail: e.target.value })}
                                    placeholder="Project details..."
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
                                {editingId ? "Update Project" : "Add Project"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Projects</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Duration</TableHead>
                                <TableHead>Detail</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {projects.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                                        No projects found. Add your first project!
                                    </TableCell>
                                </TableRow>
                            ) : (
                                projects.map((project) => (
                                    <TableRow key={project.projectId}>
                                        <TableCell className="font-medium">{project.projectName}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Calendar className="h-4 w-4" />
                                                {project.projectStartDate 
                                                    ? new Date(project.projectStartDate).toLocaleDateString() 
                                                    : "N/A"}
                                                {" - "}
                                                {project.projectEndDate 
                                                    ? new Date(project.projectEndDate).toLocaleDateString() 
                                                    : "Ongoing"}
                                            </div>
                                        </TableCell>
                                        <TableCell className="max-w-xs truncate">{project.projectDetail || "-"}</TableCell>
                                        <TableCell>
                                            <Badge variant={project.isActive ? "default" : "secondary"}>
                                                {project.isActive ? "Active" : "Inactive"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(project)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(project.projectId)}>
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
