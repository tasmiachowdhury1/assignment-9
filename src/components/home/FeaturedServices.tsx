
import Image from "next/image";
import Link from "next/link";
import { getFeaturedServices, type Service } from "@/lib/api";
import {
    ArrowRight,
    Clock,
    Tag,
    Sparkles,
    Star,
    Heart,
    Plus,
    CircleDot,
} from "lucide-react";

export async function FeaturedServices() {
    let services: Service[] = [];

    try {
        services = await getFeaturedServices();
    } catch (error) {
        console.error("Failed to load featured services:", error);
    }

    return (
        <section className="relative isolate overflow-hidden bg-[#faf7ff] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">

            {/* Decorative Background Shapes */}
            <div className="pointer-events-none absolute -left-12 top-10 -z-10 h-44 w-44 rounded-full bg-purple-100/70 blur-2xl" />
            <div className="pointer-events-none absolute -right-16 bottom-10 -z-10 h-56 w-56 rounded-full bg-fuchsia-100/60 blur-2xl" />

            {/* Doodles */}
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

                <Sparkles className="absolute left-[5%] top-[12%] h-7 w-7 rotate-12 text-purple-300/70" />

                <Star className="absolute right-[8%] top-[10%] h-8 w-8 rotate-12 text-fuchsia-300/70" />

                <Plus className="absolute left-[12%] top-[43%] h-7 w-7 rotate-12 text-purple-300/70" />

                <CircleDot className="absolute right-[5%] top-[40%] h-9 w-9 text-purple-300/60" />

                <Heart className="absolute left-[4%] bottom-[17%] h-7 w-7 -rotate-12 text-fuchsia-300/60" />

                <Sparkles className="absolute right-[12%] bottom-[20%] h-8 w-8 -rotate-12 text-purple-300/70" />

                <Plus className="absolute right-[28%] top-[22%] h-5 w-5 rotate-45 text-fuchsia-300/60" />

                <Star className="absolute left-[25%] bottom-[8%] h-6 w-6 -rotate-12 text-purple-300/60" />

                <div className="absolute left-[45%] top-[8%] h-3 w-3 rounded-full border-2 border-purple-300/60" />

                <div className="absolute right-[22%] bottom-[8%] h-4 w-4 rounded-full bg-fuchsia-200/60" />

            </div>

            <div className="relative z-10 mx-auto max-w-[1600px]">

                {/* Section Heading */}
                <div className="mb-10 text-center">

                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-100/80 px-5 py-2 text-sm font-bold text-purple-700">
                        <Sparkles size={15} />
                        Our Featured Services
                        <Sparkles size={15} />
                    </div>

                    <h2 className="text-3xl font-extrabold tracking-tight text-[#17152f] sm:text-4xl lg:text-[42px]">
                        Popular Repair{" "}
                        <span className="bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                            Services
                        </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
                        Trusted by thousands, our featured services are here
                        to keep your devices running smoothly.
                    </p>
                </div>

                {/* Services Grid */}
                {services.length === 0 ? (
                    <p className="py-10 text-center text-gray-600">
                        No services available right now.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {services.slice(0, 6).map((service) => {

                            const duration =
                                (service as Service & { duration?: string }).duration
                                ?? "Contact for estimate";

                            return (
                                <article
                                    key={service._id}
                                    className="group overflow-hidden rounded-2xl border border-purple-100 bg-white p-1 shadow-[0_4px_12px_rgba(76,29,149,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(124,58,237,0.15)]"
                                >

                                    {/* Service Image */}
                                    <div className="relative h-40 overflow-hidden rounded-xl bg-purple-50 sm:h-36 lg:h-40">

                                        {service.image ? (
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-sm text-purple-400">
                                                Image unavailable
                                            </div>
                                        )}

                                        {/* Category Badge */}
                                        <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm backdrop-blur-sm">
                                            <Tag size={13} />
                                            {service.category}
                                        </div>

                                    </div>

                                    {/* Service Information */}
                                    <div className="px-3 pb-3 pt-3">

                                        <h3 className="text-base font-bold text-[#17152f] transition-colors group-hover:text-purple-700">
                                            {service.title}
                                        </h3>

                                        <p className="mt-1.5 line-clamp-2 min-h-[42px] text-[13px] leading-5 text-gray-600">
                                            {service.description}
                                        </p>

                                        {/* Price, Duration and Button */}
                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                                            <div className="flex items-center gap-3 text-sm">

                                                {/* Price */}
                                                <div className="flex items-center gap-1.5 font-bold text-purple-700">
                                                    <Tag size={15} />
                                                    ${service.basePrice}
                                                </div>

                                                <span className="h-4 w-px bg-purple-200" />

                                                {/* Duration */}
                                                <div className="flex items-center gap-1.5 text-gray-600">
                                                    <Clock size={15} className="text-purple-600" />
                                                    <span className="text-xs">
                                                        {duration}
                                                    </span>
                                                </div>

                                            </div>

                                            {/* Details Button */}
                                            <Link
                                                href={`/services/${service._id}`}
                                                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:from-purple-700 hover:to-purple-800 hover:shadow-md"
                                            >
                                                View Details
                                                <ArrowRight size={14} />
                                            </Link>

                                        </div>
                                    </div>
                                </article>
                            );
                        })}

                    </div>
                )}

                {/* Explore All Services */}
                <div className="mt-10 text-center">
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 rounded-full border-2 border-purple-600 px-7 py-3 text-sm font-bold text-purple-700 transition-all hover:bg-purple-600 hover:text-white"
                    >
                        Explore All Services
                        <ArrowRight size={17} />
                    </Link>
                </div>

            </div>
        </section>
    );
}
