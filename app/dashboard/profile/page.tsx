"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, Camera, Save } from "lucide-react";

interface UserProfile {
    userId: number;
    userName: string;
    emailAddress: string;
    mobileNo: string;
    profileImage: string | null;
}

export default function ProfilePage() {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    const [formData, setFormData] = useState({
        userName: "",
        mobileNo: "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch("/api/auth/session");
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                    setFormData((prev) => ({
                        ...prev,
                        userName: data.user.userName,
                        mobileNo: data.user.mobileNo || "",
                    }));
                }
            } catch (error) {
                console.error("Failed to fetch user:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        try {
            const res = await fetch(`/api/users/${user?.userId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userName: formData.userName,
                    mobileNo: formData.mobileNo,
                }),
            });

            if (res.ok) {
                setMessage({ type: "success", text: "Profile updated successfully!" });
                // Refresh user data
                const sessionRes = await fetch("/api/auth/session");
                if (sessionRes.ok) {
                    const data = await sessionRes.json();
                    setUser(data.user);
                }
            } else {
                throw new Error("Failed to update profile");
            }
        } catch (error) {
            setMessage({ type: "error", text: "Failed to update profile" });
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (formData.newPassword !== formData.confirmPassword) {
            setMessage({ type: "error", text: "Passwords do not match" });
            return;
        }

        if (formData.newPassword.length < 6) {
            setMessage({ type: "error", text: "Password must be at least 6 characters" });
            return;
        }

        setSaving(true);
        setMessage(null);

        try {
            const res = await fetch(`/api/users/${user?.userId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    password: formData.newPassword,
                }),
            });

            if (res.ok) {
                setMessage({ type: "success", text: "Password changed successfully!" });
                setFormData((prev) => ({
                    ...prev,
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                }));
            } else {
                throw new Error("Failed to change password");
            }
        } catch (error) {
            setMessage({ type: "error", text: "Failed to change password" });
        } finally {
            setSaving(false);
        }
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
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
            <h1 className="text-3xl font-bold text-gray-900">Profile</h1>

            {message && (
                <div
                    className={`p-4 rounded-lg ${
                        message.type === "success"
                            ? "bg-green-100 text-green-800 border border-green-200"
                            : "bg-red-100 text-red-800 border border-red-200"
                    }`}
                >
                    {message.text}
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-3">
                {/* Profile Card */}
                <Card className="md:col-span-1">
                    <CardContent className="pt-6">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative">
                                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white font-bold text-3xl shadow-lg">
                                    {user ? getInitials(user.userName) : <User className="h-10 w-10" />}
                                </div>
                                <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-700 transition-colors">
                                    <Camera className="h-4 w-4" />
                                </button>
                            </div>
                            <h2 className="mt-4 text-xl font-semibold text-gray-900">{user?.userName}</h2>
                            <p className="text-gray-500">{user?.emailAddress}</p>
                            
                            <div className="mt-6 w-full space-y-3 text-left">
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Mail className="h-4 w-4" />
                                    <span className="text-sm">{user?.emailAddress}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Phone className="h-4 w-4" />
                                    <span className="text-sm">{user?.mobileNo || "Not set"}</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Edit Profile */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Edit Profile</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <Label>Full Name</Label>
                                    <Input
                                        value={formData.userName}
                                        onChange={(e) =>
                                            setFormData({ ...formData, userName: e.target.value })
                                        }
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <Label>Email</Label>
                                    <Input
                                        value={user?.emailAddress || ""}
                                        disabled
                                        className="bg-gray-100"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                                </div>
                            </div>

                            <div>
                                <Label>Mobile Number</Label>
                                <Input
                                    value={formData.mobileNo}
                                    onChange={(e) =>
                                        setFormData({ ...formData, mobileNo: e.target.value })
                                    }
                                    placeholder="Your mobile number"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="bg-emerald-600 hover:bg-emerald-700"
                                disabled={saving}
                            >
                                <Save className="h-4 w-4 mr-2" />
                                {saving ? "Saving..." : "Save Changes"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Change Password */}
                <Card className="md:col-span-3">
                    <CardHeader>
                        <CardTitle>Change Password</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleChangePassword} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-3">
                                <div>
                                    <Label>Current Password</Label>
                                    <Input
                                        type="password"
                                        value={formData.currentPassword}
                                        onChange={(e) =>
                                            setFormData({ ...formData, currentPassword: e.target.value })
                                        }
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div>
                                    <Label>New Password</Label>
                                    <Input
                                        type="password"
                                        value={formData.newPassword}
                                        onChange={(e) =>
                                            setFormData({ ...formData, newPassword: e.target.value })
                                        }
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div>
                                    <Label>Confirm New Password</Label>
                                    <Input
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={(e) =>
                                            setFormData({ ...formData, confirmPassword: e.target.value })
                                        }
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                variant="outline"
                                disabled={saving || !formData.newPassword}
                            >
                                {saving ? "Changing..." : "Change Password"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
