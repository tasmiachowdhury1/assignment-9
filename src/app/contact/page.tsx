
"use client";

import {
    Mail,
    MessageCircle,
    Send,
    MapPin,
    Clock,
    Sparkles,
    Star,
    Heart,
    Plus,
} from "lucide-react";

export default function ContactPage() {
    return (
        <main className="relative isolate overflow-hidden bg-[#f3effc] px-4 py-16 sm:px-6 lg:px-8">
            {/* Ambient glow decorations */}
            <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-purple-200/30 blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 top-80 -z-10 h-80 w-80 rounded-full bg-violet-200/30 blur-[110px]" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/40 blur-[100px]" />

            {/* Decorative doodles */}
            <Sparkles className="pointer-events-none absolute left-[8%] top-32 h-7 w-7 text-purple-300/60" />
            <Star className="pointer-events-none absolute right-[10%] top-48 h-6 w-6 rotate-12 text-purple-300/60" />
            <Heart className="pointer-events-none absolute bottom-32 left-[10%] h-6 w-6 -rotate-12 text-purple-300/50" />
            <Plus className="pointer-events-none absolute bottom-40 right-[12%] h-7 w-7 text-purple-300/60" />

            <div className="relative mx-auto max-w-6xl">
                {/* Heading */}
                <div className="mb-12 text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-semibold text-purple-600 shadow-sm">
                        <MessageCircle size={16} />
                        Contact Us
                    </span>

                    <h1 className="mb-4 text-3xl font-bold tracking-tight text-[#29213d] sm:text-4xl lg:text-5xl">
                        We'd Love to{" "}
                        <span className="text-purple-600">Hear From You</span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        Have a question or need help? We're always happy to assist you.
                        Reach out to us and our team will get back to you.
                    </p>
                </div>

                {/* Contact card */}
                <div className="grid overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-[0_12px_45px_rgba(91,56,145,0.08)] md:grid-cols-2">
                    {/* Left contact information */}
                    <div className="bg-[#ded2f7] p-7 sm:p-10 lg:p-12">
                        <div className="mb-9">
                            <span className="mb-3 inline-flex rounded-full border border-purple-100 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-600">
                                Get in touch
                            </span>

                            <h2 className="mb-3 text-2xl font-bold text-[#29213d] sm:text-3xl">
                                Let's Connect!
                            </h2>

                            <p className="max-w-sm leading-7 text-gray-600">
                                We're here to make your repair experience simple and
                                stress-free. Contact us whenever you need assistance.
                            </p>
                        </div>

                        <div className="space-y-7">
                            {/* Email */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-white text-purple-600 shadow-sm">
                                    <Mail size={21} />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-semibold text-[#29213d]">
                                        Email Support
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        support@fixmate.com
                                    </p>
                                </div>
                            </div>

                            {/* Customer assistance */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-white text-purple-600 shadow-sm">
                                    <MessageCircle size={21} />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-semibold text-[#29213d]">
                                        Customer Assistance
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        We're ready to help with your questions.
                                    </p>
                                </div>
                            </div>

                            {/* Support hours */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-white text-purple-600 shadow-sm">
                                    <Clock size={21} />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-semibold text-[#29213d]">
                                        Support Hours
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Saturday – Thursday, 9 AM – 6 PM
                                    </p>
                                </div>
                            </div>

                            {/* Service area */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-white text-purple-600 shadow-sm">
                                    <MapPin size={21} />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-semibold text-[#29213d]">
                                        Our Service Area
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Dhaka, Bangladesh
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right contact form */}
                    <div className="bg-white p-7 sm:p-10 lg:p-12">
                        <div className="mb-8">
                            <h2 className="mb-2 text-2xl font-bold text-[#29213d]">
                                Send Us a Message
                            </h2>
                            <p className="text-sm leading-6 text-gray-500">
                                Fill out the form below and we'll get back to you as soon as
                                possible.
                            </p>
                        </div>

                        <form className="space-y-5">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-semibold text-[#29213d]"
                                >
                                    Your Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    required
                                    className="w-full rounded-xl border border-purple-300 bg-[#faf8ff] px-4 py-3 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-[#29213d]"
                                >
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-xl border border-purple-300 bg-[#faf8ff] px-4 py-3 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-2 block text-sm font-semibold text-[#29213d]"
                                >
                                    Subject
                                </label>
                                <input
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    placeholder="What is this about?"
                                    required
                                    className="w-full rounded-xl border border-purple-300 bg-[#faf8ff] px-4 py-3 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-semibold text-[#29213d]"
                                >
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full resize-none rounded-xl border border-purple-300 bg-[#faf8ff] px-4 py-3 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 font-semibold text-white shadow-md shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg cursor-pointer"
                            >
                                Send Message
                                <Send size={18} />
                            </button>

                            <p className="text-center text-xs text-gray-400">
                                We appreciate you reaching out to FixMate!
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
