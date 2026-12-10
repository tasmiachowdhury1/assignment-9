
import {
    Plus,
    Sparkles,
    Star,
    Heart,
    CircleDot,
} from "lucide-react";

const questions = [
    {
        question: "How can I book a repair service?",
        answer: "Visit our Services page, choose the repair service you need, open its details, and follow the booking process.",
    },
    {
        question: "How do I know the repair price?",
        answer: "Each service displays a starting price. The final amount may depend on the repair work required.",
    },
    {
        question: "Can I choose between home visits and shop drop-offs?",
        answer: "Yes. You can explore the available service modes and choose the option that suits your needs.",
    },
    {
        question: "How long does a repair take?",
        answer: "Estimated durations are displayed on service details pages. Actual repair time can vary depending on the problem.",
    },
    {
        question: "Can I track my booking?",
        answer: "You can check your booking status from your customer dashboard after signing in.",
    },
    {
        question: "How can I get help with a service?",
        answer: "You can use the contact section below to reach out with your questions or concerns.",
    },
];

export function FAQ() {
    return (
        <section className="relative isolate overflow-hidden bg-[#faf8ff] px-6 py-20 md:py-24">

            {/* Ambient Glow Effects */}
            <div className="pointer-events-none absolute -left-20 top-20 -z-10 h-72 w-72 rounded-full bg-purple-300/50 blur-[100px]" />

            <div className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-fuchsia-300/50 blur-[110px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-200/20 blur-[100px]" />

            {/* Decorative Doodles */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

                <Sparkles className="absolute left-[7%] top-[9%] h-8 w-8 rotate-12 text-purple-300/70" />

                <Star className="absolute right-[9%] top-[12%] h-8 w-8 rotate-12 text-fuchsia-300/70" />

                <Heart className="absolute left-[4%] top-[48%] h-7 w-7 -rotate-12 text-fuchsia-300/60" />

                <CircleDot className="absolute right-[6%] top-[43%] h-9 w-9 text-purple-300/60" />

                <Sparkles className="absolute left-[10%] bottom-[12%] h-7 w-7 -rotate-12 text-purple-300/70" />

                <Star className="absolute right-[11%] bottom-[10%] h-7 w-7 text-fuchsia-300/60" />

                <span className="absolute left-[20%] top-[25%] h-3 w-3 rounded-full border-2 border-purple-300/60" />

                <span className="absolute right-[20%] bottom-[25%] h-4 w-4 rounded-full bg-fuchsia-200/60" />

                <span className="absolute right-[30%] top-[7%] text-3xl font-light text-purple-300/60">
                    +
                </span>

                <span className="absolute left-[25%] bottom-[7%] text-3xl font-light text-fuchsia-300/60">
                    +
                </span>

            </div>

            <div className="relative z-10 mx-auto max-w-4xl">

                {/* Section Heading */}
                <div className="mb-14 text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-5 py-2 text-sm font-semibold text-purple-700">
                        <Sparkles size={15} />
                        Need Help?
                    </span>

                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900 md:text-4xl">
                        Frequently Asked{" "}
                        <span className="text-purple-600">
                            Questions
                        </span>
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Find answers to some common questions about FixMate.
                    </p>

                </div>

                {/* FAQ Accordion */}
                <div className="space-y-4">

                    {questions.map((item) => (
                        <details
                            key={item.question}
                            className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-[0_8px_25px_rgba(124,58,237,0.10)] open:shadow-md"
                        >

                            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-gray-900">

                                <span>{item.question}</span>

                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700 transition duration-300 group-open:rotate-45">
                                    <Plus size={19} />
                                </span>

                            </summary>

                            <p className="mt-5 border-t border-purple-100 pt-4 text-sm leading-7 text-gray-600">
                                {item.answer}
                            </p>

                        </details>
                    ))}

                </div>

            </div>
        </section>
    );
}
