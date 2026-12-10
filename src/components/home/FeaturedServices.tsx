
import Image from "next/image";
import Link from "next/link";
import { getFeaturedServices, type Service } from "@/lib/api";

export async function FeaturedServices() {
    let services: Service[] = [];

    try {
        services = await getFeaturedServices();
    } catch (error) {
        console.error("Failed to load featured services:", error);
    }

    return (
        <section className="mx-auto max-w-[1600px] px-6 py-20">
            <div className="mb-12 text-center">
                <p className="font-semibold uppercase tracking-widest text-purple-600">
                    What We Offer
                </p>

                <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                    Popular Repair Services
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-gray-600">
                    Professional repair solutions for your smartphones,
                    computers, and home appliances.
                </p>
            </div>

            {services.length === 0 ? (
                <p className="text-center text-gray-600">
                    No services available right now.
                </p>
            ) : (
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {services.slice(0, 6).map((service) => (
                        <article
                            key={service._id}
                            className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            {/* Image */}
                            <div className="relative h-56 w-full overflow-hidden bg-purple-50">
                                {service.image ? (
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition duration-500 hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-purple-400">
                                        Image unavailable
                                    </div>
                                )}
                            </div>

                            {/* Details */}
                            <div className="p-6">
                                <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                                    {service.category}
                                </span>

                                <h3 className="mt-4 text-xl font-bold text-gray-900">
                                    {service.title}
                                </h3>

                                <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                                    {service.description}
                                </p>

                                <div className="mt-5 flex items-center justify-between">
                                    <p className="text-2xl font-bold text-purple-700">
                                        ${service.basePrice}
                                    </p>

                                    <Link
                                        href={`/services/${service._id}`}
                                        className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-700"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <div className="mt-12 text-center">
                <Link
                    href="/services"
                    className="inline-block rounded-lg border-2 border-purple-600 px-8 py-3 font-semibold text-purple-700 transition hover:bg-purple-600 hover:text-white"
                >
                    Explore All Services
                </Link>
            </div>
        </section>
    );
}
