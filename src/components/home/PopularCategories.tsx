
import Link from "next/link";
import {
    Smartphone,
    Laptop,
    Snowflake,
    Refrigerator,
    Tv,
    WashingMachine,
    Zap,
    ArrowRight,
    Wrench,
    Sparkles,
    Star,
    Settings,
    Plus,
    CircleDot,
} from "lucide-react";

const categories = [
    {
        name: "Smartphone",
        description: "Screen, battery & charging port repairs",
        icon: Smartphone,
        color: "from-violet-100 to-purple-50",
        iconColor: "text-purple-600",
        glow: "group-hover:shadow-purple-200/70",
    },
    {
        name: "Laptop & PC",
        description: "Servicing, upgrades & hardware fixes",
        icon: Laptop,
        color: "from-indigo-100 to-blue-50",
        iconColor: "text-indigo-600",
        glow: "group-hover:shadow-indigo-200/70",
    },
    {
        name: "AC",
        description: "Cooling, gas refill & deep cleaning",
        icon: Snowflake,
        color: "from-sky-100 to-cyan-50",
        iconColor: "text-sky-600",
        glow: "group-hover:shadow-sky-200/70",
    },
    {
        name: "Refrigerator",
        description: "Compressor, thermostat & leak repair",
        icon: Refrigerator,
        color: "from-teal-100 to-emerald-50",
        iconColor: "text-teal-600",
        glow: "group-hover:shadow-teal-200/70",
    },
    {
        name: "TV",
        description: "Panel, sound & smart TV diagnostics",
        icon: Tv,
        color: "from-fuchsia-100 to-pink-50",
        iconColor: "text-fuchsia-600",
        glow: "group-hover:shadow-fuchsia-200/70",
    },
    {
        name: "Washing Machine",
        description: "Drum, motor & drainage servicing",
        icon: WashingMachine,
        color: "from-amber-100 to-yellow-50",
        iconColor: "text-amber-600",
        glow: "group-hover:shadow-amber-200/70",
    },
    {
        name: "Electrical",
        description: "Wiring, sockets & fixture installation",
        icon: Zap,
        color: "from-rose-100 to-orange-50",
        iconColor: "text-rose-600",
        glow: "group-hover:shadow-rose-200/70",
    },
];

export function PopularCategories() {
    return (
        <section className="relative isolate overflow-hidden bg-[#faf8ff] px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-purple-200/40 blur-[100px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-200/40 blur-[110px]" />

            {/* Decorative doodles */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden text-purple-300">

                {/* Top left sparkle */}
                <Sparkles
                    size={35}
                    strokeWidth={1.4}
                    className="absolute left-[5%] top-[9%] rotate-[-15deg] opacity-60"
                />

                {/* Top right star */}
                <Star
                    size={29}
                    strokeWidth={1.5}
                    className="absolute right-[8%] top-[12%] rotate-12 opacity-60"
                />

                {/* Floating wrench */}
                <Wrench
                    size={43}
                    strokeWidth={1.3}
                    className="absolute right-[3%] top-[36%] rotate-[-28deg] opacity-35"
                />

                {/* Left side gear */}
                <Settings
                    size={48}
                    strokeWidth={1.2}
                    className="absolute -left-2 top-[53%] rotate-12 opacity-30"
                />

                {/* Lightning bolt */}
                <Zap
                    size={33}
                    strokeWidth={1.5}
                    className="absolute bottom-[18%] right-[7%] rotate-12 opacity-45"
                />

                {/* Bottom left sparkle */}
                <Sparkles
                    size={27}
                    strokeWidth={1.4}
                    className="absolute bottom-[8%] left-[13%] rotate-12 opacity-50"
                />

                {/* Little plus signs */}
                <Plus
                    size={22}
                    className="absolute left-[28%] top-[5%] rotate-12 opacity-40"
                />

                <Plus
                    size={19}
                    className="absolute bottom-[12%] right-[30%] -rotate-12 opacity-40"
                />

                {/* Small dotted doodle */}
                <div className="absolute right-[17%] top-[23%] grid grid-cols-3 gap-2 opacity-40">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <CircleDot key={i} size={8} />
                    ))}
                </div>

                {/* Hand-drawn circles */}
                <div className="absolute left-[2%] top-[31%] h-16 w-16 rotate-[-20deg] rounded-full border-2 border-dashed border-purple-300/60" />

                <div className="absolute bottom-[25%] right-[2%] h-20 w-20 rotate-12 rounded-full border-2 border-dashed border-purple-300/50" />

                {/* Curved decorative lines */}
                <svg
                    className="absolute left-[15%] top-[17%] h-20 w-28 rotate-12 opacity-40"
                    viewBox="0 0 120 80"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M5 60 C30 5 75 5 110 35"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="5 7"
                    />
                </svg>

                <svg
                    className="absolute bottom-[8%] right-[14%] h-16 w-24 -rotate-12 opacity-40"
                    viewBox="0 0 100 60"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M5 45 Q45 0 95 35"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="4 6"
                    />
                </svg>
            </div>

            <div className="relative mx-auto max-w-[1500px]">

                {/* Heading */}
                <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 shadow-sm shadow-purple-100/50">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                                <Wrench size={13} />
                            </span>

                            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-purple-700">
                                Popular Categories
                            </span>

                            <Sparkles size={14} className="text-purple-400" />
                        </div>

                        <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-[#29213d] sm:text-4xl lg:text-[46px]">
                            What do you need{" "}
                            <span className="relative inline-block text-purple-600">
                                fixed today?
                                <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-purple-200/80" />
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                            From everyday electronics to essential home
                            appliances, find the right repair service and
                            connect with skilled, verified technicians.
                        </p>
                    </div>

                    <Link
                        href="/services"
                        className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-purple-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-purple-200/70 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
                    >
                        Explore All Services

                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                            <ArrowRight size={16} />
                        </span>
                    </Link>
                </div>

                {/* Category cards */}
                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-7">
                    {categories.map((category, index) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.name}
                                href={`/services?category=${encodeURIComponent(category.name)}`}
                                className={`group relative flex min-h-[245px] flex-col overflow-hidden rounded-[1.6rem] border border-purple-100/80 bg-white p-5 shadow-[0_8px_30px_rgba(76,29,149,0.045)] transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl ${category.glow}`}
                            >
                                {/* Card doodle */}
                                <div className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full border border-dashed border-purple-200/70 transition duration-500 group-hover:scale-125 group-hover:rotate-45" />

                                <Sparkles
                                    size={17}
                                    className="pointer-events-none absolute right-5 top-7 rotate-12 text-purple-200 transition duration-300 group-hover:scale-125 group-hover:text-purple-400"
                                />

                                {/* Soft card glow */}
                                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-purple-100/50 blur-2xl transition duration-500 group-hover:scale-150 group-hover:bg-purple-200/60" />

                                {/* Icon */}
                                <div className="relative flex items-center justify-between">
                                    <span
                                        className={`flex h-[58px] w-[58px] items-center justify-center rounded-2xl bg-gradient-to-br ${category.color} ${category.iconColor} shadow-sm transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110`}
                                    >
                                        <Icon size={27} strokeWidth={1.8} />
                                    </span>

                                    <span className="text-[11px] font-bold tracking-widest text-purple-200 transition group-hover:text-purple-400">
                                        0{index + 1}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="relative mt-6">
                                    <h3 className="text-[15px] font-extrabold leading-snug text-[#29213d] transition group-hover:text-purple-700">
                                        {category.name}
                                    </h3>

                                    <p className="mt-2 text-[12px] leading-[1.7] text-gray-400">
                                        {category.description}
                                    </p>
                                </div>

                                {/* Bottom link */}
                                <div className="relative mt-auto flex items-center justify-between border-t border-purple-50 pt-4">
                                    <span className="text-[11px] font-bold text-purple-600">
                                        View services
                                    </span>

                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition duration-300 group-hover:translate-x-1 group-hover:bg-purple-600 group-hover:text-white">
                                        <ArrowRight size={14} />
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Bottom note */}
                <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-xs font-medium text-gray-400">
                    <Sparkles size={14} className="text-purple-400" />
                    <span>Find the right service for every repair need.</span>
                    <span className="hidden text-purple-200 sm:inline">•</span>
                    <span className="text-purple-600">
                        Simple. Reliable. FixMate.
                    </span>
                </div>
            </div>
        </section>
    );
}
