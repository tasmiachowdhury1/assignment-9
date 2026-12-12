
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Users, RefreshCw, ShieldCheck } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type User = {
    _id?: string;
    id?: string;
    name: string;
    email: string;
    role: "customer" | "technician" | "admin";
    createdAt?: string;
};

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [currentEmail, setCurrentEmail] = useState<string | null>(null);

    const getToken = async () => {
        const result = await authClient.token();
        return result.data?.token;
    };

    // The signed-in admin's own email - their role select stays locked.
    useEffect(() => {
        let isMounted = true;

        authClient.getSession().then((result) => {
            if (!isMounted) return;
            setCurrentEmail(result.data?.user?.email || null);
        });

        return () => {
            isMounted = false;
        };
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const token = await getToken();

            if (!token) {
                toast.error("Please log in again.");
                return;
            }

            const response = await fetch(`${API_URL}/api/admin/users`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to load users.");
            }

            setUsers(result.data || []);
        } catch (error) {
            console.error(error);
            toast.error(
                error instanceof Error ? error.message : "Could not load users."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRoleChange = async (userId: string, role: User["role"]) => {
        try {
            setUpdatingId(userId);

            const token = await getToken();

            if (!token) {
                toast.error("Please log in again.");
                return;
            }

            const response = await fetch(
                `${API_URL}/api/admin/users/${userId}/role`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ role }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not update user role.");
            }

            toast.success("User role updated successfully!");

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    (user._id || user.id) === userId ? { ...user, role } : user
                )
            );
        } catch (error) {
            console.error(error);
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-4 md:p-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-purple-600">
                            <Users size={22} />
                            <span className="font-semibold">Admin Panel</span>
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900">
                            Manage Users
                        </h1>

                        <p className="mt-2 text-gray-500">
                            View users and manage their account roles.
                        </p>
                    </div>

                    <button
                        onClick={fetchUsers}
                        disabled={loading}
                        className="cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:opacity-60"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>
                </div>

                {/* Total Users */}
                <div className="mb-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500">Total Users</p>
                    <h2 className="mt-2 text-3xl font-bold text-purple-700">
                        {users.length}
                    </h2>
                </div>

                {/* Users Table */}
                <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-5">
                        <h2 className="text-lg font-bold text-gray-800">
                            All Registered Users
                        </h2>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-16">
                            <div className="h-9 w-9 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
                        </div>
                    ) : users.length === 0 ? (
                        <div className="py-16 text-center text-gray-500">
                            No users found.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[650px] text-left">
                                <thead className="bg-purple-50 text-sm text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">User</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Role</th>
                                        <th className="px-6 py-4">Joined</th>
                                        <th className="px-6 py-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map((user) => {
                                        const userId = user._id || user.id || "";

                                        return (
                                            <tr
                                                key={userId}
                                                className="border-t border-gray-100 transition hover:bg-purple-50/40"
                                            >
                                                <td className="px-6 py-4 font-semibold text-gray-800">
                                                    {user.name || "Unnamed User"}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {user.email}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold capitalize text-purple-700">
                                                        {user.role === "admin" && (
                                                            <ShieldCheck size={13} />
                                                        )}
                                                        {user.role}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {user.createdAt
                                                        ? new Date(user.createdAt).toLocaleDateString()
                                                        : "N/A"}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <select
                                                        value={user.role}
                                                        disabled={
                                                            updatingId === userId ||
                                                            (!!currentEmail &&
                                                                user.email.toLowerCase() ===
                                                                    currentEmail.toLowerCase())
                                                        }
                                                        onChange={(e) =>
                                                            handleRoleChange(
                                                                userId,
                                                                e.target.value as User["role"]
                                                            )
                                                        }
                                                        className="rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm outline-none focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        <option value="customer">Customer</option>
                                                        <option value="technician">Technician</option>
                                                        <option value="admin">Admin</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <p className="mt-4 text-sm text-gray-500">
                    Changing a user's role affects their dashboard access. The user may
                    need to log in again for the new role to take effect.
                </p>
            </div>
        </div>
    );
}
