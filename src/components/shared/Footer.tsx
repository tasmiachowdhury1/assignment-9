
import Link from "next/link";
import {
    Wrench,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";

const socialLinks = [
    {
        name: "X",
        href: "https://x.com/",
        path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    },
    {
        name: "Facebook",
        href: "https://facebook.com/",
        path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com/",
        path: "M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.06h4.52V23H.24V8.06zM8.34 8.06h4.33v2.04h.06c.6-1.14 2.08-2.35 4.28-2.35 4.58 0 5.42 3.01 5.42 6.93V23h-4.52v-7.32c0-1.75-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34V8.06z",
    },
    {
        name: "YouTube",
        href: "https://youtube.com/",
        path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
    },
];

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

                <div>
                    <h3 className="text-lg font-bold text-gray-900">
                        Contact Us
                    </h3>

                    <ul className="mt-5 space-y-4 text-sm text-gray-600">
                        <li className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                                <Mail size={16} />
                            </span>

                            <span className="pt-1.5 break-all">
                                <a
                                    href="mailto:support@fixmate.com"
                                    className="transition hover:text-purple-600"
                                >
                                    support@fixmate.com
                                </a>
                            </span>
                        </li>

                        <li className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                                <Phone size={16} />
                            </span>

                            <a
                                href="tel:+8801700000000"
                                className="pt-1.5 transition hover:text-purple-600"
                            >
                                +880 1700-000000
                            </a>
                        </li>

                        <li className="flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                                <MapPin size={16} />
                            </span>

                            <span className="pt-1.5 leading-6">
                                House 42, Road 7, Dhanmondi,
                                <br />
                                Dhaka 1205, Bangladesh
                            </span>
                        </li>
                    </ul>

                    <div className="mt-6 flex items-center gap-3">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`FixMate on ${social.name}`}
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-purple-100 bg-white text-gray-500 transition hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-600 hover:text-white"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    className="h-4 w-4 fill-current"
                                >
                                    <path d={social.path} />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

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
