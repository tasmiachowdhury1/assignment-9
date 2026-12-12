"use client";

import { useRouter, usePathname } from "next/navigation";
import { ArrowRight, CalendarDays, Lock } from "lucide-react";
import { authClient } from "@/lib/auth-client";

type ProfileUser = {
    role?: "customer" | "technician" | "admin";
};

/**
 * The "Request Repair" call to action on a service details page.
 * - Logged out      -> sends the visitor to /sign-in and back here afterwards
 * - Technician/Admin -> disabled with an explanatory notice
 * - Customer        -> jumps to the request form
 */
export default function RequestRepairButton() {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user as ProfileUser | undefined;
    const role = user?.role || "customer";

    const goToSignIn = () => {
        const callback = encodeURIComponent(
            `${pathname}${window.location.hash || ""}`
        );
        router.push(`/sign-in?callbackUrl=${callback}`);
    };

    if (isPending) {
        return (
            <div
                aria-hidden="true"
                className="mt-6 h-[58px] w-full animate-pulse rounded-2xl bg-purple-100"
            />
        );
    }

    if (!session?.user) {
        return (
            <div className="mt-6">
                <button
                    type="button"
                    onClick={goToSignIn}
                    className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-purple-600 px-7 py-4 font-bold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
                >
                    <Lock size={19} />
                    Request Repair
                    <ArrowRight
                        size={19}
                        className="transition-transform group-hover:translate-x-1"
                    />
                </button>

                <p className="mt-3 text-center text-xs text-gray-400">
                    Sign in as a customer to send a repair request.
                </p>
            </div>
        );
    }

    if (role !== "customer") {
        return (
            <div className="mt-6">
                <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-2xl border border-purple-100 bg-purple-50 px-7 py-4 font-bold text-purple-300"
                >
                    <CalendarDays size={19} />
                    Request Repair
                </button>

                <p className="mt-3 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-center text-xs font-semibold text-amber-700">
                    Only customers can request a repair.
                </p>
            </div>
        );
    }

    return (
        <div className="mt-6">
            <a
                href="#booking"
                className="group flex items-center justify-center gap-3 rounded-2xl bg-purple-600 px-7 py-4 font-bold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
            >
                <CalendarDays size={19} />
                Request Repair
                <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                />
            </a>

            <p className="mt-3 text-center text-xs text-gray-400">
                Submit your request and wait for technician confirmation.
            </p>
        </div>
    );
}
