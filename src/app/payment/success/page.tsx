"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    CheckCircle2,
    Loader2,
    Receipt,
    ShieldCheck,
    Wrench,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type VerifiedPayment = {
    amount: number;
    currency?: string;
    serviceTitle?: string;
    transactionId?: string;
    paidAt?: string;
};

export default function PaymentSuccessPage() {
    const [state, setState] = useState<
        | { status: "loading" }
        | { status: "done"; payment: VerifiedPayment }
        | { status: "failed"; message: string }
    >({ status: "loading" });

    useEffect(() => {
        let isMounted = true;

        const verify = async () => {
            try {
                const sessionId = new URLSearchParams(
                    window.location.search
                ).get("session_id");

                if (!sessionId) {
                    setState({
                        status: "failed",
                        message: "We could not find your payment reference.",
                    });
                    return;
                }

                if (!API_URL) {
                    throw new Error("API URL is not configured.");
                }

                const tokenResult = await authClient.token();

                if (tokenResult.error || !tokenResult.data?.token) {
                    setState({
                        status: "failed",
                        message: "Please sign in again to confirm your payment.",
                    });
                    return;
                }

                const response = await fetch(
                    `${API_URL}/api/payments/verify?session_id=${encodeURIComponent(
                        sessionId
                    )}`,
                    {
                        headers: {
                            Authorization: `Bearer ${tokenResult.data.token}`,
                        },
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || "We could not verify your payment."
                    );
                }

                if (!isMounted) return;

                setState({ status: "done", payment: result.data });
                toast.success("Payment received. Thank you!");
            } catch (error) {
                if (!isMounted) return;

                setState({
                    status: "failed",
                    message:
                        error instanceof Error
                            ? error.message
                            : "We could not verify your payment.",
                });
            }
        };

        verify();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <main className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-purple-50 px-4 py-16">
            <div className="mx-auto w-full max-w-xl rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-xl shadow-purple-100/60 sm:p-10">
                {state.status === "loading" && (
                    <div className="flex flex-col items-center gap-4 py-6">
                        <Loader2
                            size={40}
                            className="animate-spin text-purple-600"
                        />
                        <p className="text-sm font-medium text-gray-500">
                            Confirming your payment with Stripe...
                        </p>
                    </div>
                )}

                {state.status === "done" && (
                    <>
                        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                            <CheckCircle2 size={34} className="text-green-600" />
                        </span>

                        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#29213d]">
                            Payment Successful
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-gray-500">
                            Thanks for paying after your repair was completed.
                            A receipt has been added to your payment history.
                        </p>

                        <dl className="mt-7 space-y-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-5 text-left">
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-sm text-gray-500">
                                    Amount paid
                                </dt>
                                <dd className="text-lg font-extrabold text-purple-700">
                                    $
                                    {Number(state.payment.amount || 0).toFixed(2)}{" "}
                                    {(
                                        state.payment.currency || "usd"
                                    ).toUpperCase()}
                                </dd>
                            </div>

                            {state.payment.serviceTitle && (
                                <div className="flex items-center justify-between gap-4">
                                    <dt className="text-sm text-gray-500">
                                        Service
                                    </dt>
                                    <dd className="text-sm font-bold text-[#29213d]">
                                        {state.payment.serviceTitle}
                                    </dd>
                                </div>
                            )}

                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-sm text-gray-500">
                                    Transaction ID
                                </dt>
                                <dd className="max-w-[55%] truncate font-mono text-xs font-semibold text-[#29213d]">
                                    {state.payment.transactionId || "N/A"}
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/dashboard/customer/bookings"
                                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                            >
                                <ArrowLeft size={16} />
                                Back to My Bookings
                            </Link>

                            <Link
                                href="/dashboard/customer/payments"
                                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-3.5 text-sm font-bold text-purple-700 transition hover:bg-purple-50"
                            >
                                <Receipt size={16} />
                                Payment History
                            </Link>
                        </div>
                    </>
                )}

                {state.status === "failed" && (
                    <>
                        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                            <Wrench size={32} className="text-amber-600" />
                        </span>

                        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#29213d]">
                            Payment Not Confirmed
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-gray-500">
                            {state.message}
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/dashboard/customer/bookings"
                                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                            >
                                <ArrowLeft size={16} />
                                Back to My Bookings
                            </Link>

                            <Link
                                href="/services"
                                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-3.5 text-sm font-bold text-purple-700 transition hover:bg-purple-50"
                            >
                                Browse Services
                            </Link>
                        </div>
                    </>
                )}

                <p className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <ShieldCheck size={14} className="text-green-600" />
                    Payments are processed securely by Stripe.
                </p>
            </div>
        </main>
    );
}
