import { getServiceById } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

interface Props {
    params: Promise<{ id: string }>;
}

async function ServiceDetailsContent({ params }: Props) {
    const { id } = await params;

    let service;

    try {
        service = await getServiceById(id);
    } catch {
        notFound();
    }

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#f8f6ff] via-[#f4f1fe] to-[#efe9fb] px-5 py-12 md:px-8">
            <div className="mx-auto max-w-6xl">

                <Link
                    href="/services"
                    className="mb-8 inline-flex items-center gap-2 font-semibold text-purple-700 transition hover:text-pink-600"
                >
                    ← Back to Services
                </Link>

                <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-100/50">

                    <div className="relative h-64 w-full overflow-hidden bg-purple-50 md:h-[420px]">
                        <img
                            src={service.image}
                            alt={service.title}
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute left-6 top-6">
                            <span className="rounded-full border border-white/50 bg-white/90 px-5 py-2 text-sm font-bold text-purple-700 shadow-md backdrop-blur-md">
                                {service.category}
                            </span>
                        </div>
                    </div>

                    <div className="p-6 md:p-10">

                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                            <div className="max-w-3xl">
                                <p className="font-semibold uppercase tracking-widest text-purple-600">
                                    FixMate Repair Service
                                </p>

                                <h1 className="mt-3 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
                                    {service.title}
                                </h1>

                                <p className="mt-5 leading-8 text-gray-600">
                                    {service.description}
                                </p>
                            </div>

                            <div className="min-w-40 rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 p-6">
                                <p className="text-sm font-medium text-gray-500">
                                    Starting Price
                                </p>

                                <p className="mt-2 text-3xl font-extrabold text-purple-700">
                                    ${service.basePrice}
                                </p>
                            </div>
                        </div>

                        <div className="mt-10">
                            <h2 className="text-2xl font-bold text-gray-900">
                                Service Information
                            </h2>

                            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                                <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
                                    <p className="text-sm font-medium text-gray-500">
                                        Estimated Duration
                                    </p>
                                    <p className="mt-2 font-bold text-gray-900">
                                        {service.estimatedDuration}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
                                    <p className="text-sm font-medium text-gray-500">
                                        Service Mode
                                    </p>
                                    <p className="mt-2 font-bold text-gray-900">
                                        {service.serviceMode}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
                                    <p className="text-sm font-medium text-gray-500">
                                        Service Area
                                    </p>
                                    <p className="mt-2 font-bold text-gray-900">
                                        {service.serviceArea}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5 sm:col-span-2 lg:col-span-3">
                                    <p className="text-sm font-medium text-gray-500">
                                        Assigned Technician
                                    </p>
                                    <p className="mt-2 font-bold text-gray-900">
                                        {service.technicianName}
                                    </p>
                                </div>

                            </div>
                        </div>

                        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 p-6 text-center sm:flex-row sm:text-left">
                            <div>
                                <h2 className="text-xl font-bold text-white">
                                    Need this repair service?
                                </h2>
                                <p className="mt-1 text-sm text-purple-100">
                                    FixMate makes finding repair services easier.
                                </p>
                            </div>

                            <Link
                                href="/services"
                                className="shrink-0 rounded-xl bg-white px-6 py-3 font-bold text-purple-700 shadow-md transition hover:bg-purple-50"
                            >
                                Explore More Services
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}

export default function ServiceDetails({ params }: Props) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-gradient-to-b from-[#f8f6ff] to-[#efe9fb] py-20 text-center font-semibold text-purple-600">
                    Loading service details...
                </div>
            }
        >
            <ServiceDetailsContent params={params} />
        </Suspense>
    );
}