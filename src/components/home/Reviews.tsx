
import {
    Star,
    Quote,
    Sparkles,
    Heart,
    MessageCircle,
    ThumbsUp,
} from "lucide-react";

const reviews = [
    {
        name: "Ayesha Rahman",
        location: "Dhaka, Bangladesh",
        initials: "AR",
        review:
            "The booking process was really simple. I found a technician for my phone repair without any hassle.",
        color: "from-pink-400 to-purple-500",
    },
    {
        name: "Rafi Hasan",
        location: "Chattogram, Bangladesh",
        initials: "RH",
        review:
            "I liked how easy it was to explore different repair services and compare their starting prices.",
        color: "from-violet-500 to-indigo-500",
    },
    {
        name: "Nusrat Jahan",
        location: "Sylhet, Bangladesh",
        initials: "NJ",
        review:
            "A convenient platform for finding appliance repair services. The whole experience felt straightforward.",
        color: "from-fuchsia-400 to-pink-500",
    },
];

export function CustomerReviews() {
    return (
        <section className="relative isolate overflow-hidden bg-[#faf8ff] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

            {/* Background Doodles */}
            <div className="pointer-events-none absolute -left-20 top-20 -z-10 h-72 w-72 rounded-full border border-dashed border-purple-200" />

            <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full border border-dashed border-fuchsia-200" />

            <Sparkles
                className="pointer-events-none absolute left-[8%] top-24 rotate-12 text-purple-300"
                size={38}
                strokeWidth={1.5}
            />

            <Star
                className="pointer-events-none absolute right-[10%] top-32 rotate-12 text-fuchsia-300"
                size={30}
                strokeWidth={1.5}
            />

            <Heart
                className="pointer-events-none absolute bottom-24 left-[12%] -rotate-12 text-pink-300"
                size={28}
                strokeWidth={1.5}
            />

            <div className="mx-auto max-w-[1250px]">

                {/* Heading */}
                <div className="relative mx-auto mb-16 max-w-2xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-5 py-2 text-sm font-bold text-purple-700 shadow-sm">
                        <MessageCircle size={15} />
                        Real Experiences, Real Smiles
                    </span>

                    <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#19152f] sm:text-4xl lg:text-5xl">
                        Loved by Our
                        <span className="block bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                            Happy Customers.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                        Every repair has a story. See what people are saying
                        about their experience with FixMate.
                    </p>

                    <Sparkles
                        className="absolute -right-5 top-0 hidden rotate-12 text-purple-400 sm:block"
                        size={35}
                    />
                </div>

                {/* Review Cards */}
                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

                    {reviews.map((review) => (
                        <article
                            key={review.name}
                            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-purple-100 bg-white p-7 shadow-[0_8px_30px_rgba(76,29,149,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-purple-200 hover:shadow-[0_20px_45px_rgba(124,58,237,0.12)] sm:p-8"
                        >

                            {/* Card Doodles */}
                            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-dashed border-purple-100 transition-transform duration-500 group-hover:scale-110" />

                            <div className="pointer-events-none absolute -right-5 top-12 h-24 w-24 rounded-full border border-purple-100" />

                            <Sparkles
                                className="absolute right-8 top-8 text-purple-200 transition-transform duration-500 group-hover:rotate-45"
                                size={25}
                            />

                            {/* Quote Icon */}
                            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-fuchsia-100 text-purple-700 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                                <Quote size={29} />
                            </div>

                            {/* Stars */}
                            <div className="relative mt-7 flex items-center gap-1 text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={17}
                                        fill="currentColor"
                                    />
                                ))}

                                <span className="ml-2 text-xs font-semibold text-gray-400">
                                    5.0
                                </span>
                            </div>

                            {/* Review */}
                            <p className="relative mt-6 min-h-[112px] flex-1 text-base leading-8 text-gray-600">
                                “{review.review}”
                            </p>

                            {/* Divider */}
                            <div className="relative my-7 border-t border-purple-100" />

                            {/* Customer Details */}
                            <div className="relative flex items-center gap-4">

                                {/* Avatar */}
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${review.color} text-sm font-extrabold text-white shadow-md ring-4 ring-purple-50`}>
                                    {review.initials}
                                </div>

                                <div className="min-w-0">
                                    <h3 className="font-bold text-[#201a38] transition-colors group-hover:text-purple-700">
                                        {review.name}
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-400">
                                        {review.location}
                                    </p>
                                </div>

                                <div className="ml-auto text-purple-300">
                                    <ThumbsUp size={21} />
                                </div>
                            </div>

                            {/* Feedback Label */}
                            <div className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-purple-50 px-3 py-1.5 text-[11px] font-semibold text-purple-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                                Customer Feedback
                            </div>

                        </article>
                    ))}

                </div>

                {/* Bottom Message */}
                <div className="relative mt-16 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">

                    <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                                key={i}
                                size={19}
                                fill="currentColor"
                            />
                        ))}
                    </div>

                    <p className="text-sm font-medium text-gray-600">
                        Your experience matters to us. Thank you for choosing{" "}
                        <span className="font-bold text-purple-700">
                            FixMate!
                        </span>
                    </p>

                    <Sparkles
                        className="hidden text-purple-400 sm:block"
                        size={20}
                    />
                </div>

            </div>
        </section>
    );
}
