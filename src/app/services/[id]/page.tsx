
import { Suspense } from "react";
import Link from "next/link";
import { getServiceById } from "@/lib/api";
import BookingForm from "@/components/service/BookingForm";
import RequestRepairButton from "@/components/service/RequestRepairButton";
import {
    ArrowLeft,
    ArrowRight,
    Clock,
    MapPin,
    ShieldCheck,
    Wrench,
    Sparkles,
    CheckCircle2,
    CalendarDays,
    BadgeCheck,
    Star,
} from "lucide-react";

interface ServiceDetailsPageProps {
    params: Promise<{ id: string }>;
}

async function ServiceDetailsContent({
    params,
}: ServiceDetailsPageProps) {
    const { id } = await params;

    let service;

    try {
        service = await getServiceById(id);
    } catch {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf8ff] px-5 py-20">
                <div className="w-full max-w-lg rounded-[2rem] border border-purple-100 bg-white p-10 text-center shadow-xl shadow-purple-100/50">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                        <Wrench size={30} />
                    </div>

                    <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Service Not Found
                    </h1>

                    <p className="mt-3 leading-7 text-gray-500">
                        Sorry, this service may no longer be available.
                        Explore our other services to find the right solution.
                    </p>

                    <Link
                        href="/services"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-bold text-white transition hover:bg-purple-700"
                    >
                        Explore Services <ArrowRight size={18} />
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#faf8ff]">
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-48 top-40 h-96 w-96 rounded-full bg-purple-200/40 blur-[120px]" />

            <div className="pointer-events-none absolute -right-48 top-[650px] h-96 w-96 rounded-full bg-violet-200/40 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-5 py-10 md:py-14">

                {/* Breadcrumb */}
                <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-5 py-3 text-sm font-bold text-purple-700 shadow-sm transition hover:border-purple-300 hover:shadow-md"
                    >
                        <ArrowLeft
                            size={17}
                            className="transition-transform group-hover:-translate-x-1"
                        />
                        Back to Services
                    </Link>

                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                        <Link href="/" className="hover:text-purple-600">
                            Home
                        </Link>
                        <span>/</span>
                        <Link href="/services" className="hover:text-purple-600">
                            Services
                        </Link>
                        <span>/</span>
                        <span className="text-purple-600">Details</span>
                    </div>
                </div>

                {/* Main section */}
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

                    {/* Image */}
                    <div className="flex h-full items-center">
                        <div className="group relative w-full">
                            <div className="absolute -inset-3 rounded-[2.5rem] bg-purple-200/50 blur-2xl transition duration-500 group-hover:bg-purple-300/50" />

                            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-2xl shadow-purple-200/50">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-[300px] w-full rounded-[1.5rem] object-cover transition duration-700 group-hover:scale-[1.025] sm:h-[400px] lg:h-[510px]"
                                />

                                <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 text-sm font-bold text-gray-800 shadow-lg backdrop-blur-md">
                                    <CheckCircle2 size={17} className="text-green-500" />
                                    Professional Service
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between px-2">
                                <p className="text-sm font-medium text-gray-500">
                                    Quality service, reliable results.
                                </p>

                                <div className="flex items-center gap-1 text-purple-600">
                                    <Star size={14} fill="currentColor" />
                                    <span className="text-xs font-bold">
                                        FixMate Verified
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Service details */}
                    <div className="flex flex-col">

                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-full border border-purple-100 bg-purple-100/70 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-purple-700">
                                {service.category}
                            </span>

                            <span className="flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                Available Service
                            </span>
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-[1.15] tracking-tight text-gray-900 sm:text-5xl">
                            {service.title}
                        </h1>

                        <div className="mt-5 h-1.5 w-16 rounded-full bg-purple-500" />

                        <p className="mt-5 text-base leading-8 text-gray-500">
                            {service.description}
                        </p>

                        {/* Price card */}
                        <div className="relative mt-6 overflow-hidden rounded-2xl border border-purple-200 bg-white px-6 py-5 shadow-md shadow-purple-100/60">
                            <div className="pointer-events-none absolute -right-8 -top-12 h-32 w-32 rounded-full bg-purple-100/80 blur-2xl" />

                            <div className="relative flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600">
                                        <Sparkles size={15} />
                                        Starting Price
                                    </div>

                                    <div className="mt-2 flex items-baseline gap-2">
                                        <span className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                                            ${Number(service.basePrice).toFixed(2)}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Final price depends on repair requirements.
                                    </p>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <Wrench size={23} />
                                </div>
                            </div>
                        </div>

                        {/* Information cards */}
                        <div className="mt-5 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                    <Clock size={21} />
                                </div>

                                <p className="mt-3 text-[10px] font-bold tracking-wider text-gray-400">
                                    ESTIMATED DURATION
                                </p>

                                <p className="mt-1 font-extrabold text-gray-900">
                                    {service.estimatedDuration}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                    <Wrench size={21} />
                                </div>

                                <p className="mt-3 text-[10px] font-bold tracking-wider text-gray-400">
                                    SERVICE MODE
                                </p>

                                <p className="mt-1 font-extrabold capitalize text-gray-900">
                                    {service.serviceMode}
                                </p>
                            </div>

                            <div className="col-span-2 flex items-center gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="text-[10px] font-bold tracking-wider text-gray-400">
                                        SERVICE AREA
                                    </p>

                                    <p className="mt-1 font-extrabold text-gray-900">
                                        {service.serviceArea}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Technician */}
                        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-purple-100 text-purple-600">
                                {service.technician?.image ? (
                                    <img
                                        src={service.technician.image}
                                        alt={
                                            service.technician.name ||
                                            service.technicianName
                                        }
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <Wrench size={22} />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold tracking-wider text-gray-400">
                                    YOUR SERVICE PROVIDER
                                </p>

                                <p className="mt-1 truncate font-extrabold text-gray-900">
                                    {service.technician?.name ||
                                        service.technicianName}
                                </p>

                                {(service.technician?.area ||
                                    service.serviceArea) && (
                                    <p className="mt-1 truncate text-xs font-semibold text-gray-500">
                                        {service.technician?.area ||
                                            service.serviceArea}
                                    </p>
                                )}

                                <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-green-600">
                                    <BadgeCheck size={14} />
                                    Service Professional
                                </p>
                            </div>

                            <ShieldCheck size={24} className="shrink-0 text-purple-500" />
                        </div>

                        {service.technician?.bio && (
                            <p className="mt-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-4 text-sm leading-6 text-gray-600">
                                {service.technician.bio}
                            </p>
                        )}

                        {/* Booking button */}
                        <RequestRepairButton />
                    </div>
                </div>

                {/* Booking form */}
                <section id="booking" className="scroll-mt-24 pt-24">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                            <CalendarDays size={26} />
                        </div>

                        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-purple-600">
                            Get Started Today
                        </p>

                        <h2 className="mt-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                            Ready to Book Your{" "}
                            <span className="text-purple-600">Repair?</span>
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
                            Tell us what needs fixing, provide your details,
                            and choose a convenient date.
                        </p>
                    </div>

                    <div className="mx-auto mt-10 max-w-3xl">
                        <BookingForm
                            serviceId={service._id.toString()}
                            serviceTitle={service.title}
                        />
                    </div>
                </section>

                {/* Bottom link */}
                <div className="mt-16 border-t border-purple-100 pt-9 text-center">
                    <p className="text-sm text-gray-500">
                        Looking for something else?
                    </p>

                    <Link
                        href="/services"
                        className="mt-3 inline-flex items-center gap-2 font-bold text-purple-600 transition hover:text-purple-800"
                    >
                        Explore More Services
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default function ServiceDetailsPage({
    params,
}: ServiceDetailsPageProps) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#faf8ff]">
                    <p className="font-semibold text-purple-600">
                        Loading service details...
                    </p>
                </div>
            }
        >
            <ServiceDetailsContent params={params} />
        </Suspense>
    );
}
