
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/auth-helpers";
import { paymentBadgeClass } from "@/lib/status";
import {
    CalendarDays,
    CreditCard,
    ArrowRight,
    Wrench,
    Sparkles,
    ClipboardList,
    CheckCircle2,
    CircleDot,
    XCircle,
    PackageCheck,
    ShieldCheck,
    Plus,
    UserRound,
    Mail,
    Loader2,
} from "lucide-react";

interface Booking {
    _id: string;
    serviceId: string;
    serviceTitle: string;
    serviceImage?: string;
    technicianId?: string;
    technicianName?: string;
    technicianEmail?: string;
    preferredDate: string;
    basePrice: number;
    finalAmount?: number | null;
    status: string;
    paymentStatus: string;
    createdAt: string;
}

export default function CustomerBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [payingBookingId, setPayingBookingId] = useState<string | null>(null);
    const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
    const [cancelling, setCancelling] = useState(false);

    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    // Cancel is only allowed while the job is still "requested".
    const handleCancelBooking = async () => {
        if (!cancelTarget || !API_URL) return;

        try {
            setCancelling(true);

            const tokenResult = await authClient.token();

            if (tokenResult.error || !tokenResult.data?.token) {
                throw new Error("Please sign in again to cancel a booking.");
            }

            const response = await fetch(
                `${API_URL.replace(/\/+$/, "")}/api/bookings/${cancelTarget._id}/cancel`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${tokenResult.data.token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result?.message || "Could not cancel this booking."
                );
            }

            const cancelledId = cancelTarget._id;

            setBookings((previous) =>
                previous.map((booking) =>
                    booking._id === cancelledId
                        ? { ...booking, status: "cancelled" }
                        : booking
                )
            );

            setCancelTarget(null);
            toast.success("Your booking request has been cancelled.");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Could not cancel this booking."
            );
        } finally {
            setCancelling(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const fetchBookings = async () => {
            try {
                const sessionResult = await authClient.getSession();

                if (!sessionResult.data?.user) {
                    toast.error("Please sign in to view your bookings.");
                    window.location.href = "/sign-in";
                    return;
                }

                if (sessionResult.data.user.role !== "customer") {
                    toast.error("This page is only available to customers.");
                    window.location.href = getDashboardPath(
                        sessionResult.data.user.role ?? undefined
                    );
                    return;
                }

                const tokenResult = await authClient.token();

                if (tokenResult.error || !tokenResult.data?.token) {
                    throw new Error(
                        "Unable to verify your account. Please sign in again."
                    );
                }

                if (!API_URL) {
                    throw new Error("API URL is not configured.");
                }

                const response = await fetch(
                    `${API_URL.replace(/\/+$/, "")}/api/bookings/my`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${tokenResult.data.token}`,
                            "Content-Type": "application/json",
                        },
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result?.message || "Could not load your bookings."
                    );
                }

                if (isMounted) {
                    const bookingData = Array.isArray(result?.bookings)
                        ? result.bookings
                        : Array.isArray(result?.data)
                            ? result.data
                            : [];

                    setBookings(bookingData);
                }
            } catch (error) {
                console.error("Fetch Bookings Error:", error);

                if (isMounted) {
                    toast.error(
                        error instanceof Error
                            ? error.message
                            : "Could not load your bookings."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchBookings();

        return () => {
            isMounted = false;
        };
    }, [API_URL]);

    // Create a Stripe Checkout session
    const handlePayNow = async (booking: Booking) => {
        try {
            setPayingBookingId(booking._id);

            if (!API_URL) {
                throw new Error("API URL is not configured.");
            }

            const sessionResult = await authClient.getSession();

            if (!sessionResult.data?.user) {
                toast.error("Please sign in to continue.");
                window.location.href = "/sign-in";
                return;
            }

            const tokenResult = await authClient.token();

            if (tokenResult.error || !tokenResult.data?.token) {
                throw new Error("Unable to verify your account. Please sign in again.");
            }

            const response = await fetch(
                `${API_URL.replace(/\/+$/, "")}/api/payments/create-checkout-session`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${tokenResult.data.token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        bookingId: booking._id,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result?.message || "Could not start the payment process."
                );
            }

            if (!result?.url) {
                throw new Error("Stripe Checkout URL was not returned.");
            }

            // Redirect the customer to Stripe Checkout
            window.location.assign(result.url);
        } catch (error) {
            console.error("Stripe Payment Error:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Payment could not be started."
            );

            setPayingBookingId(null);
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status.toLowerCase().replaceAll("_", "-")) {
            case "completed":
                return {
                    className: "bg-green-100 text-green-700 border-green-100",
                    icon: CheckCircle2,
                };

            case "accepted":
                return {
                    className: "bg-indigo-100 text-indigo-700 border-indigo-100",
                    icon: CheckCircle2,
                };

            case "in-progress":
                return {
                    className: "bg-amber-100 text-amber-700 border-amber-100",
                    icon: CircleDot,
                };

            case "cancelled":
            case "rejected":
                return {
                    className:
                        status.toLowerCase() === "cancelled"
                            ? "bg-gray-100 text-gray-600 border-gray-100"
                            : "bg-red-100 text-red-700 border-red-100",
                    icon: XCircle,
                };

            default:
                // requested
                return {
                    className: "bg-blue-100 text-blue-700 border-blue-100",
                    icon: CircleDot,
                };
        }
    };

    const formatDate = (date: string) => {
        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("en-BD", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const pendingCount = bookings.filter(
        (booking) =>
            booking.status.toLowerCase() === "requested" ||
            booking.status.toLowerCase() === "pending"
    ).length;

    const completedCount = bookings.filter(
        (booking) => booking.status.toLowerCase() === "completed"
    ).length;

    if (loading) {
        return (
            <main className="min-h-screen bg-[#faf8ff] px-5 py-12">
                <div className="mx-auto max-w-6xl animate-pulse">
                    <div className="mb-10 h-8 w-48 rounded-lg bg-purple-100" />
                    <div className="mb-10 h-12 w-72 rounded-lg bg-purple-100" />

                    <div className="mb-8 grid gap-5 sm:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-32 rounded-2xl bg-white shadow-sm"
                            />
                        ))}
                    </div>

                    <div className="space-y-5">
                        {[1, 2].map((item) => (
                            <div
                                key={item}
                                className="h-48 rounded-2xl bg-white shadow-sm"
                            />
                        ))}
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#faf8ff] px-5 py-10 sm:py-14">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="relative mb-10 overflow-hidden rounded-[2rem] border border-purple-100 bg-white px-7 py-9 shadow-sm sm:px-10 sm:py-11">
                    <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-purple-100/80 blur-[80px]" />
                    <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-violet-100/70 blur-[80px]" />

                    <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-purple-600">
                                <Sparkles size={14} />
                                Customer Dashboard
                            </div>

                            <h1 className="text-3xl font-black tracking-tight text-[#29213d] sm:text-4xl">
                                My Bookings
                                <span className="text-purple-600">.</span>
                            </h1>

                            <p className="mt-3 max-w-lg text-sm leading-7 text-gray-500">
                                Keep track of your repair requests, monitor
                                their progress, and manage your service bookings
                                in one place.
                            </p>
                        </div>

                        <Link
                            href="/services"
                            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-purple-700"
                        >
                            <Plus size={19} />
                            Book a Service
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>

                {/* Statistics */}
                <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    Total Bookings
                                </p>
                                <h2 className="mt-3 text-3xl font-black text-[#29213d]">
                                    {bookings.length}
                                </h2>
                            </div>
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                                <ClipboardList size={27} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-gray-400">
                            All your repair service requests
                        </p>
                    </div>

                    <div className="group rounded-2xl border border-amber-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    Pending Requests
                                </p>
                                <h2 className="mt-3 text-3xl font-black text-amber-600">
                                    {pendingCount}
                                </h2>
                            </div>
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                                <CircleDot size={27} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-gray-400">
                            Waiting for technician confirmation
                        </p>
                    </div>

                    <div className="group rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    Completed Services
                                </p>
                                <h2 className="mt-3 text-3xl font-black text-emerald-600">
                                    {completedCount}
                                </h2>
                            </div>
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                                <PackageCheck size={27} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-gray-400">
                            Successfully completed repairs
                        </p>
                    </div>
                </div>

                {/* Bookings heading */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-extrabold text-[#29213d]">
                            Recent Bookings
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            Your repair service history
                        </p>
                    </div>

                    <span className="rounded-full border border-purple-100 bg-white px-4 py-2 text-xs font-bold text-purple-600">
                        {bookings.length}{" "}
                        {bookings.length === 1 ? "Booking" : "Bookings"}
                    </span>
                </div>

                {/* Empty state */}
                {bookings.length === 0 ? (
                    <div className="rounded-[2rem] border border-purple-100 bg-white px-6 py-16 text-center shadow-sm">
                        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] bg-purple-50 text-purple-600">
                            <Wrench size={43} strokeWidth={1.7} />
                        </div>

                        <h2 className="text-2xl font-black text-[#29213d]">
                            No Bookings Yet
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                            You haven't booked any repair services yet.
                            Explore our available services and let our
                            professionals take care of your repairs.
                        </p>

                        <Link
                            href="/services"
                            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-purple-700"
                        >
                            Explore Services
                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {bookings.map((booking) => {
                            const statusInfo = getStatusStyle(booking.status);
                            const StatusIcon = statusInfo.icon;

                            const technicianName =
                                booking.technicianName ||
                                booking.technicianEmail ||
                                "Technician not assigned";

                            const isCompleted =
                                booking.status.toLowerCase() === "completed";

                            const isPaid =
                                booking.paymentStatus?.toLowerCase() === "paid";

                            return (
                                <article
                                    key={booking._id}
                                    className="group overflow-hidden rounded-[1.7rem] border border-purple-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100/60 sm:p-6"
                                >
                                    <div className="flex flex-col gap-5 sm:flex-row">

                                        {/* Service image */}
                                        <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-2xl bg-purple-50 sm:h-40 sm:w-48">
                                            {booking.serviceImage ? (
                                                <img
                                                    src={booking.serviceImage}
                                                    alt={booking.serviceTitle}
                                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center">
                                                    <Wrench
                                                        size={37}
                                                        className="text-purple-600"
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        {/* Booking details */}
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.17em] text-purple-500">
                                                        Repair Service
                                                    </p>

                                                    <h3 className="text-lg font-extrabold text-[#29213d] transition group-hover:text-purple-700 sm:text-xl">
                                                        {booking.serviceTitle}
                                                    </h3>
                                                </div>

                                                <span
                                                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold capitalize ${statusInfo.className}`}
                                                >
                                                    <StatusIcon size={14} />
                                                    {booking.status.replaceAll("_", " ")}
                                                </span>
                                            </div>

                                            {/* Technician information */}
                                            <div className="mt-5 rounded-2xl border border-purple-100 bg-purple-50/60 p-4">
                                                <div className="mb-3 flex items-center gap-2">
                                                    <UserRound
                                                        size={18}
                                                        className="text-purple-600"
                                                    />
                                                    <h4 className="text-sm font-bold text-[#29213d]">
                                                        Technician Information
                                                    </h4>
                                                </div>

                                                <div className="grid gap-3 sm:grid-cols-2">
                                                    <div>
                                                        <p className="text-[11px] text-gray-400">
                                                            Technician Name
                                                        </p>
                                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                                            {technicianName}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-[11px] text-gray-400">
                                                            Technician Email
                                                        </p>
                                                        <p className="mt-1 flex items-center gap-2 break-all text-sm font-semibold text-gray-800">
                                                            <Mail
                                                                size={14}
                                                                className="shrink-0 text-purple-500"
                                                            />
                                                            {booking.technicianEmail || "Not available"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Booking information */}
                                            <div className="mt-5 grid gap-4 border-t border-purple-50 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                                        <CalendarDays size={19} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] font-medium text-gray-400">
                                                            Preferred Date
                                                        </p>
                                                        <p className="mt-1 text-sm font-bold text-gray-800">
                                                            {formatDate(booking.preferredDate)}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                                        <CreditCard size={19} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] font-medium text-gray-400">
                                                            Service Amount
                                                        </p>
                                                        <p className="mt-1 text-sm font-extrabold text-purple-700">
                                                            $
                                                            {Number(
                                                                booking.finalAmount ??
                                                                booking.basePrice ??
                                                                0
                                                            ).toLocaleString("en-US")}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                                        <ShieldCheck size={19} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] font-medium text-gray-400">
                                                            Payment Status
                                                        </p>
                                                        <p
                                                            className={`mt-1 inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize ${paymentBadgeClass(
                                                                booking.paymentStatus ||
                                                                    "unpaid"
                                                            )}`}
                                                        >
                                                            {booking.paymentStatus ||
                                                                "unpaid"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Footer */}
                                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-purple-50 pt-4">
                                                <p className="text-xs text-gray-400">
                                                    Requested on{" "}
                                                    <span className="font-semibold text-gray-600">
                                                        {formatDate(booking.createdAt)}
                                                    </span>
                                                </p>

                                                <div className="flex flex-wrap items-center gap-4">
                                                    {/* Cancel - only while still requested */}
                                                    {booking.status
                                                        .toLowerCase()
                                                        .replaceAll("_", "-") ===
                                                        "requested" && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setCancelTarget(
                                                                    { ...booking }
                                                                )
                                                            }
                                                            className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                                                        >
                                                            <XCircle size={15} />
                                                            Cancel Request
                                                        </button>
                                                    )}

                                                    {/* Pay Now button */}
                                                    {isCompleted && !isPaid && (
                                                        <button
                                                            onClick={() => handlePayNow(booking)}
                                                            disabled={payingBookingId !== null}
                                                            className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                                                        >
                                                            {payingBookingId === booking._id ? (
                                                                <>
                                                                    <Loader2 size={15} className="animate-spin" />
                                                                    Redirecting...
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <CreditCard size={15} />
                                                                    Pay Now
                                                                </>
                                                            )}
                                                        </button>
                                                    )}

                                                    {isPaid && (
                                                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700">
                                                            <CheckCircle2 size={15} />
                                                            Paid
                                                        </span>
                                                    )}

                                                    <Link
                                                        href={`/services/${booking.serviceId}`}
                                                        className="inline-flex items-center gap-2 text-xs font-bold text-purple-600 transition hover:text-purple-800"
                                                    >
                                                        View Service
                                                        <ArrowRight size={15} />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* Bottom note */}
                <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center sm:flex-row">
                    <ShieldCheck size={16} className="text-purple-500" />
                    <p className="text-xs text-gray-400">
                        Your booking information is securely managed by FixMate.
                    </p>
                </div>
            </div>

            {cancelTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cancel-booking-title"
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                            <XCircle size={24} />
                        </div>

                        <h2
                            id="cancel-booking-title"
                            className="mt-4 text-xl font-bold text-gray-900"
                        >
                            Cancel this request?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            <span className="font-semibold text-gray-700">
                                {cancelTarget.serviceTitle}
                            </span>{" "}
                            will be marked as cancelled. The technician will no
                            longer accept this job.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setCancelTarget(null)}
                                className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                            >
                                Keep Request
                            </button>

                            <button
                                type="button"
                                onClick={handleCancelBooking}
                                disabled={cancelling}
                                className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                            >
                                {cancelling ? "Cancelling..." : "Yes, Cancel It"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
