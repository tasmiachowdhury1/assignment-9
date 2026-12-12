
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { CheckCircle, XCircle, Clock, Wrench } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Service = {
    _id: string;
    title: string;
    category: string;
    description: string;
    basePrice: number;
    image?: string;
    technicianName?: string;
    technicianEmail?: string;
    approvalStatus: string;
};

export default function AdminServicesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [approvalFilter, setApprovalFilter] = useState("pending");

    const loadServices = async () => {
        try {
            const session = await authClient.getSession();
            const tokenResult = await authClient.token();
            const token = tokenResult.data?.token;

            if (!token) throw new Error("Please log in again.");

            const response = await fetch(`${API_URL}/api/admin/services`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not load services.");
            }

            setServices(result.data || []);
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadServices();
    }, []);

    const updateApproval = async (id: string, status: "approved" | "rejected") => {
        try {
            setUpdatingId(id);

            const tokenResult = await authClient.token();
            const token = tokenResult.data?.token;

            if (!token) throw new Error("Please log in again.");

            const response = await fetch(`${API_URL}/api/admin/services/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ approvalStatus: status }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not update service.");
            }

            toast.success(`Service ${status} successfully!`);
            await loadServices();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) {
        return <div className="p-10 text-center">Loading services...</div>;
    }

    const visibleServices =
        approvalFilter === "all"
            ? [...services].sort((a, b) =>
                  (a.approvalStatus === "pending" ? 0 : 1) -
                  (b.approvalStatus === "pending" ? 0 : 1)
              )
            : services.filter(
                  (service) => service.approvalStatus === approvalFilter
              );

    return (
        <div className="min-h-screen bg-[#faf7ff] p-6 md:p-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <div className="flex items-center gap-3">
                        <Wrench className="text-purple-700" size={30} />
                        <h1 className="text-3xl font-bold text-gray-800">
                            Manage Services
                        </h1>
                    </div>
                    <p className="mt-2 text-gray-500">
                        Review technician services and approve or reject submissions.
                    </p>
                </div>

                <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <label
                        htmlFor="approval-filter"
                        className="text-sm font-semibold text-gray-600"
                    >
                        Approval status
                    </label>

                    <select
                        id="approval-filter"
                        value={approvalFilter}
                        onChange={(event) =>
                            setApprovalFilter(event.target.value)
                        }
                        className="cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    >
                        <option value="pending">Pending (default)</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="all">All Services</option>
                    </select>

                    <span className="ml-auto text-sm text-gray-500">
                        {visibleServices.length} of {services.length} service(s)
                    </span>
                </div>

                {visibleServices.length === 0 ? (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                        <Clock className="mx-auto mb-4 text-purple-500" size={40} />
                        <h2 className="text-xl font-bold text-gray-800">
                            No {approvalFilter === "all" ? "" : approvalFilter + " "}
                            services found
                        </h2>
                        <p className="mt-2 text-gray-500">
                            Technician service submissions will appear here.
                        </p>

                        {services.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setApprovalFilter("all")}
                                className="mt-5 cursor-pointer rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                            >
                                Show All Services
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2">
                        {visibleServices.map((service) => (
                            <div
                                key={service._id}
                                className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm"
                            >
                                {service.image && (
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="h-48 w-full object-cover"
                                    />
                                )}

                                <div className="p-6">
                                    <div className="mb-3 flex items-start justify-between gap-3">
                                        <h2 className="text-xl font-bold text-gray-800">
                                            {service.title}
                                        </h2>
                                        <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                                            {service.approvalStatus}
                                        </span>
                                    </div>

                                    <p className="text-sm text-purple-700">
                                        {service.category}
                                    </p>

                                    <p className="mt-3 text-sm text-gray-600">
                                        {service.description}
                                    </p>

                                    <p className="mt-3 font-bold text-gray-800">
                                        ${service.basePrice}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        Technician: {service.technicianName || service.technicianEmail}
                                    </p>

                                    {service.approvalStatus === "pending" && (
                                        <div className="mt-6 flex gap-3">
                                            <button
                                                disabled={updatingId === service._id}
                                                onClick={() =>
                                                    updateApproval(service._id, "approved")
                                                }
                                                className="cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-700 px-4 py-3 font-semibold text-white transition hover:bg-purple-800 disabled:opacity-50"
                                            >
                                                <CheckCircle size={18} />
                                                Approve
                                            </button>

                                            <button
                                                disabled={updatingId === service._id}
                                                onClick={() =>
                                                    updateApproval(service._id, "rejected")
                                                }
                                                className="cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-100 px-4 py-3 font-semibold text-red-700 transition hover:bg-red-200 disabled:opacity-50"
                                            >
                                                <XCircle size={18} />
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
