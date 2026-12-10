import {
    Mail,
    MessageCircle,
    Send,
} from "lucide-react";

export function ContactUs() {
    return (
        <section id="contact" className="bg-white px-6 py-20 md:py-24">
            <div className="mx-auto max-w-7xl">

                <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500 shadow-xl lg:grid-cols-2">

                    {/* Left Side */}
                    <div className="p-8 text-white md:p-12">
                        <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-semibold">
                            Get in Touch
                        </span>

                        <h2 className="mt-8 text-3xl font-extrabold md:text-5xl">
                            Have Questions?
                            <br />
                            Let's Talk!
                        </h2>

                        <p className="mt-6 max-w-md leading-8 text-purple-100">
                            Need help finding the right repair service?
                            Have a question about FixMate? We'd love to hear
                            from you.
                        </p>

                        <div className="mt-10 space-y-5">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                                    <MessageCircle size={23} />
                                </div>
                                <div>
                                    <p className="font-semibold">We're here to help</p>
                                    <p className="text-sm text-purple-100">
                                        Questions about our services?
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                                    <Mail size={23} />
                                </div>
                                <div>
                                    <p className="font-semibold">Customer Support</p>
                                    <p className="text-sm text-purple-100">
                                        Get assistance with your repair journey.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="bg-white p-8 md:p-12">
                        <h3 className="text-2xl font-bold text-gray-900">
                            Send Us a Message
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Fill in the details below to get in touch.
                        </p>

                        <form className="mt-8 space-y-5">
                            <div>
                                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-gray-700">
                                    Your Name
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-gray-700">
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    placeholder="What is this about?"
                                    className="w-full rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-gray-700">
                                    Your Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={4}
                                    placeholder="Write your message..."
                                    className="w-full resize-none rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <button
                                type="button"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                Send Message
                                <Send size={18} />
                            </button>

                            <p className="text-xs text-gray-400">
                                Contact form design only. Message submission
                                needs to be connected to a backend.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}