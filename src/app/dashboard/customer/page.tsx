
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { statusBadgeClass } from "@/lib/status";
import { toast } from "sonner";
import {
    CalendarDays,
    Clock,
    CheckCircle2,
    CreditCard,
    ArrowRight,
    Wrench,
    UserRound,
    ClipboardList,
    History,
    Sparkles,
} from "lucide-react";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell,
} from "recharts";

const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

type Booking = {
    _id: string;
    serviceTitle?: string;
    serviceImage?: string;
    technicianName?: string;
    preferredDate?: string;
    basePrice?: number;
    finalAmount?: number | null;
    status: string;
    paymentStatus?: string;
    createdAt?: string;
};

type Payment = {
    _id: string;
    amount?: number;
    serviceTitle?: string;
    paymentStatus?: string;
};

const quickLinks = [
    {
        title: "Browse Services",
        description: "Find a repair service for your device.",
        href: "/services",
        icon: Wrench,
    },
    {
        title: "My Bookings",
        description: "Track and manage your repair requests.",
        href: "/dashboard/customer/bookings",
        icon: ClipboardList,
    },
    {
        title: "Payment History",
        description: "View your previous transactions.",
        href: "/dashboard/customer/payments",
        icon: History,
    },
    {
        title: "My Profile",
        description: "Manage your personal information.",
        href: "/dashboard/profile",
        icon: UserRound,
    },
];

export default function CustomerDashboard() {
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [bookings, setBookings] = useState<Booking[]>([]);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        let cancelled = false;

        const loadDashboard = async () => {
            try {
                setDataLoading(true);

                const { data: tokenData } = await authClient.token();
                const token = tokenData?.token;

                if (!token) {
                    throw new Error("Authentication token not found.");
                }

                const headers = {
                    Authorization: `Bearer ${token}`,
                };

                const [bookingsResponse, paymentsResponse] =
                    await Promise.all([
                        fetch(`${API_URL}/api/bookings/my`, {
                            headers,
                            cache: "no-store",
                        }),
                        fetch(`${API_URL}/api/payments/my`, {
                            headers,
                            cache: "no-store",
                        }),
                    ]);

                if (!bookingsResponse.ok || !paymentsResponse.ok) {
                    throw new Error("Could not load dashboard information.");
                }

                const bookingsResult = await bookingsResponse.json();
                const paymentsResult = await paymentsResponse.json();

                if (!cancelled) {
                    setBookings(
                        bookingsResult.bookings ||
                        bookingsResult.data ||
                        []
                    );

                    setPayments(paymentsResult.data || []);
                }
            } catch (error) {
                console.error("Customer Dashboard Error:", error);

                if (!cancelled) {
                    toast.error("Could not load your dashboard information.");
                }
            } finally {
                if (!cancelled) {
                    setDataLoading(false);
                }
            }
        };

        loadDashboard();

        return () => {
            cancelled = true;
        };
    }, [user?.id]);

    if (isPending) {
        return (
            <main className="min-h-screen bg-[#faf8ff] px-5 py-16">
                <div className="mx-auto max-w-7xl animate-pulse space-y-6">
                    <div className="h-10 w-72 rounded-xl bg-purple-100" />
                    <div className="h-5 w-96 max-w-full rounded-lg bg-purple-100" />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="h-36 rounded-2xl bg-white"
                            />
                        ))}
                    </div>
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#faf8ff] px-5">
                <div className="max-w-md rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-sm">
                    <UserRound className="mx-auto mb-4 text-purple-600" size={40} />

                    <h1 className="text-2xl font-bold text-[#29213d]">
                        Please Sign In
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Sign in to access your customer dashboard.
                    </p>

                    <Link
                        href="/sign-in"
                        className="mt-6 inline-flex rounded-full bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700"
                    >
                        Sign In
                    </Link>
                </div>
            </main>
        );
    }

    const totalBookings = bookings.length;

    const pendingBookings = bookings.filter(
        (booking) => booking.status === "requested"
    ).length;

    const completedJobs = bookings.filter(
        (booking) => booking.status === "completed"
    ).length;

    const totalPayments = payments.length;

    const stats = [
        {
            title: "Total Bookings",
            value: totalBookings,
            description: "All your repair requests",
            icon: CalendarDays,
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Pending Bookings",
            value: pendingBookings,
            description: "Waiting for technician",
            icon: Clock,
            color: "bg-amber-100 text-amber-600",
        },
        {
            title: "Completed Jobs",
            value: completedJobs,
            description: "Successfully completed",
            icon: CheckCircle2,
            color: "bg-green-100 text-green-600",
        },
        {
            title: "Total Payments",
            value: totalPayments,
            description: "Successful transactions",
            icon: CreditCard,
            color: "bg-blue-100 text-blue-600",
        },
    ];

    const recentBookings = [...bookings]
        .sort(
            (a, b) =>
                new Date(b.createdAt || 0).getTime() -
                new Date(a.createdAt || 0).getTime()
        )
        .slice(0, 3);

    const bookingChartData = [
        {
            name: "Requested",
            count: bookings.filter((b) => b.status === "requested").length,
            color: "#C084FC",
        },
        {
            name: "Accepted",
            count: bookings.filter((b) => b.status === "accepted").length,
            color: "#A855F7",
        },
        {
            name: "In Progress",
            count: bookings.filter((b) => b.status === "in-progress").length,
            color: "#7C3AED",
        },
        {
            name: "Completed",
            count: bookings.filter((b) => b.status === "completed").length,
            color: "#D946EF",
        },
        {
            name: "Cancelled",
            count: bookings.filter(
                (b) => b.status === "cancelled" || b.status === "rejected"
            ).length,
            color: "#EC4899",
        },
    ];

    const getStatusColor = (status: string) => statusBadgeClass(status);

    return (
        <main className="min-h-screen bg-[#faf8ff] px-5 py-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">

                {/* Welcome Section */}
                <section className="relative overflow-hidden rounded-3xl border border-purple-100 bg-white px-7 py-9 shadow-[0_8px_35px_rgba(76,29,149,0.05)] sm:px-10">
                    <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-purple-100/70 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 right-52 h-48 w-48 rounded-full bg-purple-50 blur-3xl" />

                    <div className="relative z-10 flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-1.5 text-sm font-semibold text-purple-700">
                                <Sparkles size={15} />
                                Customer Dashboard
                            </div>

                            <h1 className="text-3xl font-extrabold tracking-tight text-[#29213d] sm:text-4xl">
                                Welcome back, {user.name || "Customer"}!
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                                Manage your repair bookings, track service
                                progress, and keep your devices in good hands.
                            </p>
                        </div>

                        <Link
                            href="/services"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700"
                        >
                            Explore Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>

                {/* Statistics */}
                <section className="mt-10">
                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-[#29213d]">
                            Your Overview
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            A quick look at your repair activity.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-purple-100 bg-white p-6 shadow-[0_4px_20px_rgba(76,29,149,0.04)] transition hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-100/60"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                                            <Icon size={23} />
                                        </div>

                                        <span className="text-3xl font-extrabold text-[#29213d]">
                                            {dataLoading ? "..." : item.value}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-bold text-[#29213d]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Booking Statistics Chart */}
                <section className="mt-10 rounded-3xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-[#29213d]">
                            Booking Statistics
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Overview of your repair booking statuses.
                        </p>
                    </div>

                    {dataLoading ? (
                        <div className="h-[280px] animate-pulse rounded-2xl bg-purple-50" />
                    ) : bookings.length === 0 ? (
                        <div className="flex h-[250px] items-center justify-center text-sm text-gray-500">
                            No booking statistics available yet.
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart
                                data={bookingChartData}
                                margin={{
                                    top: 10,
                                    right: 20,
                                    left: 0,
                                    bottom: 10,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="name"
                                    tick={{
                                        fill: "#6b7280",
                                        fontSize: 12,
                                    }}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    tick={{
                                        fill: "#6b7280",
                                        fontSize: 12,
                                    }}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="count"
                                    name="Bookings"
                                    radius={[8, 8, 0, 0]}
                                >
                                    {bookingChartData.map((item) => (
                                        <Cell
                                            key={item.name}
                                            fill={item.color}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                </section>

                {/* Quick Links */}
                <section className="mt-12">
                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-[#29213d]">
                            Quick Actions
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Everything you need, just one click away.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {quickLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="group rounded-2xl border border-purple-100 bg-white p-6 transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100/60"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <div className="mt-5 flex items-center justify-between gap-2">
                                        <h3 className="font-bold text-[#29213d]">
                                            {item.title}
                                        </h3>

                                        <ArrowRight
                                            size={17}
                                            className="shrink-0 text-purple-500 transition group-hover:translate-x-1"
                                        />
                                    </div>

                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                        {item.description}
                                    </p>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Recent Bookings */}
                <section className="mt-12 rounded-3xl border border-purple-100 bg-white p-6 shadow-[0_4px_20px_rgba(76,29,149,0.04)] sm:p-8">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-bold text-[#29213d]">
                                Recent Bookings
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Keep track of your latest repair requests.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/customer/bookings"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-800"
                        >
                            View All Bookings
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-7 space-y-4">
                        {dataLoading ? (
                            <div className="animate-pulse space-y-4">
                                <div className="h-20 rounded-2xl bg-purple-50" />
                                <div className="h-20 rounded-2xl bg-purple-50" />
                            </div>
                        ) : recentBookings.length > 0 ? (
                            recentBookings.map((booking) => (
                                <div
                                    key={booking._id}
                                    className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-100 bg-[#fcfaff] p-5 sm:flex-row sm:items-center"
                                >
                                    <div className="flex items-center gap-4">
                                        {booking.serviceImage ? (
                                            <img
                                                src={booking.serviceImage}
                                                alt={booking.serviceTitle || "Repair service"}
                                                className="h-16 w-16 rounded-xl object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                                <Wrench size={26} />
                                            </div>
                                        )}

                                        <div>
                                            <h3 className="font-bold text-[#29213d]">
                                                {booking.serviceTitle || "Repair Service"}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                Technician: {booking.technicianName || "Not assigned"}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Preferred date: {booking.preferredDate || "Not specified"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                                        <span
                                            className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusColor(booking.status)}`}
                                        >
                                            {booking.status.replace("-", " ")}
                                        </span>

                                        <span className="font-bold text-[#29213d]">
                                            ${Number(
                                                booking.finalAmount ?? booking.basePrice ?? 0
                                            ).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-purple-200 bg-[#fcfaff] px-5 py-12 text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                                    <CalendarDays size={30} />
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-[#29213d]">
                                    No bookings found
                                </h3>

                                <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                                    Your repair requests will appear here once
                                    you book a service.
                                </p>

                                <Link
                                    href="/services"
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                                >
                                    Book a Repair
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}
