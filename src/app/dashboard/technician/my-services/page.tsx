
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
    Edit,
    Trash2,
    Power,
    Plus,
    X,
    Loader2,
    Wrench,
    MapPin,
    Clock,
    DollarSign,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Service = {
    _id: string;
    title: string;
    category: string;
    description: string;
    image: string;
    basePrice: number;
    estimatedDuration: string;
    serviceMode: string;
    serviceArea: string;
    approvalStatus: "pending" | "approved" | "rejected";
    isAvailable: boolean;
    createdAt: string;
};

const categories = [
    "Smartphone",
    "Laptop & PC",
    "AC",
    "Refrigerator",
    "TV",
    "Washing Machine",
    "Electrical",
];

const inputClass =
    "w-full rounded-xl border border-purple-100 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

export default function MyServicesPage() {
    const router = useRouter();

    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [token, setToken] = useState("");
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);

    const loadServices = useCallback(async () => {
        try {
            const session = await authClient.getSession();

            if (!session.data?.user) {
                router.replace("/sign-in");
                return;
            }

            if ((session.data.user as any).role !== "technician") {
                router.replace("/");
                return;
            }

            const tokenResult = await authClient.token();
            const accessToken = tokenResult.data?.token;

            if (!accessToken) throw new Error("Authentication token not found.");

            setToken(accessToken);

            const response = await fetch(`${API_URL}/api/services/mine`, {
                headers: { Authorization: `Bearer ${accessToken}` },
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
    }, [router]);

    useEffect(() => {
        loadServices();
    }, [loadServices]);

    const toggleAvailability = async (service: Service) => {
        try {
            const response = await fetch(`${API_URL}/api/services/${service._id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ isAvailable: !service.isAvailable }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not update availability.");
            }

            toast.success(
                service.isAvailable ? "Service disabled." : "Service enabled."
            );

            setServices((previous) =>
                previous.map((item) =>
                    item._id === service._id
                        ? { ...item, isAvailable: !item.isAvailable }
                        : item
                )
            );
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Update failed."
            );
        }
    };

    const deleteService = async (serviceId: string) => {
        try {
            const response = await fetch(`${API_URL}/api/services/${serviceId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not delete service.");
            }

            setServices((previous) =>
                previous.filter((service) => service._id !== serviceId)
            );

            toast.success("Service deleted successfully.");
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Delete failed."
            );
        }
    };

    const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!editingService) return;

        setSaving(true);

        try {
            const response = await fetch(
                `${API_URL}/api/services/${editingService._id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        title: editingService.title,
                        category: editingService.category,
                        description: editingService.description,
                        basePrice: Number(editingService.basePrice),
                        estimatedDuration: editingService.estimatedDuration,
                        serviceMode: editingService.serviceMode,
                        serviceArea: editingService.serviceArea,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not update service.");
            }

            toast.success("Service updated. It is now waiting for admin approval.");

            setEditingService(null);
            await loadServices();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Update failed."
            );
        } finally {
            setSaving(false);
        }
    };

    const updateEditField = (
        field: keyof Service,
        value: string | number
    ) => {
        if (!editingService) return;

        setEditingService({ ...editingService, [field]: value });
    };

    const statusStyle = {
        pending: "bg-amber-100 text-amber-700",
        approved: "bg-green-100 text-green-700",
        rejected: "bg-red-100 text-red-700",
    };

    return (
        <div className="mx-auto max-w-7xl space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-sm font-bold tracking-wider text-purple-600">
                        TECHNICIAN PANEL
                    </p>
                    <h2 className="text-3xl font-extrabold text-gray-900">
                        My Services
                    </h2>
                    <p className="mt-2 text-gray-500">
                        Manage your repair listings and availability.
                    </p>
                </div>

                <button
                    onClick={() => router.push("/dashboard/technician/add-service")}
                    className="cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-purple-200 hover:bg-purple-700"
                >
                    <Plus size={19} />
                    Add New Service
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center rounded-2xl bg-white p-16">
                    <Loader2 className="animate-spin text-purple-600" size={35} />
                </div>
            ) : services.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-purple-200 bg-white px-6 py-16 text-center">
                    <Wrench className="mx-auto text-purple-400" size={42} />
                    <h3 className="mt-4 text-xl font-bold text-gray-800">
                        No services yet
                    </h3>
                    <p className="mt-2 text-gray-500">
                        Add your first repair service to get started.
                    </p>
                    <button
                        onClick={() => router.push("/dashboard/technician/add-service")}
                        className="cursor-pointer mt-5 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
                    >
                        Add Your First Service
                    </button>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => (
                        <article
                            key={service._id}
                            className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm"
                        >
                            <div className="relative h-48 bg-purple-50">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover"
                                />
                                <span
                                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyle[service.approvalStatus]
                                        }`}
                                >
                                    {service.approvalStatus}
                                </span>
                            </div>

                            <div className="space-y-4 p-5">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wide text-purple-600">
                                        {service.category}
                                    </p>
                                    <h3 className="mt-1 text-xl font-bold text-gray-900">
                                        {service.title}
                                    </h3>
                                </div>

                                <p className="line-clamp-2 text-sm text-gray-500">
                                    {service.description}
                                </p>

                                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <DollarSign size={15} />
                                        ${service.basePrice}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock size={15} />
                                        {service.estimatedDuration}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin size={15} />
                                        {service.serviceArea}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between border-t border-purple-100 pt-4">
                                    <span
                                        className={`text-sm font-semibold ${service.isAvailable
                                                ? "text-green-600"
                                                : "text-gray-400"
                                            }`}
                                    >
                                        {service.isAvailable ? "Available" : "Unavailable"}
                                    </span>

                                    <button
                                        onClick={() => toggleAvailability(service)}
                                        title="Toggle availability"
                                        className={`cursor-pointer rounded-lg p-2 ${service.isAvailable
                                                ? "bg-green-50 text-green-600"
                                                : "bg-gray-100 text-gray-500"
                                            }`}
                                    >
                                        <Power size={18} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setEditingService({ ...service })}
                                        className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-purple-200 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50"
                                    >
                                        <Edit size={16} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => setDeleteTarget({ ...service })}
                                        className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-red-100 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {deleteTarget && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-service-title"
                        className="my-8 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
                            <Trash2 size={24} />
                        </div>

                        <h3
                            id="delete-service-title"
                            className="mt-4 text-xl font-bold text-gray-900"
                        >
                            Delete this service?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            <span className="font-semibold text-gray-700">
                                {deleteTarget.title}
                            </span>{" "}
                            will be permanently removed. Customers will no
                            longer be able to find or request it.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(null)}
                                className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={async () => {
                                    await deleteService(deleteTarget._id);
                                    setDeleteTarget(null);
                                }}
                                className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {editingService && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                    <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl md:p-8">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    Edit Service
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Editing sends the service back for approval.
                                </p>
                            </div>

                            <button
                                onClick={() => setEditingService(null)}
                                className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                aria-label="Close edit form"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleEdit} className="space-y-4">
                            <input
                                value={editingService.title}
                                onChange={(e) => updateEditField("title", e.target.value)}
                                placeholder="Service title"
                                className={inputClass}
                                required
                            />

                            <select
                                value={editingService.category}
                                onChange={(e) => updateEditField("category", e.target.value)}
                                className={inputClass}
                                required
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>

                            <textarea
                                value={editingService.description}
                                onChange={(e) =>
                                    updateEditField("description", e.target.value)
                                }
                                placeholder="Description"
                                rows={4}
                                minLength={20}
                                className={inputClass}
                                required
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={editingService.basePrice}
                                    onChange={(e) =>
                                        updateEditField("basePrice", Number(e.target.value))
                                    }
                                    placeholder="Base price"
                                    className={inputClass}
                                    required
                                />

                                <input
                                    value={editingService.estimatedDuration}
                                    onChange={(e) =>
                                        updateEditField("estimatedDuration", e.target.value)
                                    }
                                    placeholder="Estimated duration"
                                    className={inputClass}
                                    required
                                />

                                <select
                                    value={editingService.serviceMode}
                                    onChange={(e) =>
                                        updateEditField("serviceMode", e.target.value)
                                    }
                                    className={inputClass}
                                    required
                                >
                                    <option value="Home Visit">Home Visit</option>
                                    <option value="Shop Drop-off">Shop Drop-off</option>
                                </select>

                                <input
                                    value={editingService.serviceArea}
                                    onChange={(e) =>
                                        updateEditField("serviceArea", e.target.value)
                                    }
                                    placeholder="Service area"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={saving}
                                className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 font-bold text-white hover:bg-purple-700 disabled:opacity-60"
                            >
                                {saving ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    "Save Changes"
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
