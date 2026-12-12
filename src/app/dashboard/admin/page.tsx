
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Users,
    Wrench,
    CalendarCheck,
    Wallet,
    ArrowUpRight,
    ShieldCheck,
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
    PieChart,
    Pie,
    Legend,
} from "recharts";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Stats = {
    totalUsers: number;
    totalTechnicians: number;
    pendingServices: number;
};

const managementItems = [
    {
        title: "Manage Users",
        description: "View users and manage their roles.",
        href: "/dashboard/admin/users",
        icon: Users,
    },
    {
        title: "Manage Services",
        description: "Review, approve, and reject services.",
        href: "/dashboard/admin/services",
        icon: Wrench,
    },
    {
        title: "Manage Bookings",
        description: "Monitor all customer bookings.",
        href: "/dashboard/admin/bookings",
        icon: CalendarCheck,
    },
    {
        title: "Manage Transactions",
        description: "View payment records and transactions.",
        href: "/dashboard/admin/transactions",
        icon: Wallet,
    },
];

const colors = ["#C084FC", "#A855F7", "#7C3AED", "#D946EF", "#EC4899"];

const normalizeStatus = (status: string) =>
    (status || "").toLowerCase().replace(/[_\s]/g, "-");

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats>({
        totalUsers: 0,
        totalTechnicians: 0,
        pendingServices: 0,
    });

    const [users, setUsers] = useState<any[]>([]);
    const [services, setServices] = useState<any[]>([]);
    const [bookings, setBookings] = useState<any[]>([]);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data: tokenData } = await authClient.token();
                const token = tokenData?.token;

                if (!token) {
                    toast.error("Please log in again.");
                    return;
                }

                const headers = {
                    Authorization: `Bearer ${token}`,
                };

                const [usersRes, servicesRes, bookingsRes, paymentsRes] =
                    await Promise.all([
                        fetch(`${API_URL}/api/admin/users`, { headers }),
                        fetch(`${API_URL}/api/admin/services`, { headers }),
                        fetch(`${API_URL}/api/admin/bookings`, { headers }),
                        fetch(`${API_URL}/api/admin/payments`, { headers }),
                    ]);

                const responses = [
                    usersRes,
                    servicesRes,
                    bookingsRes,
                    paymentsRes,
                ];

                if (responses.some((res) => !res.ok)) {
                    throw new Error("Could not load dashboard statistics.");
                }

                const [
                    usersResult,
                    servicesResult,
                    bookingsResult,
                    paymentsResult,
                ] = await Promise.all(responses.map((res) => res.json()));

                const userList = usersResult.data || [];
                const serviceList = servicesResult.data || [];
                const bookingList =
                    bookingsResult.data || bookingsResult.bookings || [];
                const paymentList = paymentsResult.data || [];

                const revenue = paymentList.reduce(
                    (total: number, payment: { amount?: number }) =>
                        total + Number(payment.amount || 0),
                    0
                );

                setUsers(userList);
                setServices(serviceList);
                setBookings(bookingList);
                setTotalRevenue(revenue);

                setStats({
                    totalUsers: userList.length,
                    totalTechnicians: userList.filter(
                        (user: { role?: string }) => user.role === "technician"
                    ).length,
                    pendingServices: serviceList.filter(
                        (service: { approvalStatus?: string }) =>
                            service.approvalStatus === "pending"
                    ).length,
                });
            } catch (error) {
                console.error(error);
                toast.error("Could not load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    // User Overview
    const userChartData = [
        {
            name: "Customers",
            value: users.filter((user) => user.role === "customer").length,
        },
        {
            name: "Technicians",
            value: users.filter((user) => user.role === "technician").length,
        },
        {
            name: "Admins",
            value: users.filter((user) => user.role === "admin").length,
        },
    ];

    // Service Overview
    const serviceChartData = [
        {
            name: "Approved",
            count: services.filter(
                (service) => service.approvalStatus === "approved"
            ).length,
        },
        {
            name: "Pending",
            count: services.filter(
                (service) => service.approvalStatus === "pending"
            ).length,
        },
        {
            name: "Rejected",
            count: services.filter(
                (service) => service.approvalStatus === "rejected"
            ).length,
        },
    ];

    // Booking Overview
    const bookingChartData = [
        {
            name: "Requested",
            count: bookings.filter(
                (booking) => normalizeStatus(booking.status) === "requested"
            ).length,
        },
        {
            name: "Accepted",
            count: bookings.filter(
                (booking) => normalizeStatus(booking.status) === "accepted"
            ).length,
        },
        {
            name: "In Progress",
            count: bookings.filter(
                (booking) => normalizeStatus(booking.status) === "in-progress"
            ).length,
        },
        {
            name: "Completed",
            count: bookings.filter(
                (booking) => normalizeStatus(booking.status) === "completed"
            ).length,
        },
        {
            name: "Cancelled/Rejected",
            count: bookings.filter((booking) =>
                ["cancelled", "canceled", "rejected"].includes(
                    normalizeStatus(booking.status)
                )
            ).length,
        },
    ];

    // Revenue Overview
    const revenueChartData = [
        {
            name: "Paid Revenue",
            amount: totalRevenue,
        },
    ];

    // Required Admin Statistics
    const statCards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            icon: Users,
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Total Technicians",
            value: stats.totalTechnicians,
            icon: Wrench,
            color: "bg-pink-100 text-pink-600",
        },
        {
            title: "Pending Services",
            value: stats.pendingServices,
            icon: ShieldCheck,
            color: "bg-indigo-100 text-indigo-600",
        },
    ];

    return (
        <main className="min-h-screen bg-[#faf7ff] p-5 md:p-8">
            <div className="mx-auto max-w-7xl space-y-8">

                {/* Heading */}
                <div>
                    <div className="mb-3 flex items-center gap-2 text-purple-600">
                        <ShieldCheck size={22} />
                        <span className="text-sm font-semibold">
                            Administrator Panel
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                        Admin Overview
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Monitor and manage your FixMate platform from one place.
                    </p>
                </div>

                {/* Statistics */}
                <section>
                    <h2 className="mb-4 text-xl font-bold text-gray-800">
                        Platform Statistics
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {statCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.title}
                                    className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className={`rounded-xl p-3 ${card.color}`}>
                                            <Icon size={24} />
                                        </div>

                                        <ArrowUpRight
                                            size={20}
                                            className="text-gray-400"
                                        />
                                    </div>

                                    <p className="mt-5 text-sm font-medium text-gray-500">
                                        {card.title}
                                    </p>

                                    <h3 className="mt-1 text-3xl font-bold text-gray-900">
                                        {loading ? "..." : card.value}
                                    </h3>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Charts */}
                <section>
                    <h2 className="mb-4 text-xl font-bold text-gray-800">
                        Platform Analytics
                    </h2>

                    <div className="grid gap-6 lg:grid-cols-2">

                        {/* User Overview */}
                        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                User Overview
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Distribution of platform users by role.
                            </p>

                            {loading ? (
                                <div className="flex h-72 items-center justify-center text-gray-400">
                                    Loading chart...
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height={280}>
                                    <PieChart>
                                        <Pie
                                            data={userChartData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={90}
                                            innerRadius={48}
                                            paddingAngle={4}
                                            label
                                        >
                                            {userChartData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={colors[index]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        {/* Service Overview */}
                        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Service Overview
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Monitor service approval statuses.
                            </p>

                            {loading ? (
                                <div className="flex h-72 items-center justify-center text-gray-400">
                                    Loading chart...
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={serviceChartData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#F3E8FF"
                                        />
                                        <XAxis dataKey="name" />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />
                                        <Bar
                                            dataKey="count"
                                            name="Services"
                                            radius={[8, 8, 0, 0]}
                                        >
                                            {serviceChartData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={colors[index]}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        {/* Booking Overview */}
                        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Booking Overview
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Track customer booking progress.
                            </p>

                            {loading ? (
                                <div className="flex h-72 items-center justify-center text-gray-400">
                                    Loading chart...
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart
                                        data={bookingChartData}
                                        margin={{ bottom: 25 }}
                                    >
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#F3E8FF"
                                        />
                                        <XAxis
                                            dataKey="name"
                                            angle={-15}
                                            textAnchor="end"
                                            interval={0}
                                            height={65}
                                            tick={{ fontSize: 10 }}
                                        />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />
                                        <Bar
                                            dataKey="count"
                                            name="Bookings"
                                            radius={[8, 8, 0, 0]}
                                        >
                                            {bookingChartData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={colors[index]}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        {/* Revenue Overview */}
                        <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Revenue Overview
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Total revenue from successful payments.
                            </p>

                            {loading ? (
                                <div className="flex h-72 items-center justify-center text-gray-400">
                                    Loading chart...
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={revenueChartData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#F3E8FF"
                                        />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip
                                            formatter={(value) => [
                                                `$${Number(value).toFixed(2)}`,
                                                "Revenue",
                                            ]}
                                        />
                                        <Bar
                                            dataKey="amount"
                                            name="Revenue"
                                            fill="#D946EF"
                                            radius={[8, 8, 0, 0]}
                                            barSize={75}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>
                </section>

                {/* Management */}
                <section>
                    <h2 className="mb-4 text-xl font-bold text-gray-800">
                        Management
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                        {managementItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="group flex items-center justify-between rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:border-purple-300 hover:shadow-md"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="rounded-xl bg-purple-100 p-3 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                                            <Icon size={25} />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-gray-900">
                                                {item.title}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                    <ArrowUpRight
                                        size={21}
                                        className="text-gray-400 transition group-hover:text-purple-600"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                </section>
            </div>
        </main>
    );
}
