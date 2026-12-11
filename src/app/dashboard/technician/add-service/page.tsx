
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
    Wrench,
    Upload,
    Loader2,
    MapPin,
    DollarSign,
    Clock,
    ImagePlus,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

const categories = [
    "Smartphone",
    "Laptop & PC",
    "AC",
    "Refrigerator",
    "TV",
    "Washing Machine",
    "Electrical",
];

export default function AddServicePage() {
    const router = useRouter();

    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("");

    const [form, setForm] = useState({
        title: "",
        category: "",
        description: "",
        basePrice: "",
        estimatedDuration: "",
        serviceMode: "",
        serviceArea: "",
    });

    useEffect(() => {
        const getUser = async () => {
            try {
                const result = await authClient.getSession();
                const currentUser = result.data?.user;

                if (!currentUser) {
                    router.replace("/sign-in");
                    return;
                }

                if ((currentUser as any).role !== "technician") {
                    toast.error("Only technicians can add services.");
                    router.replace("/");
                    return;
                }

                setUser(currentUser);
            } catch {
                toast.error("Could not load your account.");
            }
        };

        getUser();
    }, [router]);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select an image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5 MB.");
            return;
        }

        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    };

    const uploadImage = async () => {
        if (!imageFile) throw new Error("Please select a service image.");

        if (!IMGBB_API_KEY) {
            throw new Error("ImgBB API key is missing.");
        }

        const imageData = new FormData();
        imageData.append("image", imageFile);

        const response = await fetch(
            `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
            {
                method: "POST",
                body: imageData,
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.error?.message || "Image upload failed.");
        }

        return result.data.url as string;
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please sign in first.");
            return;
        }

        if (!imageFile) {
            toast.error("Please upload a service image.");
            return;
        }

        if (Number(form.basePrice) <= 0) {
            toast.error("Price must be greater than zero.");
            return;
        }

        if (!form.category || !form.serviceMode) {
            toast.error("Please select a category and service mode.");
            return;
        }

        if (form.description.trim().length < 20) {
            toast.error("Description must be at least 20 characters.");
            return;
        }

        setLoading(true);

        try {
            const tokenResult = await authClient.token();
            const token = tokenResult.data?.token;

            if (!token) {
                throw new Error("Authentication token not found. Please sign in again.");
            }

            const imageUrl = await uploadImage();

            const response = await fetch(`${API_URL}/api/services`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    ...form,
                    basePrice: Number(form.basePrice),
                    image: imageUrl,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not create service.");
            }

            toast.success("Service added! Waiting for admin approval.");

            setForm({
                title: "",
                category: "",
                description: "",
                basePrice: "",
                estimatedDuration: "",
                serviceMode: "",
                serviceArea: "",
            });

            setImageFile(null);
            setPreview("");

            router.push("/dashboard/technician/my-services");
            router.refresh();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-purple-100 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

    return (
        <div className="mx-auto max-w-5xl space-y-7">
            <div>
                <p className="mb-2 text-sm font-bold tracking-wider text-purple-600">
                    TECHNICIAN PANEL
                </p>
                <h2 className="text-3xl font-extrabold text-gray-900">
                    Add a Repair Service
                </h2>
                <p className="mt-2 text-gray-500">
                    Share your expertise and help customers repair their devices.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-7 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm md:p-8"
            >
                <div className="flex items-center gap-3 border-b border-purple-100 pb-5">
                    <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                        <Wrench size={23} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Service Information</h3>
                        <p className="text-sm text-gray-500">
                            Enter the details of your repair service.
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Service Title *
                        </label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. iPhone Screen Replacement"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Category *
                        </label>
                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        >
                            <option value="">Select category</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Starting Price (USD) *
                        </label>
                        <div className="relative">
                            <DollarSign
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500"
                            />
                            <input
                                type="number"
                                name="basePrice"
                                value={form.basePrice}
                                onChange={handleChange}
                                placeholder="50"
                                min="0.01"
                                step="0.01"
                                className={`${inputClass} pl-11`}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Estimated Duration *
                        </label>
                        <div className="relative">
                            <Clock
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500"
                            />
                            <input
                                name="estimatedDuration"
                                value={form.estimatedDuration}
                                onChange={handleChange}
                                placeholder="e.g. 2-3 hours"
                                className={`${inputClass} pl-11`}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Service Mode *
                        </label>
                        <select
                            name="serviceMode"
                            value={form.serviceMode}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        >
                            <option value="">Select service mode</option>
                            <option value="Home Visit">Home Visit</option>
                            <option value="Shop Drop-off">Shop Drop-off</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Service Area *
                        </label>
                        <div className="relative">
                            <MapPin
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500"
                            />
                            <input
                                name="serviceArea"
                                value={form.serviceArea}
                                onChange={handleChange}
                                placeholder="e.g. Dhanmondi, Dhaka"
                                className={`${inputClass} pl-11`}
                                required
                            />
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Service Description *
                        </label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Describe the repair service, what is included, and what customers can expect..."
                            rows={5}
                            minLength={20}
                            className={inputClass}
                            required
                        />
                        <p className="mt-1 text-xs text-gray-400">
                            Minimum 20 characters.
                        </p>
                    </div>
                </div>

                <div className="border-t border-purple-100 pt-6">
                    <label className="mb-3 block text-sm font-semibold text-gray-700">
                        Service Image *
                    </label>

                    <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/50 p-5 text-center transition hover:border-purple-500 hover:bg-purple-50">
                        {preview ? (
                            <img
                                src={preview}
                                alt="Service preview"
                                className="max-h-64 w-full rounded-xl object-cover"
                            />
                        ) : (
                            <>
                                <div className="mb-3 rounded-2xl bg-white p-4 text-purple-600 shadow-sm">
                                    <ImagePlus size={30} />
                                </div>
                                <span className="font-semibold text-gray-700">
                                    Upload service image
                                </span>
                                <span className="mt-1 text-sm text-gray-400">
                                    PNG, JPG or WEBP · Maximum 5 MB
                                </span>
                                <Upload size={20} className="mt-4 text-purple-500" />
                            </>
                        )}

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImage}
                            className="hidden"
                        />
                    </label>

                    {imageFile && (
                        <p className="mt-2 text-sm text-green-600">
                            Selected: {imageFile.name}
                        </p>
                    )}
                </div>

                <div className="border-t border-purple-100 pt-6">
                    <h3 className="mb-4 font-bold text-gray-900">
                        Technician Information
                    </h3>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-600">
                                Technician Name
                            </label>
                            <input
                                value={user?.name || ""}
                                readOnly
                                className={`${inputClass} bg-gray-50`}
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-600">
                                Technician Email
                            </label>
                            <input
                                value={user?.email || ""}
                                readOnly
                                className={`${inputClass} bg-gray-50`}
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl bg-purple-50 p-4 text-sm text-purple-800">
                    <p className="font-semibold">Admin approval required</p>
                    <p className="mt-1">
                        Your service will remain pending until an administrator approves
                        it. Only approved and available services appear publicly.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={loading || !user}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <Loader2 size={20} className="animate-spin" />
                            Adding Service...
                        </>
                    ) : (
                        <>
                            <Upload size={20} />
                            Submit Service
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
