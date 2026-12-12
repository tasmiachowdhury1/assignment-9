
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    CreditCard,
    Receipt,
    CheckCircle2,
    Loader2,
    History,
    ShieldCheck,
    CalendarDays,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/auth-helpers";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Payment {
    _id: string;
    bookingId: string;
    serviceTitle: string;
    customerName?: string;
    customerEmail: string;
    technicianName?: string;
    technicianEmail?: string;
    amount: number;
    currency?: string;
    transactionId?: string;
    stripeSessionId?: string;
    paymentStatus: string;
    paidAt: string;
}

export default function CustomerPaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchPayments = async () => {
            try {
                if (!API_URL) {
                    throw new Error("API URL is not configured.");
                }

                const sessionResult = await authClient.getSession();

                if (!sessionResult.data?.user) {
                    toast.error("Please sign in to continue.");
                    window.location.href = "/sign-in";
                    return;
                }

                if (sessionResult.data.user.role !== "customer") {
                    toast.error("Only customers can access this page.");
                    window.location.href = getDashboardPath(
                        sessionResult.data.user.role ?? undefined
                    );
                    return;
                }

                const tokenResult = await authClient.token();

                if (
                    tokenResult.error ||
                    !tokenResult.data?.token
                ) {
                    throw new Error(
                        "Unable to verify your account. Please sign in again."
                    );
                }

                const response = await fetch(
                    `${API_URL.replace(/\/$/, "")}/api/payments/my`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${tokenResult.data.token}`,
                            Accept: "application/json",
                        },
                        cache: "no-store",
                    }
                );

                const contentType = response.headers.get("content-type");

                if (!contentType?.includes("application/json")) {
                    throw new Error(
                        "The payments API did not return JSON. Check your backend route and API URL."
                    );
                }

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to load payment history."
                    );
                }

                if (isMounted) {
                    setPayments(result.data || []);
                }
            } catch (error) {
                console.error("Payment History Error:", error);

                if (isMounted) {
                    toast.error(
                        error instanceof Error
                            ? error.message
                            : "Something went wrong while loading payments."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchPayments();

        return () => {
            isMounted = false;
        };
    }, []);

    const totalPaid = payments.reduce(
        (total, payment) =>
            total + (Number(payment.amount) || 0),
        0
    );

    const formatDate = (date: string) => {
        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not available";
        }

        return parsedDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const formatAmount = (amount: number) => {
        return `$${Number(amount || 0).toFixed(2)}`;
    };

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf8ff]">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-10 w-10 animate-spin text-purple-600" />
                    <p className="text-sm text-gray-500">
                        Loading payment history...
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#faf8ff] px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/dashboard/customer"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-800"
                    >
                        <ArrowLeft size={17} />
                        Back to Dashboard
                    </Link>

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-purple-600">
                                Customer Dashboard
                            </p>

                            <h1 className="text-3xl font-black text-[#29213d] sm:text-4xl">
                                Payment History
                            </h1>

                            <p className="mt-2 text-sm text-gray-500 sm:text-base">
                                View and track all your completed payments.
                            </p>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                            <CreditCard size={25} />
                        </div>
                    </div>
                </div>

                {/* Statistics */}
                <div className="mb-8 grid gap-5 sm:grid-cols-2">

                    {/* Total Payments */}
                    <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:shadow-lg hover:shadow-purple-100/50">
                        <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-500">
                                Total Payments
                            </p>

                            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                                <Receipt size={21} />
                            </div>
                        </div>

                        <h2 className="text-3xl font-black text-[#29213d]">
                            {payments.length}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Successful transactions
                        </p>
                    </div>

                    {/* Total Amount */}
                    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:shadow-lg hover:shadow-emerald-100/50">
                        <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-semibold text-gray-500">
                                Total Amount Paid
                            </p>

                            <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
                                <CreditCard size={21} />
                            </div>
                        </div>

                        <h2 className="text-3xl font-black text-[#29213d]">
                            {formatAmount(totalPaid)}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Across all completed payments
                        </p>
                    </div>
                </div>

                {/* Payment History */}
                <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">

                    {/* Section Header */}
                    <div className="border-b border-purple-50 px-6 py-5">
                        <div className="flex items-center gap-3">
                            <History
                                className="text-purple-600"
                                size={21}
                            />

                            <h2 className="text-lg font-extrabold text-[#29213d]">
                                Recent Transactions
                            </h2>
                        </div>
                    </div>

                    {/* Empty State */}
                    {payments.length === 0 ? (
                        <div className="flex flex-col items-center px-6 py-16 text-center">

                            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                                <Receipt size={30} />
                            </div>

                            <h3 className="text-xl font-black text-[#29213d]">
                                No payments yet
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-7 text-gray-500">
                                Your successful payments will appear here
                                after you complete a payment for a repair
                                service.
                            </p>

                            <Link
                                href="/dashboard/customer/bookings"
                                className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-purple-700"
                            >
                                View My Bookings

                                <ArrowRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left">
                                    <thead className="bg-purple-50 text-sm text-gray-600">
                                        <tr>
                                            <th className="px-6 py-4 font-bold">
                                                Service
                                            </th>

                                            <th className="px-6 py-4 font-bold">
                                                Technician
                                            </th>

                                            <th className="px-6 py-4 font-bold">
                                                Amount
                                            </th>

                                            <th className="px-6 py-4 font-bold">
                                                Transaction ID
                                            </th>

                                            <th className="px-6 py-4 font-bold">
                                                Payment Date
                                            </th>

                                            <th className="px-6 py-4 font-bold">
                                                Status
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {payments.map((payment) => (
                                            <tr
                                                key={payment._id}
                                                className="transition hover:bg-purple-50/50"
                                            >
                                                <td className="px-6 py-5">
                                                    <p className="font-bold text-gray-900">
                                                        {payment.serviceTitle || "Repair Service"}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-5 text-sm text-gray-600">
                                                    {payment.technicianName || "Not assigned"}
                                                </td>

                                                <td className="px-6 py-5 font-extrabold text-purple-700">
                                                    {formatAmount(payment.amount)}
                                                </td>

                                                <td className="max-w-[180px] truncate px-6 py-5 font-mono text-xs text-gray-500">
                                                    {payment.transactionId || "N/A"}
                                                </td>

                                                <td className="px-6 py-5 text-sm text-gray-600">
                                                    {formatDate(payment.paidAt)}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
                                                        <CheckCircle2 size={14} />
                                                        Paid
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="grid gap-4 p-4 md:hidden">
                                {payments.map((payment) => (
                                    <article
                                        key={payment._id}
                                        className="rounded-2xl border border-purple-100 p-5"
                                    >
                                        <div className="mb-4 flex items-start justify-between gap-3">
                                            <div>
                                                <h3 className="font-extrabold text-[#29213d]">
                                                    {payment.serviceTitle || "Repair Service"}
                                                </h3>

                                                <p className="mt-1 text-sm text-gray-500">
                                                    {payment.technicianName || "Not assigned"}
                                                </p>
                                            </div>

                                            <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
                                                Paid
                                            </span>
                                        </div>

                                        <div className="space-y-3 border-t border-purple-50 pt-4 text-sm">
                                            <div className="flex justify-between gap-3">
                                                <span className="text-gray-500">
                                                    Amount
                                                </span>

                                                <span className="font-extrabold text-purple-700">
                                                    {formatAmount(payment.amount)}
                                                </span>
                                            </div>

                                            <div className="flex justify-between gap-3">
                                                <span className="text-gray-500">
                                                    Date
                                                </span>

                                                <span className="font-medium text-gray-700">
                                                    {formatDate(payment.paidAt)}
                                                </span>
                                            </div>

                                            <div>
                                                <p className="mb-1 text-gray-500">
                                                    Transaction ID
                                                </p>

                                                <p className="break-all font-mono text-xs text-gray-600">
                                                    {payment.transactionId || "N/A"}
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Bottom Link */}
                <div className="mt-6 text-center">
                    <Link
                        href="/dashboard/customer/bookings"
                        className="inline-flex items-center gap-2 text-sm font-bold text-purple-600 transition hover:text-purple-800"
                    >
                        View My Bookings
                        <ArrowRight size={16} />
                    </Link>
                </div>

                {/* Security Note */}
                <div className="mt-8 flex items-center justify-center gap-2 text-center">
                    <ShieldCheck
                        size={16}
                        className="shrink-0 text-emerald-500"
                    />

                    <p className="text-xs text-gray-400">
                        Your payment information is securely managed by FixMate.
                    </p>
                </div>
            </div>
        </main>
    );
}
