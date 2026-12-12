
"use client";

import {
    useState,
    useEffect,
    type ChangeEvent,
    type FormEvent,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
    CalendarDays,
    MapPin,
    Phone,
    FileText,
    ArrowRight,
    Sparkles,
    ShieldCheck,
    CheckCircle2,
    UserRound,
    Wrench,
    Lock,
} from "lucide-react";

interface BookingFormProps {
    serviceId: string;
    serviceTitle: string;
}

type ProfileUser = {
    role?: "customer" | "technician" | "admin";
};

export default function BookingForm({
    serviceId,
    serviceTitle,
}: BookingFormProps) {
    const router = useRouter();
    const pathname = usePathname();

    const { data: session, isPending } = authClient.useSession();
    const role =
        (session?.user as ProfileUser | undefined)?.role || "customer";

    const [loading, setLoading] = useState(false);
    const [localToday, setLocalToday] = useState("");

    const [formData, setFormData] = useState({
        phone: "",
        address: "",
        preferredDate: "",
        problemDescription: "",
    });

    // Calculate today's date after the component mounts.
    useEffect(() => {
        const today = new Date();

        const formattedToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        )
            .toISOString()
            .split("T")[0];

        setLocalToday(formattedToday);
    }, []);

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            const sessionResult = await authClient.getSession();

            if (!sessionResult.data?.user) {
                toast.error("Please sign in before booking a service.");
                router.push("/sign-in");
                return;
            }

            const tokenResult = await authClient.token();

            if (tokenResult.error || !tokenResult.data?.token) {
                toast.error(
                    "Unable to verify your account. Please sign in again."
                );
                return;
            }

            const API_URL = process.env.NEXT_PUBLIC_API_URL;

            if (!API_URL) {
                throw new Error("API URL is not configured.");
            }

            // Fixed: Include serviceId in the booking API URL.
            const response = await fetch(
                `${API_URL.replace(/\/$/, "")}/api/bookings/${encodeURIComponent(serviceId)}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${tokenResult.data.token}`,
                    },
                    body: JSON.stringify({
                        phone: formData.phone,
                        address: formData.address,
                        preferredDate: formData.preferredDate,
                        problemDescription: formData.problemDescription,
                    }),
                }
            );

            const result = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(
                    result?.message ||
                    `Booking failed. Server returned ${response.status}.`
                );
            }

            toast.success(
                "Your booking request was submitted successfully!"
            );

            setFormData({
                phone: "",
                address: "",
                preferredDate: "",
                problemDescription: "",
            });

            router.push("/dashboard/customer/bookings");
            router.refresh();

        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong.";

            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-purple-100 bg-[#faf9ff] py-3.5 pl-12 pr-4 text-sm font-medium text-gray-800 outline-none transition duration-300 placeholder:font-normal placeholder:text-gray-400 hover:border-purple-200 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100";

    if (isPending) {
        return (
            <section
                id="booking"
                className="rounded-[2rem] border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/60 sm:p-9"
                aria-busy="true"
            >
                <div className="h-8 w-56 animate-pulse rounded bg-purple-100" />
                <div className="mt-4 h-4 w-full max-w-md animate-pulse rounded bg-purple-50" />
                <div className="mt-8 h-64 w-full animate-pulse rounded-2xl bg-purple-50" />
            </section>
        );
    }

    // Logged-out visitors are sent to the sign-in page and returned here.
    if (!session?.user) {
        return (
            <section
                id="booking"
                className="rounded-[2rem] border border-purple-100 bg-white p-8 text-center shadow-xl shadow-purple-100/60 sm:p-11"
            >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                    <Lock size={26} />
                </div>

                <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                    Sign in to request this repair
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                    Only signed-in customers can send a repair request. We will
                    bring you right back to this page afterwards.
                </p>

                <button
                    type="button"
                    onClick={() =>
                        router.push(
                            `/sign-in?callbackUrl=${encodeURIComponent(pathname)}`
                        )
                    }
                    className="mt-6 cursor-pointer rounded-2xl bg-purple-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                >
                    Sign In to Continue
                </button>
            </section>
        );
    }

    // Technicians and admins may never send repair requests.
    if (role !== "customer") {
        return (
            <section
                id="booking"
                className="rounded-[2rem] border border-purple-100 bg-white p-8 text-center shadow-xl shadow-purple-100/60 sm:p-11"
            >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                    <ShieldCheck size={26} />
                </div>

                <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                    Only customers can request a repair
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                    You are signed in as a{" "}
                    <span className="font-bold capitalize text-purple-700">
                        {role}
                    </span>
                    . Switch to a customer account to send repair requests.
                </p>
            </section>
        );
    }

    return (
        <section
            id="booking"
            className="relative isolate overflow-hidden rounded-[2rem] border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/60 sm:p-9 md:p-11"
        >
            {/* Decorative background glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-purple-200/40 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-violet-100/70 blur-[90px]" />

            {/* Header */}
            <div className="mb-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                    <Sparkles size={26} />
                </div>

                <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-purple-600">
                    Book Your Service
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Let's Fix It{" "}
                    <span className="text-purple-600">
                        Together.
                    </span>
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-7 text-gray-500">
                    Tell us a little about your repair needs. Fill out the
                    details below and our team will review your request.
                </p>
            </div>

            {/* Selected service */}
            <div className="mb-8 flex items-center gap-4 rounded-2xl border border-purple-100 bg-purple-50/70 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
                    <Wrench size={23} />
                </div>

                <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold tracking-wider text-gray-500">
                        SELECTED SERVICE
                    </p>

                    <p className="mt-1 truncate font-extrabold text-gray-900">
                        {serviceTitle}
                    </p>
                </div>

                <CheckCircle2
                    className="shrink-0 text-green-500"
                    size={23}
                />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Contact details */}
                <div>
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                            <UserRound size={18} />
                        </div>

                        <div>
                            <h3 className="font-extrabold text-gray-900">
                                Your Contact Details
                            </h3>
                            <p className="text-xs text-gray-400">
                                How can our technician reach you?
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-2.5 block text-sm font-bold text-gray-700"
                            >
                                Phone Number <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">
                                <Phone
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                                    size={19}
                                />

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    minLength={7}
                                    maxLength={20}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="preferredDate"
                                className="mb-2.5 block text-sm font-bold text-gray-700"
                            >
                                Preferred Date <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">
                                <CalendarDays
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                                    size={19}
                                />

                                <input
                                    id="preferredDate"
                                    name="preferredDate"
                                    type="date"
                                    required
                                    min={localToday || undefined}
                                    value={formData.preferredDate}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Address */}
                <div>
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                            <MapPin size={18} />
                        </div>

                        <div>
                            <h3 className="font-extrabold text-gray-900">
                                Service Location
                            </h3>
                            <p className="text-xs text-gray-400">
                                Where should the technician visit?
                            </p>
                        </div>
                    </div>

                    <label
                        htmlFor="address"
                        className="mb-2.5 block text-sm font-bold text-gray-700"
                    >
                        Full Address <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                        <MapPin
                            className="absolute left-4 top-4 text-purple-400"
                            size={19}
                        />

                        <input
                            id="address"
                            name="address"
                            type="text"
                            required
                            minLength={5}
                            maxLength={300}
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="House, road, area, city..."
                            className={inputClass}
                        />
                    </div>
                </div>

                {/* Problem description */}
                <div>
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                            <FileText size={18} />
                        </div>

                        <div>
                            <h3 className="font-extrabold text-gray-900">
                                Repair Information
                            </h3>
                            <p className="text-xs text-gray-400">
                                Help us understand what needs fixing.
                            </p>
                        </div>
                    </div>

                    <label
                        htmlFor="problemDescription"
                        className="mb-2.5 block text-sm font-bold text-gray-700"
                    >
                        Describe Your Problem <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                        <FileText
                            className="absolute left-4 top-4 text-purple-400"
                            size={19}
                        />

                        <textarea
                            id="problemDescription"
                            name="problemDescription"
                            required
                            minLength={20}
                            maxLength={1000}
                            rows={5}
                            value={formData.problemDescription}
                            onChange={handleChange}
                            placeholder="Describe the issue you're experiencing. Include any details that may help our technician prepare..."
                            className={`${inputClass} resize-none pl-12`}
                        />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
                        <span>Minimum 20 characters</span>
                        <span>
                            {formData.problemDescription.length}/1000
                        </span>
                    </div>
                </div>

                {/* Booking notice */}
                <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
                    <div className="flex items-start gap-3">
                        <ShieldCheck
                            size={21}
                            className="mt-0.5 shrink-0 text-purple-600"
                        />

                        <div>
                            <p className="text-sm font-extrabold text-gray-800">
                                Secure Booking Request
                            </p>

                            <p className="mt-1 text-xs leading-6 text-gray-500">
                                Your request will initially be marked as
                                pending confirmation. The technician will
                                review your request before accepting it.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading || !localToday}
                    className="cursor-pointer group flex w-full items-center justify-center gap-3 rounded-2xl bg-purple-600 px-6 py-4 font-extrabold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                    {loading ? (
                        <>
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Submitting Your Request...
                        </>
                    ) : (
                        <>
                            Confirm Booking
                            <ArrowRight
                                size={20}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </>
                    )}
                </button>

                <div className="flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                    <ShieldCheck
                        size={16}
                        className="shrink-0 text-purple-500"
                    />
                    Your personal information is protected.
                </div>
            </form>
        </section>
    );
}
