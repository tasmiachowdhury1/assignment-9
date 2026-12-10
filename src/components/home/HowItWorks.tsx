
import Link from "next/link";
import {
    Search,
    CalendarCheck,
    Wrench,
    CheckCircle,
    ArrowRight,
    ShieldCheck,
    Award,
    Zap,
    Headset,
    Sparkles,
    Star,
    Heart,
    Plus,
    CircleDot,
} from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Discover Services",
        description:
            "Browse our wide range of professional repair services and find the perfect solution for your device.",
        icon: Search,
    },
    {
        number: "02",
        title: "Book Instantly",
        description:
            "Choose your preferred repair service, select a convenient time, and book in just a few clicks.",
        icon: CalendarCheck,
    },
    {
        number: "03",
        title: "Get It Repaired",
        description:
            "Our skilled and certified technicians will take care of your device with expert attention.",
        icon: Wrench,
    },
    {
        number: "04",
        title: "Create & Enjoy",
        description:
            "Get your device back in perfect working condition and enjoy a hassle-free experience.",
        icon: CheckCircle,
    },
];

const benefits = [
    {
        title: "Trusted & Secure",
        description: "Your devices are in safe hands.",
        icon: ShieldCheck,
    },
    {
        title: "Certified Experts",
        description: "Skilled repair professionals.",
        icon: Award,
    },
    {
        title: "Fast & Reliable",
        description: "Quality service, every time.",
        icon: Zap,
    },
    {
        title: "24/7 Support",
        description: "We're always here to help.",
        icon: Headset,
    },
];

export function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="relative isolate overflow-hidden bg-[#faf8ff] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
        >
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-purple-200/50 blur-3xl" />

            <div className="pointer-events-none absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />

            {/* Added Doodles */}
            <div className="pointer-events-none absolute left-8 top-28 z-0 hidden text-purple-400/60 lg:block">
                <Sparkles size={38} strokeWidth={1.5} />
            </div>

            <div className="pointer-events-none absolute right-12 top-36 z-0 rotate-12 text-fuchsia-400/60">
                <Star size={30} strokeWidth={1.5} />
            </div>

            <div className="pointer-events-none absolute left-[5%] top-[48%] z-0 hidden text-violet-400/60 md:block">
                <Plus size={35} strokeWidth={1.5} />
            </div>

            <div className="pointer-events-none absolute right-[5%] top-[55%] z-0 rotate-12 text-purple-400/60">
                <Heart size={30} strokeWidth={1.5} />
            </div>

            <div className="pointer-events-none absolute bottom-32 left-[12%] z-0 text-pink-400/60">
                <CircleDot size={32} strokeWidth={1.5} />
            </div>

            <div className="pointer-events-none absolute bottom-24 right-[15%] z-0 hidden -rotate-12 text-purple-400/60 sm:block">
                <Sparkles size={42} strokeWidth={1.5} />
            </div>

            <div className="pointer-events-none absolute right-[30%] top-20 z-0 text-fuchsia-400/50">
                <Plus size={22} />
            </div>

            <div className="pointer-events-none absolute bottom-16 left-[45%] z-0 rotate-12 text-purple-400/60">
                <Star size={24} strokeWidth={1.5} />
            </div>

            <div className="mx-auto max-w-[1600px]">

                {/* Section Heading */}
                <div className="mx-auto mb-16 max-w-3xl text-center">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-5 py-2.5 text-sm font-bold text-purple-700 shadow-sm backdrop-blur-sm">
                        <Sparkles size={16} className="text-purple-500" />
                        How It Works
                        <Sparkles size={16} className="text-purple-500" />
                    </div>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#17152f] sm:text-4xl lg:text-5xl">
                        Get Your Device Fixed in
                        <br className="hidden sm:block" />
                        Just{" "}
                        <span className="bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                            4 Simple Steps
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        From booking to repair, we make the entire process
                        simple, convenient, and completely hassle-free.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="group relative mt-4"
                            >
                                {/* Connecting Arrow */}
                                {index !== steps.length - 1 && (
                                    <div className="pointer-events-none absolute -right-6 top-[105px] z-20 hidden -translate-y-1/2 text-purple-500 lg:block">
                                        <ArrowRight
                                            size={30}
                                            strokeWidth={2.5}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </div>
                                )}

                                {/* Step Card */}
                                <div className="relative flex h-full flex-col items-center rounded-[28px] border border-purple-100/90 bg-white/75 px-6 pb-8 pt-10 text-center shadow-[0_8px_30px_rgba(76,29,149,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-3 hover:border-purple-200 hover:bg-white hover:shadow-[0_20px_45px_rgba(124,58,237,0.13)]">

                                    {/* Number Badge */}
                                    <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#f6f0ff] bg-gradient-to-br from-violet-600 to-purple-600 text-lg font-extrabold text-white shadow-lg shadow-purple-200">
                                        {index + 1}
                                    </div>

                                    {/* Icon */}
                                    <div className="relative mb-7 flex h-24 w-24 items-center justify-center rounded-[26px] bg-gradient-to-br from-purple-100 via-violet-100 to-fuchsia-100 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">

                                        <div className="absolute inset-2 rounded-[20px] bg-gradient-to-br from-white/80 to-transparent" />

                                        <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 text-white shadow-lg shadow-purple-300/60">
                                            <Icon
                                                size={34}
                                                strokeWidth={2}
                                            />
                                        </div>
                                    </div>

                                    {/* Step Number Label */}
                                    <p className="mb-2 text-xs font-extrabold tracking-[0.2em] text-purple-500">
                                        STEP {step.number}
                                    </p>

                                    {/* Title */}
                                    <h3 className="text-xl font-extrabold text-[#17152f] transition-colors group-hover:text-purple-700">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-3 text-sm leading-7 text-gray-600">
                                        {step.description}
                                    </p>

                                    {/* Bottom Accent */}
                                    <div className="mt-auto flex items-center gap-1 pt-6">
                                        <span className="h-1 w-6 rounded-full bg-purple-300 transition-all duration-300 group-hover:w-10 group-hover:bg-purple-600" />
                                        <span className="h-1 w-2 rounded-full bg-purple-200" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="mt-14 text-center">
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-purple-700 px-8 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(124,58,237,0.25)] transition-all duration-300 hover:-translate-y-1 hover:from-purple-700 hover:to-violet-800 hover:shadow-[0_12px_30px_rgba(124,58,237,0.35)]"
                    >
                        Explore Our Services

                        <ArrowRight
                            size={19}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Trust Benefits */}
                <div className="mt-20 overflow-hidden rounded-[28px] border border-purple-200/80 bg-white/60 shadow-[0_8px_30px_rgba(76,29,149,0.05)] backdrop-blur-md">

                    <div className="grid grid-cols-2 divide-x divide-y divide-purple-200/80 sm:grid-cols-4 sm:divide-y-0">

                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="flex items-center gap-3 px-4 py-6 transition-colors hover:bg-purple-50/70 sm:gap-4 sm:px-5 lg:justify-center lg:px-7"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 to-fuchsia-100 text-purple-700 sm:h-14 sm:w-14">
                                        <Icon size={25} strokeWidth={2.3} />
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-bold text-[#17152f] sm:text-base">
                                            {benefit.title}
                                        </h4>

                                        <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                    </div>
                </div>

            </div>
        </section>
    );
}
