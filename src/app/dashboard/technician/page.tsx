
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    Wrench,
    BadgeCheck,
    ClipboardList,
    PlusCircle,
    ArrowRight,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TechnicianDashboard() {
    const [stats, setStats] = useState({
        totalServices: 0,
        approvedServices: 0,
        pendingRequests: 0,
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const session = await authClient.getSession();

                if (!session.data?.user) return;

                const tokenResult = await authClient.token();
                const token = tokenResult.data?.token;

                if (!token) return;

                const headers = {
                    Authorization: `Bearer ${token}`,
                };

                const [servicesResponse, requestsResponse] = await Promise.all([
                    fetch(`${API_URL}/api/services/mine`, { headers }),
                    fetch(`${API_URL}/api/bookings/technician`, { headers }),
                ]);

                if (!servicesResponse.ok || !requestsResponse.ok) {
                    throw new Error("Could not load dashboard information.");
                }

                const servicesResult = await servicesResponse.json();
                const requestsResult = await requestsResponse.json();

                const services = servicesResult.data || [];
                const requests = requestsResult.data || [];

                setStats({
                    totalServices: services.length,
                    approvedServices: services.filter(
                        (service: any) => service.approvalStatus === "approved"
                    ).length,
                    pendingRequests: requests.filter(
                        (booking: any) => booking.status === "requested"
                    ).length,
                });
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const cards = [
        {
            title: "Total Services",
            value: stats.totalServices,
            icon: Wrench,
            color: "bg-purple-100 text-purple-700",
        },
        {
            title: "Approved Services",
            value: stats.approvedServices,
            icon: BadgeCheck,
            color: "bg-green-100 text-green-700",
        },
        {
            title: "Pending Requests",
            value: stats.pendingRequests,
            icon: ClipboardList,
            color: "bg-pink-100 text-pink-700",
        },
    ];

    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-sm font-semibold text-purple-600">
                        TECHNICIAN PANEL
                    </p>
                    <h2 className="text-3xl font-extrabold text-gray-900">
                        Dashboard Overview
                    </h2>
                    <p className="mt-2 text-gray-500">
                        Manage your repair services and customer requests.
                    </p>
                </div>

                <Link
                    href="/dashboard/technician/add-service"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                >
                    <PlusCircle size={19} />
                    Add New Service
                </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        {card.title}
                                    </p>

                                    <h3 className="mt-3 text-4xl font-extrabold text-gray-900">
                                        {loading ? "—" : card.value}
                                    </h3>
                                </div>

                                <div className={`rounded-2xl p-4 ${card.color}`}>
                                    <Icon size={27} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
                <h3 className="text-xl font-bold text-gray-900">
                    Manage Your Work
                </h3>
                <p className="mt-2 text-gray-500">
                    Quickly access your services and incoming repair requests.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <Link
                        href="/dashboard/technician/my-services"
                        className="group flex items-center justify-between rounded-xl border border-purple-100 p-5 transition hover:border-purple-400 hover:bg-purple-50"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                                <Wrench size={23} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">My Services</h4>
                                <p className="mt-1 text-sm text-gray-500">
                                    View and manage your listings.
                                </p>
                            </div>
                        </div>
                        <ArrowRight className="text-purple-500 transition group-hover:translate-x-1" />
                    </Link>

                    <Link
                        href="/dashboard/technician/requests"
                        className="group flex items-center justify-between rounded-xl border border-pink-100 p-5 transition hover:border-pink-400 hover:bg-pink-50"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-pink-100 p-3 text-pink-600">
                                <ClipboardList size={23} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">Manage Requests</h4>
                                <p className="mt-1 text-sm text-gray-500">
                                    Review and update repair jobs.
                                </p>
                            </div>
                        </div>
                        <ArrowRight className="text-pink-500 transition group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
