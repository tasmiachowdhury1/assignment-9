
import Link from "next/link";
import {
    ShieldCheck,
    Wrench,
    Clock,
    HeartHandshake,
    Smartphone,
    Refrigerator,
    Laptop,
    AirVent,
    ArrowRight,
    Target,
    Eye,
    Sparkles,
    Star,
    Heart,
    Plus,
    CircleDot,
    Settings,
    CheckCircle2,
} from "lucide-react";

const services = [
    {
        icon: Smartphone,
        title: "Smartphone Repair",
        description: "Solutions for screen damage, battery issues, and other phone problems.",
    },
    {
        icon: Laptop,
        title: "Laptop & PC Repair",
        description: "Help with hardware issues, upgrades, and computer troubleshooting.",
    },
    {
        icon: AirVent,
        title: "AC Repair",
        description: "Air conditioning maintenance, servicing, and repair solutions.",
    },
    {
        icon: Refrigerator,
        title: "Home Appliance Repair",
        description: "Repair support for refrigerators, TVs, washing machines, and more.",
    },
];

const values = [
    {
        icon: ShieldCheck,
        title: "Trust & Reliability",
        description:
            "We aim to make finding repair services easier through a clear and organized booking experience.",
    },
    {
        icon: Clock,
        title: "Convenience",
        description:
            "Explore available services, compare details, and request repairs in one place.",
    },
    {
        icon: HeartHandshake,
        title: "Customer First",
        description:
            "We focus on making every step of the repair journey simple and user-friendly.",
    },
];

export default function AboutPage() {
    return (
        <main className="overflow-hidden bg-[#faf8ff] text-[#29213d]">

            {/* Hero Section */}
            <section className="relative isolate overflow-hidden px-6 py-24 text-center md:py-32">

                {/* Ambient glow */}
                <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-purple-200/35 blur-[100px]" />
                <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-violet-200/40 blur-[110px]" />

                {/* Doodles */}
                <Sparkles className="pointer-events-none absolute left-[9%] top-24 h-8 w-8 rotate-12 text-purple-300/70" />
                <Star className="pointer-events-none absolute right-[12%] top-32 h-7 w-7 rotate-12 text-purple-300/70" />
                <Plus className="pointer-events-none absolute left-[17%] bottom-24 h-7 w-7 text-purple-300/60" />
                <CircleDot className="pointer-events-none absolute right-[17%] bottom-28 h-8 w-8 text-purple-300/60" />
                <Heart className="pointer-events-none absolute right-[30%] top-20 h-5 w-5 -rotate-12 text-purple-300/60" />

                <div className="relative mx-auto max-w-4xl">

                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-5 py-2 text-sm font-semibold text-purple-700 shadow-sm">
                        <Sparkles size={15} />
                        About FixMate
                    </span>

                    <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-[#29213d] md:text-6xl">
                        Making Repairs
                        <br />
                        <span className="text-purple-600">
                            Simple & Stress-Free
                        </span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
                        FixMate is a repair service platform designed to
                        connect customers with technicians for their
                        everyday device and home appliance repair needs.
                        Finding the right repair service starts here.
                    </p>

                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/services"
                            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
                        >
                            Explore Services
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-7 py-3.5 font-semibold text-purple-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-purple-50"
                        >
                            Contact Us
                        </Link>
                    </div>

                    <div className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-gray-500">
                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-purple-600" />
                            Easy Service Discovery
                        </span>
                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-purple-600" />
                            Convenient Booking
                        </span>
                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-purple-600" />
                            Customer Focused
                        </span>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="relative isolate overflow-hidden bg-white px-6 py-20 md:py-24">

                <Sparkles className="pointer-events-none absolute right-[8%] top-16 h-7 w-7 text-purple-200" />
                <Plus className="pointer-events-none absolute bottom-16 left-[5%] h-8 w-8 text-purple-200" />

                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

                    {/* Story illustration */}
                    <div className="relative mx-auto w-full max-w-xl">

                        <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-purple-100/70 blur-2xl" />
                        <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-violet-100 blur-2xl" />

                        <div className="relative rounded-[2rem] border border-purple-100 bg-[#f5f0ff] p-6 sm:p-10">

                            <div className="rounded-3xl border border-purple-100/80 bg-white p-8 shadow-[0_15px_45px_rgba(91,56,145,0.08)] sm:p-10">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                                    <Wrench size={32} />
                                </div>

                                <h3 className="mt-7 text-3xl font-extrabold text-[#29213d]">
                                    Repair Made
                                    <span className="block text-purple-600">
                                        Easier.
                                    </span>
                                </h3>

                                <p className="mt-4 leading-7 text-gray-500">
                                    One platform for discovering repair
                                    services and managing your repair
                                    requests.
                                </p>

                                <div className="mt-7 space-y-4 border-t border-purple-100 pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                                            <Smartphone size={18} />
                                        </div>
                                        <span className="text-sm font-medium text-gray-600">
                                            Device Repair
                                        </span>
                                        <CheckCircle2 className="ml-auto text-purple-500" size={18} />
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                                            <Settings size={18} />
                                        </div>
                                        <span className="text-sm font-medium text-gray-600">
                                            Home Appliance Services
                                        </span>
                                        <CheckCircle2 className="ml-auto text-purple-500" size={18} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating label */}
                        <div className="absolute -bottom-6 right-2 rounded-2xl border border-purple-100 bg-white px-5 py-4 shadow-lg sm:right-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <HeartHandshake size={21} />
                                </div>
                                <div>
                                    <p className="font-bold text-purple-700">
                                        Your Repair Partner
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Here to make things easier
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Star className="pointer-events-none absolute -right-4 top-10 h-7 w-7 rotate-12 text-purple-300" />
                    </div>

                    {/* Story text */}
                    <div className="pt-5 lg:pt-0">
                        <span className="inline-flex rounded-full border border-purple-100 bg-purple-50 px-5 py-2 text-sm font-semibold text-purple-700">
                            Our Story
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold leading-tight text-[#29213d] md:text-4xl">
                            A Smarter Way to
                            <span className="text-purple-600"> Find Repairs</span>
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600">
                            Finding a suitable technician for a damaged
                            device or home appliance can sometimes be
                            difficult and time-consuming.
                        </p>

                        <p className="mt-5 leading-8 text-gray-600">
                            That's why we created FixMate. Our goal is to
                            bring different repair services together in
                            one convenient platform, allowing customers
                            to explore service categories, view pricing,
                            check estimated durations, and request
                            the repair help they need.
                        </p>

                        <p className="mt-5 leading-8 text-gray-600">
                            Whether it's a smartphone, laptop, air
                            conditioner, or household appliance, FixMate
                            aims to make the repair journey easier.
                        </p>

                        <Link
                            href="/services"
                            className="mt-8 inline-flex items-center gap-2 font-semibold text-purple-700 transition hover:gap-3 hover:text-purple-800"
                        >
                            Discover Our Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="relative isolate overflow-hidden bg-[#faf8ff] px-6 py-20 md:py-24">

                <Sparkles className="pointer-events-none absolute left-[8%] top-16 h-7 w-7 text-purple-200" />
                <Star className="pointer-events-none absolute right-[9%] bottom-16 h-7 w-7 text-purple-200" />

                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="inline-flex rounded-full border border-purple-100 bg-white px-5 py-2 text-sm font-semibold text-purple-700 shadow-sm">
                            What Drives Us
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold text-[#29213d] md:text-4xl">
                            Our Mission & Vision
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500">
                            The purpose and direction behind our commitment
                            to making repair services easier.
                        </p>
                    </div>

                    <div className="grid gap-7 md:grid-cols-2">

                        <div className="group rounded-3xl border border-purple-100 bg-white p-9 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100 md:p-12">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition group-hover:scale-110">
                                <Target size={30} />
                            </div>

                            <h2 className="mt-7 text-2xl font-bold text-[#29213d] md:text-3xl">
                                Our Mission
                            </h2>

                            <p className="mt-5 leading-8 text-gray-600">
                                To simplify the process of finding and
                                booking repair services by creating a
                                convenient platform that connects customers
                                with technicians.
                            </p>

                            <div className="mt-7 h-1 w-16 rounded-full bg-purple-500 transition-all duration-300 group-hover:w-24" />
                        </div>

                        <div className="group rounded-3xl border border-purple-100 bg-white p-9 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100 md:p-12">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition group-hover:scale-110">
                                <Eye size={30} />
                            </div>

                            <h2 className="mt-7 text-2xl font-bold text-[#29213d] md:text-3xl">
                                Our Vision
                            </h2>

                            <p className="mt-5 leading-8 text-gray-600">
                                To build a convenient and accessible repair
                                service ecosystem where customers can
                                discover suitable solutions for their
                                everyday repair needs.
                            </p>

                            <div className="mt-7 h-1 w-16 rounded-full bg-purple-500 transition-all duration-300 group-hover:w-24" />
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="relative isolate overflow-hidden bg-white px-6 py-20 md:py-24">

                <div className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full bg-purple-100/60 blur-[100px]" />
                <Sparkles className="pointer-events-none absolute left-[7%] top-20 h-7 w-7 text-purple-200" />
                <Plus className="pointer-events-none absolute right-[8%] bottom-24 h-8 w-8 text-purple-200" />
                <Heart className="pointer-events-none absolute left-[45%] top-12 h-5 w-5 text-purple-200" />

                <div className="relative mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="inline-flex rounded-full border border-purple-100 bg-purple-50 px-5 py-2 text-sm font-semibold text-purple-700">
                            What We Do
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold text-[#29213d] md:text-4xl">
                            Services for Your Everyday Needs
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500">
                            Explore different repair categories and
                            find the service that matches your needs.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={service.title}
                                    className="group rounded-2xl border border-purple-100 bg-[#faf8ff] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:bg-white hover:shadow-xl hover:shadow-purple-100/70"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition duration-300 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-lg font-bold text-[#29213d]">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        {service.description}
                                    </p>

                                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-purple-700">
                                        Learn More
                                        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-12 text-center">
                        <Link
                            href="/services"
                            className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-6 py-3 font-semibold text-purple-700 shadow-sm transition hover:-translate-y-1 hover:bg-purple-50 hover:shadow-md"
                        >
                            View All Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="relative isolate overflow-hidden bg-[#faf8ff] px-6 py-20 md:py-24">

                <Sparkles className="pointer-events-none absolute right-[8%] top-20 h-7 w-7 text-purple-200" />
                <Star className="pointer-events-none absolute left-[8%] bottom-20 h-7 w-7 text-purple-200" />
                <Plus className="pointer-events-none absolute right-[25%] bottom-12 h-6 w-6 text-purple-200" />

                <div className="relative mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="inline-flex rounded-full border border-purple-100 bg-white px-5 py-2 text-sm font-semibold text-purple-700 shadow-sm">
                            Our Values
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold text-[#29213d] md:text-4xl">
                            What Makes FixMate Different?
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500">
                            We believe a better repair experience starts
                            with simplicity, trust, and convenience.
                        </p>
                    </div>

                    <div className="grid gap-7 md:grid-cols-3">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="group rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/70"
                                >
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 transition duration-300 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white">
                                        <Icon size={30} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-[#29213d]">
                                        {value.title}
                                    </h3>

                                    <p className="mt-4 leading-7 text-gray-500">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="relative isolate overflow-hidden bg-white px-6 py-20 md:py-24">

                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-purple-100 bg-[#f3edff] px-7 py-16 text-center shadow-sm md:px-16">

                    {/* CTA glow */}
                    <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-purple-200/60 blur-[90px]" />
                    <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-violet-200/60 blur-[90px]" />

                    {/* CTA doodles */}
                    <Sparkles className="pointer-events-none absolute left-[10%] top-10 h-8 w-8 text-purple-300" />
                    <Star className="pointer-events-none absolute right-[12%] top-12 h-7 w-7 text-purple-300" />
                    <Heart className="pointer-events-none absolute bottom-10 left-[20%] h-6 w-6 text-purple-300" />
                    <Plus className="pointer-events-none absolute bottom-12 right-[20%] h-7 w-7 text-purple-300" />

                    <div className="relative">
                        <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm">
                            <Wrench size={15} />
                            Let's Get Started
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold text-[#29213d] md:text-4xl">
                            Ready to Make Your Repairs Easier?
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
                            Explore our repair services and find a suitable
                            solution for your devices and home appliances.
                        </p>

                        <Link
                            href="/services"
                            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
                        >
                            Explore Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}
