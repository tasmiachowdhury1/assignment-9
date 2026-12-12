
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { statusBadgeClass } from "@/lib/status";
import { toast } from "sonner";
import { CalendarDays, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Booking = {
    _id: string;
    serviceTitle?: string;
    customerName?: string;
    customerEmail?: string;
    technicianName?: string;
    technicianEmail?: string;
    preferredDate?: string;
    finalAmount?: number;
    status?: string;
};
export default function AdminBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState("all");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const { data: tokenData } = await authClient.token();
                const token = tokenData?.token;

                if (!token) {
                    toast.error("Please log in again.");
                    return;
                }

                const response = await fetch(`${API_URL}/api/admin/bookings`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to load bookings");
                }

                setBookings(result.data || []);
            } catch (error) {
                console.error("Bookings error:", error);
                toast.error("Could not load bookings.");
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const getStatusStyle = (status = "") => statusBadgeClass(status);

    const visibleBookings =
        statusFilter === "all"
            ? bookings
            : bookings.filter(
                  (booking) =>
                      (booking.status || "requested") === statusFilter
              );

    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm font-semibold text-purple-600">
                    ADMIN MANAGEMENT
                </p>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">
                    Manage Bookings
                </h1>
                <p className="mt-2 text-gray-500">
                    Monitor all customer bookings and their progress.
                </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            All Bookings
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {visibleBookings.length} of {bookings.length} bookings
                            found
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <label htmlFor="booking-status-filter" className="sr-only">
                            Filter bookings by status
                        </label>

                        <select
                            id="booking-status-filter"
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(event.target.value)
                            }
                            className="cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        >
                            <option value="all">All Statuses</option>
                            <option value="requested">Requested</option>
                            <option value="accepted">Accepted</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="rejected">Rejected</option>
                            <option value="cancelled">Cancelled</option>
                        </select>

                        <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                            <CalendarDays size={24} />
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <Loader2 className="animate-spin text-purple-600" size={32} />
                    </div>
                ) : visibleBookings.length === 0 ? (
                    <div className="py-16 text-center">
                        <CalendarDays className="mx-auto mb-3 text-gray-300" size={42} />
                        <p className="font-semibold text-gray-700">
                            {bookings.length === 0
                                ? "No bookings found"
                                : "No bookings match this filter"}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            {bookings.length === 0
                                ? "Customer bookings will appear here."
                                : "Try a different status to see more bookings."}
                        </p>

                        {bookings.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setStatusFilter("all")}
                                className="mt-4 cursor-pointer rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                            >
                                Show All Bookings
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">
                            <thead>
                                <tr className="border-b border-gray-100 text-sm text-gray-500">
                                    <th className="px-4 py-4">Service</th>
                                    <th className="px-4 py-4">Customer</th>
                                    <th className="px-4 py-4">Technician</th>
                                    <th className="px-4 py-4">Date</th>
                                    <th className="px-4 py-4">Amount</th>
                                    <th className="px-4 py-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {visibleBookings.map((booking) => (
                                    <tr
                                        key={booking._id}
                                        className="border-b border-gray-50 text-sm last:border-0 hover:bg-purple-50/40"
                                    >
                                        <td className="px-4 py-4 font-semibold text-gray-800">
                                            {booking.serviceTitle || "Service"}
                                        </td>

                                        <td className="px-4 py-4">
                                            <p className="font-medium text-gray-800">
                                                {booking.customerName || "Customer"}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {booking.customerEmail || ""}
                                            </p>
                                        </td>

                                        <td className="px-4 py-4">
                                            <p className="font-medium text-gray-800">
                                                {booking.technicianName || "Technician"}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {booking.technicianEmail || ""}
                                            </p>
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            {booking.preferredDate
                                                ? new Date(booking.preferredDate).toLocaleDateString()
                                                : "—"}
                                        </td>

                                        <td className="px-4 py-4 font-semibold text-gray-800">
                                            ${Number(booking.finalAmount || 0).toFixed(2)}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                                                    booking.status
                                                )}`}
                                            >
                                                {(booking.status || "requested").replace("-", " ")}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
