"use client";

import Link from "next/link";
import { ArrowLeft, CreditCard, Wrench } from "lucide-react";

export default function PaymentCancelPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-purple-50 px-4 py-16">
            <div className="mx-auto w-full max-w-xl rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-xl shadow-purple-100/60 sm:p-10">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                    <Wrench size={32} className="text-amber-600" />
                </span>

                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#29213d]">
                    Payment Cancelled
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                    No money was taken and nothing changed on your booking.
                    You can try again whenever you are ready.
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
                        <CreditCard size={16} />
                        Browse Services
                    </Link>
                </div>
            </div>
        </main>
    );
}
