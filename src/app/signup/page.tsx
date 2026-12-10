
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Wrench,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Camera,
    UserRound,
    HardHat,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function SignUpPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [photoURL, setPhotoURL] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState<"customer" | "technician">("customer");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            toast.error("Please fill in all required fields.");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters.");
            return;
        }

        if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
            toast.error("Password must contain uppercase and lowercase letters.");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }

        try {
            setIsLoading(true);

            const { error } = await authClient.signUp.email({
                name: name.trim(),
                email: email.trim(),
                password,
                image: photoURL.trim() || undefined,
                role,
            });

            if (error) {
                toast.error(error.message || "Registration failed.");
                return;
            }

            toast.success("Account created successfully!");
            router.push("/dashboard/profile");
            router.refresh();
        } catch (error) {
            console.error("Signup error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#faf8ff] px-4 py-10 sm:px-6">

            {/* Background glow */}
            <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />

            {/* Decorative icons */}
            <div className="pointer-events-none absolute left-[8%] top-[15%] hidden text-purple-300/70 sm:block">
                <Wrench size={30} />
            </div>

            <div className="pointer-events-none absolute right-[10%] top-[20%] hidden text-purple-300/70 sm:block">
                <Camera size={32} />
            </div>

            <div className="pointer-events-none absolute bottom-[15%] left-[12%] hidden text-purple-300/70 sm:block">
                <UserRound size={30} />
            </div>

            <div className="pointer-events-none absolute bottom-[12%] right-[12%] hidden text-purple-300/70 sm:block">
                <HardHat size={34} />
            </div>

            <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-[0_20px_70px_rgba(91,55,150,0.10)]">

                <div className="grid md:grid-cols-2">

                    {/* Left panel */}
                    <div className="relative hidden flex-col justify-between overflow-hidden bg-[#f3edff] p-10 md:flex lg:p-12">

                        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-purple-200/40" />
                        <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[40px] border-purple-200/40" />

                        <div className="relative z-10">
                            <Link href="/" className="inline-flex items-center gap-2">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200">
                                    <Wrench size={23} />
                                </div>

                                <span className="text-2xl font-extrabold tracking-tight text-[#29213d]">
                                    Fix<span className="text-purple-600">Mate</span>
                                </span>
                            </Link>

                            <div className="mt-20">
                                <span className="inline-block rounded-full border border-purple-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-widest text-purple-700">
                                    Welcome to FixMate
                                </span>

                                <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#29213d] lg:text-5xl">
                                    Repair smarter.
                                    <br />
                                    Live easier.
                                </h1>

                                <p className="mt-6 max-w-sm text-base leading-7 text-gray-600">
                                    Join FixMate and connect with trusted repair
                                    professionals. Get your devices and home
                                    appliances fixed without the hassle.
                                </p>
                            </div>
                        </div>

                        <div className="relative z-10 mt-16 rounded-2xl border border-purple-100 bg-white/80 p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                                    <UserRound size={20} />
                                </div>

                                <div>
                                    <p className="font-bold text-[#29213d]">
                                        One platform, two possibilities
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Find repairs or offer your expertise.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right panel */}
                    <div className="px-6 py-9 sm:px-10 md:px-9 lg:px-12 lg:py-12">

                        <div className="mb-7 md:hidden">
                            <Link href="/" className="inline-flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white">
                                    <Wrench size={21} />
                                </div>

                                <span className="text-2xl font-extrabold text-[#29213d]">
                                    Fix<span className="text-purple-600">Mate</span>
                                </span>
                            </Link>
                        </div>

                        <div className="mb-7">
                            <p className="text-sm font-semibold text-purple-600">
                                GET STARTED TODAY
                            </p>

                            <h2 className="mt-2 text-3xl font-extrabold text-[#29213d]">
                                Create an account
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Enter your details to join the FixMate community.
                            </p>
                        </div>

                        <form onSubmit={handleSignUp} className="space-y-4">

                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Full Name <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your full name"
                                        autoComplete="name"
                                        required
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Email Address <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Photo URL */}
                            <div>
                                <label htmlFor="photoURL" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Profile Photo URL <span className="font-normal text-gray-400">(Optional)</span>
                                </label>

                                <div className="relative">
                                    <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="photoURL"
                                        type="url"
                                        value={photoURL}
                                        onChange={(e) => setPhotoURL(e.target.value)}
                                        placeholder="https://example.com/photo.jpg"
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Role */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Register As <span className="text-red-500">*</span>
                                </label>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setRole("customer")}
                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition ${role === "customer"
                                                ? "border-purple-500 bg-purple-50 ring-2 ring-purple-100"
                                                : "border-purple-100 bg-white hover:border-purple-300"
                                            }`}
                                    >
                                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${role === "customer"
                                                ? "bg-purple-600 text-white"
                                                : "bg-purple-50 text-purple-600"
                                            }`}>
                                            <UserRound size={19} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-[#29213d]">
                                                Customer
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Need a repair
                                            </p>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setRole("technician")}
                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition ${role === "technician"
                                                ? "border-purple-500 bg-purple-50 ring-2 ring-purple-100"
                                                : "border-purple-100 bg-white hover:border-purple-300"
                                            }`}
                                    >
                                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${role === "technician"
                                                ? "bg-purple-600 text-white"
                                                : "bg-purple-50 text-purple-600"
                                            }`}>
                                            <HardHat size={19} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-[#29213d]">
                                                Technician
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Offer repairs
                                            </p>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Password <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Create a password"
                                        autoComplete="new-password"
                                        required
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-12 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-purple-600"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm password */}
                            <div>
                                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Confirm Password <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm your password"
                                        autoComplete="new-password"
                                        required
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-12 text-sm text-[#29213d] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-purple-600"
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isLoading ? "Creating Account..." : "Create Account"}

                                {!isLoading && (
                                    <ArrowRight
                                        size={18}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                )}
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-gray-500">
                            Already have an account?{" "}
                            <Link
                                href="/sign-in"
                                className="cursor-pointer font-bold text-purple-600 hover:text-purple-700"
                            >
                                Sign In
                            </Link>
                        </p>

                        <p className="mt-5 text-center text-xs leading-5 text-gray-400">
                            By creating an account, you agree to FixMate&apos;s
                            Terms of Service and Privacy Policy.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
