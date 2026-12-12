
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
    CreditCard,
    Loader2,
    Receipt,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Payment = {
    _id: string;
    customerEmail?: string;
    amount?: number;
    currency?: string;
    status?: string;
    paymentStatus?: string;
    transactionId?: string;
    createdAt?: string;
};

export default function AdminTransactionsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPayments = async () => {
            try {
                const { data: tokenData } = await authClient.token();
                const token = tokenData?.token;

                if (!token) {
                    toast.error("Please log in again.");
                    return;
                }

                const response = await fetch(`${API_URL}/api/admin/payments`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to load payments");
                }

                setPayments(result.data || []);
            } catch (error) {
                console.error("Payments error:", error);
                toast.error("Could not load transactions.");
            } finally {
                setLoading(false);
            }
        };

        fetchPayments();
    }, []);

    const getStatusStyle = (status = "") => {
        switch (status.toLowerCase()) {
            case "paid":
            case "succeeded":
            case "completed":
                return "bg-green-100 text-green-700";
            case "failed":
                return "bg-red-100 text-red-700";
            case "pending":
                return "bg-yellow-100 text-yellow-700";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const totalRevenue = payments.reduce(
        (total, payment) => total + Number(payment.amount || 0),
        0
    );

    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm font-semibold text-purple-600">
                    ADMIN MANAGEMENT
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                    Manage Transactions
                </h1>
                <p className="mt-2 text-gray-500">
                    Monitor customer payments and platform revenue.
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Transactions</p>
                        <CreditCard className="text-purple-600" size={24} />
                    </div>
                    <h2 className="mt-3 text-3xl font-bold text-gray-900">
                        {payments.length}
                    </h2>
                </div>

                <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Revenue</p>
                        <Receipt className="text-purple-600" size={24} />
                    </div>
                    <h2 className="mt-3 text-3xl font-bold text-gray-900">
                        ${totalRevenue.toFixed(2)}
                    </h2>
                </div>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                        All Transactions
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        {payments.length} transactions found
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <Loader2 className="animate-spin text-purple-600" size={32} />
                    </div>
                ) : payments.length === 0 ? (
                    <div className="py-16 text-center">
                        <Receipt className="mx-auto mb-3 text-gray-300" size={42} />
                        <p className="font-semibold text-gray-700">
                            No transactions yet
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Successful customer payments will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left">
                            <thead>
                                <tr className="border-b border-gray-100 text-sm text-gray-500">
                                    <th className="px-4 py-4">Customer</th>
                                    <th className="px-4 py-4">Transaction ID</th>
                                    <th className="px-4 py-4">Date</th>
                                    <th className="px-4 py-4">Amount</th>
                                    <th className="px-4 py-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {payments.map((payment) => {
                                    const status =
                                        payment.status || payment.paymentStatus || "unknown";

                                    return (
                                        <tr
                                            key={payment._id}
                                            className="border-b border-gray-50 text-sm last:border-0 hover:bg-purple-50/40"
                                        >
                                            <td className="px-4 py-4 font-medium text-gray-800">
                                                {payment.customerEmail || "Customer"}
                                            </td>

                                            <td className="px-4 py-4 text-gray-600">
                                                {payment.transactionId || payment._id}
                                            </td>

                                            <td className="px-4 py-4 text-gray-600">
                                                {payment.createdAt
                                                    ? new Date(payment.createdAt).toLocaleDateString()
                                                    : "—"}
                                            </td>

                                            <td className="px-4 py-4 font-semibold text-gray-800">
                                                {payment.currency?.toUpperCase() || "USD"}{" "}
                                                {Number(payment.amount || 0).toFixed(2)}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(status)}`}
                                                >
                                                    {status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
