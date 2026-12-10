
import Image from "next/image";
import {
    ShieldCheck,
    Zap,
    Award,
    Headphones,
    BadgeDollarSign,
    HeartHandshake,
    Sparkles,
    Star,
    ArrowUpRight,
    Plus,
    Check,
} from "lucide-react";

const benefits = [
    {
        number: "01",
        title: "Trusted & Secure",
        description:
            "Your service requests and information are handled with care.",
        icon: ShieldCheck,
        color: "bg-violet-100 text-violet-700",
    },
    {
        number: "02",
        title: "Fast Service",
        description:
            "Find available repair services without wasting time.",
        icon: Zap,
        color: "bg-amber-100 text-amber-600",
    },
    {
        number: "03",
        title: "Expert Technicians",
        description:
            "Connect with technicians experienced in device repairs.",
        icon: Award,
        color: "bg-fuchsia-100 text-fuchsia-700",
    },
    {
        number: "04",
        title: "Dedicated Support",
        description:
            "Get assistance throughout your repair booking journey.",
        icon: Headphones,
        color: "bg-indigo-100 text-indigo-700",
    },
    {
        number: "05",
        title: "Transparent Pricing",
        description:
            "See service prices before you decide to book.",
        icon: BadgeDollarSign,
        color: "bg-pink-100 text-pink-700",
    },
    {
        number: "06",
        title: "Customer Satisfaction",
        description:
            "We aim to make every repair experience simple and convenient.",
        icon: HeartHandshake,
        color: "bg-purple-100 text-purple-700",
    },
];

export function WhyChooseFixMate() {
    return (
        <section
            id="about"
            className="relative isolate overflow-hidden bg-[#fcfaff] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
            {/* Background Doodles */}
            <div className="pointer-events-none absolute -right-12 top-10 -z-10 h-64 w-64 rounded-full border border-dashed border-purple-200" />

            <div className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full border border-dashed border-fuchsia-200" />

            <div className="pointer-events-none absolute right-[8%] top-24 rotate-12 text-purple-300">
                <Sparkles size={38} strokeWidth={1.3} />
            </div>

            <div className="pointer-events-none absolute bottom-20 left-[5%] -rotate-12 text-fuchsia-300">
                <Star size={30} strokeWidth={1.5} />
            </div>

            <div className="mx-auto max-w-[1450px]">

                <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

                    {/* LEFT: Purple Technician Panel */}
                    <div className="relative">

                        {/* Outside Doodles */}
                        <div className="absolute -left-5 top-10 z-20 -rotate-12 text-purple-500">
                            <Sparkles size={38} />
                        </div>

                        <div className="absolute -right-4 top-20 z-20 rotate-12 text-fuchsia-500">
                            <Plus size={38} strokeWidth={2.5} />
                        </div>

                        {/* Main Panel */}
                        <div className="relative min-h-[650px] overflow-hidden rounded-[36px] bg-gradient-to-br from-[#321078] via-[#5816b5] to-[#8b32df] p-8 shadow-[0_25px_60px_rgba(88,22,181,0.22)] sm:p-10">

                            {/* Decorative Circles */}
                            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/15" />

                            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-dashed border-white/20" />

                            <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/10" />

                            {/* Doodle Stars */}
                            <Star
                                className="absolute right-16 top-28 rotate-12 text-yellow-300"
                                size={28}
                            />

                            <Sparkles
                                className="absolute bottom-28 right-12 text-pink-300"
                                size={34}
                            />

                            <Plus
                                className="absolute bottom-16 left-12 rotate-12 text-white/50"
                                size={24}
                            />

                            {/* Panel Heading */}
                            <div className="relative z-10">
                                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-purple-100 backdrop-blur-sm">
                                    <Sparkles size={14} />
                                    The FixMate Difference
                                </span>

                                <h2 className="mt-7 max-w-md text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                                    Better Care.
                                    <br />
                                    <span className="text-[#e4b7ff]">
                                        Better Repairs.
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-sm text-sm leading-7 text-purple-100/90 sm:text-base">
                                    Your devices deserve the best care.
                                    We make finding reliable repair services
                                    simple, convenient, and stress-free.
                                </p>
                            </div>

                            {/* Bigger Technician Image */}
                            <div className="relative mx-auto mt-8 h-[420px] w-full max-w-[500px]">

                                {/* Decorative Orbit */}
                                <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/25" />

                                <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />

                                {/* Technician */}
                                <Image
                                    src="/Images/Smiling%20FixMate%20Technician%20in%20Purple%20Uniform.png"
                                    alt="Smiling FixMate technician wearing a purple uniform"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 500px"
                                    className="relative z-10 object-contain object-bottom"
                                    priority
                                />

                                {/* Floating Doodles */}
                                <Zap
                                    className="absolute left-3 top-16 z-20 text-yellow-300"
                                    size={32}
                                />

                                <ShieldCheck
                                    className="absolute right-3 top-20 z-20 text-white"
                                    size={30}
                                />

                                <Sparkles
                                    className="absolute bottom-12 right-7 z-20 text-pink-200"
                                    size={32}
                                />

                                <Star
                                    className="absolute bottom-14 left-7 z-20 text-yellow-300"
                                    size={27}
                                />

                                {/* Check Badge */}
                                <div className="absolute bottom-5 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-white text-purple-700 shadow-lg">
                                    <Check size={25} />
                                </div>
                            </div>

                            {/* Bottom Text - Below Technician Image */}
                            <div className="relative z-20 mt-5 flex items-center justify-between border-t border-white/20 pt-5">
                                <p className="text-sm font-semibold text-white">
                                    Your device. Our priority.
                                </p>

                                <div className="flex items-center gap-1 text-yellow-300">
                                    <Star size={15} fill="currentColor" />
                                    <Star size={15} fill="currentColor" />
                                    <Star size={15} fill="currentColor" />
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* RIGHT: Benefits Section */}
                    <div>

                        {/* Section Heading */}
                        <div className="mb-9">
                            <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-700">
                                <Sparkles size={15} />
                                Why Choose FixMate?
                            </span>

                            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#19152f] sm:text-4xl lg:text-[42px]">
                                We Make Repairs
                                <span className="block bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                                    Easier For You.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                                More than just a repair platform. We bring
                                convenience, transparency, and reliable
                                service together in one place.
                            </p>
                        </div>

                        {/* Benefits List */}
                        <div className="grid gap-x-8 sm:grid-cols-2">

                            {benefits.map((benefit) => {
                                const Icon = benefit.icon;

                                return (
                                    <div
                                        key={benefit.number}
                                        className="group flex gap-4 border-b border-purple-100 py-5 transition-all duration-300 hover:border-purple-300"
                                    >
                                        {/* Icon */}
                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${benefit.color} transition duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                                        >
                                            <Icon size={24} strokeWidth={2} />
                                        </div>

                                        {/* Text */}
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-[15px] font-bold text-[#201a38] transition-colors group-hover:text-purple-700">
                                                    {benefit.title}
                                                </h3>

                                                <span className="text-[10px] font-bold text-purple-300">
                                                    {benefit.number}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-[13px]">
                                                {benefit.description}
                                            </p>
                                        </div>

                                        {/* Hover Arrow */}
                                        <ArrowUpRight
                                            size={17}
                                            className="mt-1 shrink-0 text-purple-300 opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                                        />
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
