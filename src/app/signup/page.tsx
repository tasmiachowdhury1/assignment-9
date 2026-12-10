
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Wrench,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Camera,
    Sparkles,
    Star,
    Heart,
    Plus,
    CircleDot,
} from "lucide-react";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#faf8ff] px-5 py-12 sm:py-16">

            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

            {/* Background Doodles */}
            <Sparkles className="pointer-events-none absolute left-[8%] top-[12%] h-8 w-8 rotate-12 text-purple-300/60" />
            <Star className="pointer-events-none absolute right-[12%] top-[18%] h-7 w-7 text-purple-300/50" />
            <Plus className="pointer-events-none absolute bottom-[15%] left-[12%] h-8 w-8 rotate-12 text-purple-300/60" />
            <CircleDot className="pointer-events-none absolute bottom-[18%] right-[9%] h-9 w-9 text-purple-300/50" />
            <Heart className="pointer-events-none absolute left-[20%] bottom-[35%] h-6 w-6 -rotate-12 text-purple-300/40" />

            {/* Main Card */}
            <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-purple-100 bg-white shadow-xl shadow-purple-100/60 lg:grid-cols-2">

                {/* Left Side */}
                <div className="relative hidden overflow-hidden bg-[#f3edff] p-12 lg:flex lg:flex-col lg:justify-between xl:p-14">

                    {/* Decorative Glow */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-200/50 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl" />

                    {/* Doodles */}
                    <Sparkles className="absolute right-12 top-24 h-9 w-9 rotate-12 text-purple-300/70" />
                    <Star className="absolute bottom-40 right-12 h-7 w-7 text-purple-300/70" />
                    <Plus className="absolute bottom-24 left-12 h-8 w-8 text-purple-300/60" />
                    <CircleDot className="absolute right-28 top-1/2 h-8 w-8 text-purple-300/50" />

                    {/* Logo */}
                    <Link href="/" className="relative inline-flex w-fit cursor-pointer items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200">
                            <Wrench size={26} />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-[#29213d]">
                            FixMate
                        </span>
                    </Link>

                    {/* Main Content */}
                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/70 px-4 py-2 text-sm font-semibold text-purple-700">
                            <Sparkles size={15} />
                            Join Our Community
                        </span>

                        <h1 className="mt-7 text-4xl font-extrabold leading-tight text-[#29213d] xl:text-5xl">
                            Join FixMate
                            <br />
                            <span className="text-purple-600">
                                Today!
                            </span>
                        </h1>

                        <p className="mt-6 max-w-md text-base leading-8 text-gray-600">
                            Create your account and discover a simpler way
                            to find and book reliable repair services for
                            your devices and home appliances.
                        </p>

                        {/* Info Card */}
                        <div className="mt-10 rounded-2xl border border-purple-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                                    <Wrench size={22} />
                                </div>
                                <div>
                                    <p className="font-bold text-[#29213d]">
                                        Everything you need, in one place.
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Your repair journey starts with FixMate.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="relative text-sm text-gray-500">
                        © 2026 FixMate. All rights reserved.
                    </p>
                </div>

                {/* Right Side */}
                <div className="relative p-7 sm:p-10 md:p-12">

                    {/* Mobile Logo */}
                    <Link
                        href="/"
                        className="mb-8 inline-flex cursor-pointer items-center gap-2 text-xl font-extrabold text-purple-700 lg:hidden"
                    >
                        <Wrench size={25} />
                        FixMate
                    </Link>

                    {/* Heading */}
                    <div className="mb-8 text-center lg:text-left">
                        <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
                            <Sparkles size={15} />
                            Get Started
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-[#29213d]">
                            Create Your Account
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Join FixMate and make repairs easier.
                        </p>
                    </div>

                    {/* Registration Form UI */}
                    <form className="space-y-4">

                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                Full Name
                            </label>

                            <div className="relative">
                                <User size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3 pl-12 pr-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3 pl-12 pr-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />
                            </div>
                        </div>

                        {/* Profile Photo */}
                        <div>
                            <label htmlFor="photoURL" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                Profile Photo URL
                            </label>

                            <div className="relative">
                                <Camera size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
                                <input
                                    id="photoURL"
                                    name="photoURL"
                                    type="url"
                                    placeholder="Enter your photo URL"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3 pl-12 pr-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                Password
                            </label>

                            <div className="relative">
                                <Lock size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3 pl-12 pr-12 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition hover:text-purple-600"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>

                            <p className="mt-2 text-xs leading-5 text-gray-400">
                                Use at least 6 characters with uppercase and lowercase letters.
                            </p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                Confirm Password
                            </label>

                            <div className="relative">
                                <Lock size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    className="w-full rounded-xl border border-purple-100 bg-[#faf8ff] py-3 pl-12 pr-12 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition hover:text-purple-600"
                                >
                                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        {/* Role */}
                        <div>
                            <label htmlFor="role" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                Register As
                            </label>

                            <select
                                id="role"
                                name="role"
                                defaultValue="customer"
                                className="w-full cursor-pointer rounded-xl border border-purple-100 bg-[#faf8ff] px-4 py-3 text-gray-700 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100/70"
                            >
                                <option value="customer">Customer</option>
                                <option value="technician">Technician</option>
                            </select>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="button"
                            className="group mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-200/70 transition duration-300 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-xl"
                        >
                            Create Account
                            <ArrowRight
                                size={19}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </button>
                    </form>

                    {/* Login Link */}
                    <p className="mt-7 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="cursor-pointer font-bold text-purple-700 transition hover:text-purple-500"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
}
