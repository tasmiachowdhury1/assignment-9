
"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { XCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { statusBadgeClass } from "@/lib/status";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Booking = {
    _id: string;
    serviceTitle: string;
    serviceImage?: string;
    customerEmail: string;
    customerName?: string;
    phone?: string;
    address?: string;
    preferredDate?: string;
    problemDescription?: string;
    basePrice: number;
    finalAmount?: number | null;
    status: string;
    paymentStatus: string;
    createdAt?: string;
};

export default function ManageRequestsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [savingId, setSavingId] = useState("");
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [finalAmount, setFinalAmount] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [rejectTarget, setRejectTarget] = useState<Booking | null>(null);

    const loadBookings = useCallback(async () => {
        try {
            const session = await authClient.getSession();

            if (!session.data?.user) {
                toast.error("Please log in first.");
                return;
            }

            const tokenResult = await authClient.token();
            const token = tokenResult.data?.token;

            if (!token) {
                toast.error("Authentication token not found.");
                return;
            }

            const response = await fetch(`${API_URL}/api/bookings/technician`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not load requests.");
            }

            setBookings(result.bookings || result.data || []);
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadBookings();
    }, [loadBookings]);

    const updateStatus = async (
        bookingId: string,
        status: string,
        amount?: number
    ) => {
        try {
            setSavingId(bookingId);

            const tokenResult = await authClient.token();
            const token = tokenResult.data?.token;

            if (!token) {
                toast.error("Please log in again.");
                return;
            }

            const response = await fetch(
                `${API_URL}/api/bookings/${bookingId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        status,
                        ...(amount !== undefined ? { finalAmount: amount } : {}),
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not update request.");
            }

            toast.success(`Request ${status.replace("-", " ")} successfully.`);
            setSelectedBooking(null);
            setFinalAmount("");
            await loadBookings();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setSavingId("");
        }
    };

    const handleComplete = () => {
        const amount = Number(finalAmount);

        if (!finalAmount || !Number.isFinite(amount) || amount <= 0) {
            toast.error("Enter a valid final amount.");
            return;
        }

        if (!selectedBooking) return;

        updateStatus(selectedBooking._id, "completed", amount);
    };

    const statusStyle = (status: string) => statusBadgeClass(status);

    const filteredBookings =
        statusFilter === "all"
            ? bookings
            : bookings.filter(
                  (booking) => booking.status === statusFilter
              );

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-500">
                Loading repair requests...
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <p className="text-sm font-semibold text-purple-600">
                    TECHNICIAN DASHBOARD
                </p>
                <h1 className="mt-1 text-3xl font-bold text-gray-900">
                    Manage Requests
                </h1>
                <p className="mt-2 text-gray-500">
                    Review customer requests and manage your repair work.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Requests</p>
                    <h2 className="mt-2 text-3xl font-bold">{bookings.length}</h2>
                </div>
                <div className="rounded-2xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Pending Requests</p>
                    <h2 className="mt-2 text-3xl font-bold text-yellow-600">
                        {bookings.filter((b) => b.status === "requested").length}
                    </h2>
                </div>
                <div className="rounded-2xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Completed Repairs</p>
                    <h2 className="mt-2 text-3xl font-bold text-green-600">
                        {bookings.filter((b) => b.status === "completed").length}
                    </h2>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4">
                <label
                    htmlFor="status-filter"
                    className="text-sm font-semibold text-gray-600"
                >
                    Filter by status
                </label>

                <select
                    id="status-filter"
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    className="cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                >
                    <option value="all">All</option>
                    <option value="requested">Requested</option>
                    <option value="accepted">Accepted</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                    <option value="cancelled">Cancelled</option>
                </select>

                <span className="ml-auto text-sm text-gray-500">
                    {filteredBookings.length} of {bookings.length} request(s)
                </span>
            </div>

            {filteredBookings.length === 0 ? (
                <div className="rounded-2xl border bg-white px-6 py-16 text-center">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {bookings.length === 0
                            ? "No repair requests yet"
                            : "No requests match this filter"}
                    </h2>
                    <p className="mt-2 text-gray-500">
                        {bookings.length === 0
                            ? "Customer requests assigned to you will appear here."
                            : "Try a different status to see more requests."}
                    </p>

                    {bookings.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setStatusFilter("all")}
                            className="mt-5 cursor-pointer rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                        >
                            Show All Requests
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-5">
                    {filteredBookings.map((booking) => (
                        <div
                            key={booking._id}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                        >
                            <div className="flex flex-col gap-4 sm:flex-row">
                                {booking.serviceImage && (
                                    <img
                                        src={booking.serviceImage}
                                        alt={booking.serviceTitle}
                                        className="h-28 w-full rounded-xl object-cover sm:w-36"
                                    />
                                )}

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <h2 className="text-xl font-bold text-gray-900">
                                            {booking.serviceTitle}
                                        </h2>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(
                                                booking.status
                                            )}`}
                                        >
                                            {booking.status.replace("-", " ")}
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm text-gray-500">
                                        Customer: {booking.customerName || booking.customerEmail}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Email: {booking.customerEmail}
                                    </p>
                                    {booking.phone && (
                                        <p className="text-sm text-gray-500">
                                            Phone: {booking.phone}
                                        </p>
                                    )}
                                    {booking.preferredDate && (
                                        <p className="text-sm text-gray-500">
                                            Preferred date: {booking.preferredDate}
                                        </p>
                                    )}
                                    {booking.address && (
                                        <p className="text-sm text-gray-500">
                                            Address: {booking.address}
                                        </p>
                                    )}
                                    {booking.problemDescription && (
                                        <p className="mt-3 text-sm text-gray-700">
                                            <strong>Problem:</strong> {booking.problemDescription}
                                        </p>
                                    )}

                                    <p className="mt-3 font-semibold text-purple-700">
                                        Base price: ${booking.basePrice}
                                    </p>
                                    {booking.finalAmount != null && (
                                        <p className="text-sm font-semibold text-green-700">
                                            Final amount: ${booking.finalAmount}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-3 border-t pt-4">
                                {booking.status === "requested" && (
                                    <>
                                        <button
                                            disabled={savingId === booking._id}
                                            onClick={() =>
                                                updateStatus(booking._id, "accepted")
                                            }
                                            className="cursor-pointer rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                                        >
                                            Accept Request
                                        </button>
                                        <button
                                            disabled={savingId === booking._id}
                                            onClick={() => setRejectTarget(booking)}
                                            className="cursor-pointer rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}

                                {booking.status === "accepted" && (
                                    <button
                                        disabled={savingId === booking._id}
                                        onClick={() =>
                                            updateStatus(booking._id, "in-progress")
                                        }
                                        className="cursor-pointer rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                                    >
                                        Start Repair
                                    </button>
                                )}

                                {booking.status === "in-progress" && (
                                    <button
                                        onClick={() => {
                                            setSelectedBooking(booking);
                                            setFinalAmount(
                                                String(booking.basePrice || "")
                                            );
                                        }}
                                        className="cursor-pointer rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                                    >
                                        Complete Repair
                                    </button>
                                )}

                                {booking.status === "completed" && (
                                    <span className="text-sm font-medium text-green-700">
                                        Repair completed
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <h2 className="text-xl font-bold text-gray-900">
                            Complete Repair
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Enter the final amount for this repair.
                        </p>

                        <label className="mt-5 block text-sm font-medium text-gray-700">
                            Final amount ($)
                        </label>
                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={finalAmount}
                            onChange={(event) => setFinalAmount(event.target.value)}
                            placeholder="Enter final amount"
                            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                        />

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setSelectedBooking(null);
                                    setFinalAmount("");
                                }}
                                className="cursor-pointer rounded-xl border px-5 py-2.5 text-sm font-semibold text-gray-600"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleComplete}
                                disabled={savingId === selectedBooking._id}
                                className="cursor-pointer rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                            >
                                Confirm Completion
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {rejectTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="reject-request-title"
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                            <XCircle size={24} />
                        </div>

                        <h2
                            id="reject-request-title"
                            className="mt-4 text-xl font-bold text-gray-900"
                        >
                            Reject this request?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            <span className="font-semibold text-gray-700">
                                {rejectTarget.serviceTitle}
                            </span>{" "}
                            from{" "}
                            {rejectTarget.customerName ||
                                rejectTarget.customerEmail}{" "}
                            will be marked as rejected. This cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setRejectTarget(null)}
                                className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                            >
                                Keep It
                            </button>

                            <button
                                type="button"
                                disabled={savingId === rejectTarget._id}
                                onClick={() => {
                                    updateStatus(rejectTarget._id, "rejected");
                                    setRejectTarget(null);
                                }}
                                className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                            >
                                Yes, Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
