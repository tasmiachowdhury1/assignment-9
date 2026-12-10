
import Link from "next/link";
import { Wrench, ArrowUpRight } from "lucide-react";

export function Footer() {
    const services = [
        {
            name: "Smartphone Repair",
            category: "Smartphone",
        },
        {
            name: "Laptop & PC Repair",
            category: "Laptop & PC",
        },
        {
            name: "AC Servicing",
            category: "AC",
        },
        {
            name: "Refrigerator Repair",
            category: "Refrigerator",
        },
        {
            name: "TV Repair",
            category: "TV",
        },
        {
            name: "Washing Machine Repair",
            category: "Washing Machine",
        },
        {
            name: "Electrical Repair",
            category: "Electrical",
        },
    ];

    return (
        <footer className="border-t border-purple-100 bg-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">

                {/* Brand */}
                <div>
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white">
                            <Wrench size={23} />
                        </div>

                        <span className="text-2xl font-extrabold text-gray-900">
                            Fix<span className="text-purple-600">Mate</span>
                        </span>
                    </Link>

                    <p className="mt-5 max-w-xs text-sm leading-7 text-gray-500">
                        Your trusted partner for smart device and home appliance
                        repairs. Find reliable technicians and get your devices
                        working again.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900">
                        Quick Links
                    </h3>

                    <ul className="mt-5 space-y-3 text-sm text-gray-600">
                        <li>
                            <Link href="/" className="transition hover:text-purple-600">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link href="/about" className="transition hover:text-purple-600">
                                About Us
                            </Link>
                        </li>

                        <li>
                            <Link href="/contact" className="transition hover:text-purple-600">
                                Contact Us
                            </Link>
                        </li>

                        <li>
                            <Link href="/services" className="transition hover:text-purple-600">
                                Services
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900">
                        Our Services
                    </h3>

                    <ul className="mt-5 space-y-3 text-sm text-gray-600">
                        {services.map((service) => (
                            <li key={service.category}>
                                <Link
                                    href={`/services?category=${encodeURIComponent(service.category)}`}
                                    className="transition hover:text-purple-600"
                                >
                                    {service.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Get Started */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900">
                        Get Started
                    </h3>

                    <p className="mt-5 text-sm leading-7 text-gray-500">
                        Need a repair? Explore our services and find the right
                        solution for your device.
                    </p>

                    <Link
                        href="/services"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        Explore Services
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center sm:flex-row">
                    <p className="text-sm text-gray-500">
                        © 2026 FixMate. All rights reserved.
                    </p>

                    <p className="text-sm font-medium text-purple-700">
                        Making Repairs Simple & Reliable 💜
                    </p>
                </div>
            </div>
        </footer>
    );
}
