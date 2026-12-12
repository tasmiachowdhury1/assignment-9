import Link from "next/link";
import { Suspense } from "react";
import { getServices, type Service } from "@/lib/api";

interface Props {
    searchParams: Promise<{
        search?: string;
        q?: string;
        category?: string;
        serviceMode?: string;
        sort?: string;
    }>;
}

async function ServicesContent({ searchParams }: Props) {
    const params = await searchParams;

    let services: Service[] = [];
    let error = "";

    try {
        const result = await getServices({
            // The hero search box submits ?q=, the filter bar submits ?search=.
            search: params.search || params.q || "",
            category: params.category || "",
            serviceMode: params.serviceMode || "",
            sort: params.sort || "newest",
        });

        services = result.data;
    } catch (err) {
        console.error("Services loading error:", err);
        error = "Unable to load services. Please check your backend server.";
    }

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#f8f6ff] via-[#f4f1fe] to-[#efe9fb] px-6 py-12">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-10 text-center">
                    <p className="font-semibold uppercase tracking-widest text-purple-600">
                        FixMate Services
                    </p>

                    <h1 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                        Find the Right Repair Service
                    </h1>

                    <p className="mt-4 text-gray-600">
                        Professional repair solutions for your everyday devices.
                    </p>
                </div>

                {/* Filters */}
                <form
                    action="/services"
                    method="GET"
                    className="mb-10 grid gap-4 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm md:grid-cols-4"
                >
                    <input
                        name="search"
                        defaultValue={params.search || params.q || ""}
                        placeholder="Search services..."
                        className="rounded-lg border border-purple-100 p-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                    <select
                        name="category"
                        defaultValue={params.category || ""}
                        className="rounded-lg border border-purple-100 bg-white p-3 outline-none focus:border-purple-500"
                    >
                        <option value="">All Categories</option>
                        <option value="Smartphone">Smartphone</option>
                        <option value="Laptop & PC">Laptop & PC</option>
                        <option value="AC">AC</option>
                        <option value="Refrigerator">Refrigerator</option>
                        <option value="TV">TV</option>
                        <option value="Washing Machine">Washing Machine</option>
                        <option value="Electrical">Electrical</option>
                    </select>

                    <select
                        name="serviceMode"
                        defaultValue={params.serviceMode || ""}
                        className="rounded-lg border border-purple-100 bg-white p-3 outline-none focus:border-purple-500"
                    >
                        <option value="">All Service Modes</option>
                        <option value="Home Visit">Home Visit</option>
                        <option value="Shop Drop-off">Shop Drop-off</option>
                    </select>

                    <select
                        name="sort"
                        defaultValue={params.sort || "newest"}
                        className="rounded-lg border border-purple-100 bg-white p-3 outline-none focus:border-purple-500"
                    >
                        <option value="newest">Newest First</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>

                    <div className="flex flex-wrap gap-3 md:col-span-4">
                        <button
                            type="submit"
                            className="cursor-pointer rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
                        >
                            Search Services
                        </button>

                        <Link
                            href="/services"
                            className="rounded-lg border border-purple-200 px-6 py-3 font-semibold text-purple-700 transition hover:bg-purple-50"
                        >
                            Clear Filters
                        </Link>
                    </div>
                </form>

                {/* Results */}
                <div className="mb-6 text-sm text-gray-600">
                    {services.length} service(s) found
                </div>

                {error ? (
                    <p className="rounded-xl bg-red-100 p-4 text-center text-red-700">
                        {error}
                    </p>
                ) : services.length === 0 ? (
                    <p className="py-16 text-center text-gray-500">
                        No services found. Try changing your filters.
                    </p>
                ) : (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <div
                                key={service._id}
                                className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-52 w-full object-cover"
                                />

                                <div className="p-6">
                                    <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                                        {service.category}
                                    </span>

                                    <h2 className="mt-4 text-xl font-bold text-gray-900">
                                        {service.title}
                                    </h2>

                                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                                        {service.description}
                                    </p>

                                    <div className="mt-4 space-y-2 text-sm text-gray-600">
                                        <p>Duration: {service.estimatedDuration}</p>
                                        <p>Mode: {service.serviceMode}</p>
                                        <p>Area: {service.serviceArea}</p>
                                    </div>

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
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

export default function ServicesPage({ searchParams }: Props) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-gradient-to-b from-[#f8f6ff] to-[#efe9fb] py-20 text-center text-purple-600">
                    Loading services...
                </div>
            }
        >
            <ServicesContent searchParams={searchParams} />
        </Suspense>
    );
}