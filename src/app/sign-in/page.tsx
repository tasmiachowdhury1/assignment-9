
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Wrench,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles,
    Star,
    Heart,
    Plus,
    CircleDot,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
    AUTH_ERROR_MESSAGES,
    getAuthErrorMessage,
    getDashboardPath,
} from "@/lib/auth-helpers";

export default function LoginPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [socialLoading, setSocialLoading] = useState("");
    const [callbackUrl, setCallbackUrl] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: true,
    });

    // Social sign-in failures are redirected back to /sign-in?error=<code>.
    // `callbackUrl` carries the page the visitor originally wanted.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const error = params.get("error");
        const callback = params.get("callbackUrl");

        // Only ever follow same-origin relative paths.
        if (
            callback &&
            callback.startsWith("/") &&
            !callback.startsWith("//")
        ) {
            setCallbackUrl(callback);
        }

        if (!error) return;

        toast.error(getAuthErrorMessage(error));

        // Drop the code so a refresh does not toast it again, but keep the
        // callback target for the post-login redirect.
        const next = new URLSearchParams();
        if (callback) next.set("callbackUrl", callback);
        const query = next.toString();

        window.history.replaceState(
            {},
            "",
            window.location.pathname + (query ? `?${query}` : "")
        );
    }, []);

    const redirectByRole = async () => {
        if (callbackUrl) {
            router.replace(callbackUrl);
            router.refresh();
            return;
        }

        const sessionResult = await authClient.getSession();

        if (sessionResult.error || !sessionResult.data?.user) {
            throw new Error("Could not retrieve your account information.");
        }

        const role = sessionResult.data.user.role as string | undefined;

        router.replace(getDashboardPath(role));
        router.refresh();
    };

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;

        if (!formData.email.trim() || !formData.password) {
            toast.error("Please enter your email and password.");
            return;
        }

        setLoading(true);

        try {
            const result = await authClient.signIn.email({
                email: formData.email.trim(),
                password: formData.password,
                rememberMe: formData.rememberMe,
            });

            if (result.error) {
                throw new Error(
                    result.error.message || "Invalid email or password."
                );
            }

            toast.success("Welcome back! Login successful.");

            await redirectByRole();
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = async (
        provider: "google" | "github"
    ) => {
        if (socialLoading || loading) return;

        setSocialLoading(provider);

        try {
            const result = await authClient.signIn.social({
                provider,
                callbackURL: callbackUrl
                    ? `/auth/callback?callbackUrl=${encodeURIComponent(
                          callbackUrl
                      )}`
                    : "/auth/callback",
                errorCallbackURL: "/sign-in",
            });

            // better-auth resolves errors instead of throwing them; without
            // this check the button would stay stuck on "Connecting...".
            if (result.error) {
                const { code, message } = result.error;
                throw new Error(
                    (code && AUTH_ERROR_MESSAGES[code]) ||
                        message ||
                        `${provider} login failed.`
                );
            }

            // On success better-auth redirects the browser away from here.
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : `${provider} login failed.`
            );
            setSocialLoading("");
        }
    };

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#faf8ff] px-5 py-12 sm:py-16">

            <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

            <Sparkles className="pointer-events-none absolute left-[8%] top-[12%] h-8 w-8 rotate-12 text-purple-300/60" />
            <Star className="pointer-events-none absolute right-[12%] top-[18%] h-7 w-7 text-purple-300/50" />
            <Plus className="pointer-events-none absolute bottom-[15%] left-[12%] h-8 w-8 rotate-12 text-purple-300/60" />
            <CircleDot className="pointer-events-none absolute bottom-[18%] right-[9%] h-9 w-9 text-purple-300/50" />
            <Heart className="pointer-events-none absolute bottom-[35%] left-[20%] h-6 w-6 -rotate-12 text-purple-300/40" />

            <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-purple-100 bg-white shadow-xl shadow-purple-100/60 lg:grid-cols-2">

                <div className="relative hidden overflow-hidden bg-[#f3edff] p-12 lg:flex lg:flex-col lg:justify-between xl:p-14">

                    <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-200/50 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl" />

                    <Sparkles className="pointer-events-none absolute right-12 top-24 h-9 w-9 rotate-12 text-purple-300/70" />
                    <Star className="pointer-events-none absolute bottom-40 right-12 h-7 w-7 text-purple-300/70" />
                    <Plus className="pointer-events-none absolute bottom-24 left-12 h-8 w-8 text-purple-300/60" />
                    <CircleDot className="pointer-events-none absolute right-28 top-1/2 h-8 w-8 text-purple-300/50" />

                    <Link
                        href="/"
                        className="relative inline-flex w-fit items-center gap-3"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200">
                            <Wrench size={26} />
                        </div>

                        <span className="text-2xl font-extrabold tracking-tight text-[#29213d]">
                            FixMate
                        </span>
                    </Link>

                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/70 px-4 py-2 text-sm font-semibold text-purple-700">
                            <Sparkles size={15} />
                            Your Repair Partner
                        </span>

                        <h1 className="mt-7 text-4xl font-extrabold leading-tight text-[#29213d] xl:text-5xl">
                            Welcome Back!
                            <br />
                            <span className="text-purple-600">
                                Let's Fix Things.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-md text-base leading-8 text-gray-600">
                            Sign in to explore repair services, manage your
                            bookings, and make your repair journey easier
                            with FixMate.
                        </p>

                        <div className="mt-10 rounded-2xl border border-purple-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <Wrench size={22} />
                                </div>

                                <div>
                                    <p className="font-bold text-[#29213d]">
                                        Your trusted repair companion.
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        One platform for your everyday repair needs.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="relative text-sm text-gray-500">
                        © 2026 FixMate. All rights reserved.
                    </p>
                </div>

                <div className="relative p-7 sm:p-10 md:p-14">

                    <Link
                        href="/"
                        className="mb-9 inline-flex items-center gap-2 text-xl font-extrabold text-purple-700 lg:hidden"
                    >
                        <Wrench size={25} />
                        FixMate
                    </Link>

                    <div className="mb-9 text-center lg:text-left">
                        <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
                            <Sparkles size={15} />
                            Welcome Back
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-[#29213d] sm:text-4xl">
                            Sign In to Your Account
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Enter your details to continue to FixMate.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-[#29213d]"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            email: e.target.value,
                                        })
                                    }
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3.5 pl-12 pr-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-[#29213d]"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                                />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={formData.password}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            password: e.target.value,
                                        })
                                    }
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3.5 pl-12 pr-12 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition hover:text-purple-600"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                                <input
                                    type="checkbox"
                                    checked={formData.rememberMe}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            rememberMe: e.target.checked,
                                        })
                                    }
                                    className="h-4 w-4 cursor-pointer accent-purple-600"
                                />
                                Remember me
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !!socialLoading}
                            className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-200/70 transition duration-300 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}

                            {!loading && (
                                <ArrowRight
                                    size={19}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            )}
                        </button>
                    </form>

                    <div className="my-7 flex items-center gap-4">
                        <div className="h-px flex-1 bg-purple-100" />

                        <span className="text-xs font-semibold tracking-wider text-gray-400">
                            OR CONTINUE WITH
                        </span>

                        <div className="h-px flex-1 bg-purple-100" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <button
                            type="button"
                            disabled={!!socialLoading || loading}
                            onClick={() => handleSocialLogin("google")}
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-100 bg-white py-3 font-semibold text-gray-700 transition hover:border-purple-200 hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <svg
                                viewBox="0 0 48 48"
                                className="h-5 w-5"
                                aria-hidden="true"
                            >
                                <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.9 6.1-14.9Z" />
                                <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.2 39.5 16 44 24 44Z" />
                                <path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2Z" />
                                <path fill="#EA4335" d="M24 12.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.9 29.5 5 24 5 16 5 9.2 9.5 5.8 15.1l6.8 5.2c1.6-4.8 6.1-7.4 11.4-7.4Z" />
                            </svg>

                            {socialLoading === "google" ? "Connecting..." : "Google"}
                        </button>

                        <button
                            type="button"
                            disabled={!!socialLoading || loading}
                            onClick={() => handleSocialLogin("github")}
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-100 bg-white py-3 font-semibold text-gray-700 transition hover:border-purple-200 hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                            </svg>

                            {socialLoading === "github" ? "Connecting..." : "GitHub"}
                        </button>
                    </div>

                    <p className="mt-9 text-center text-sm text-gray-500">
                        Don't have an account?{" "}
                        <Link
                            href="/sign-up"
                            className="cursor-pointer font-bold text-purple-700 transition hover:text-purple-500"
                        >
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
