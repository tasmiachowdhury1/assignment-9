
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    FileText,
    Camera,
    Save,
    ArrowLeft,
    ShieldCheck,
    LoaderCircle,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type ProfileUser = {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    role?: "customer" | "technician" | "admin";
    phone?: string | null;
    area?: string | null;
    bio?: string | null;
};

export default function ProfilePage() {
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user as ProfileUser | undefined;

    const [name, setName] = useState("");
    const [image, setImage] = useState("");
    const [phone, setPhone] = useState("");
    const [area, setArea] = useState("");
    const [bio, setBio] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (user) {
            setName(user.name || "");
            setImage(user.image || "");
            setPhone(user.phone || "");
            setArea(user.area || "");
            setBio(user.bio || "");
        }
    }, [user]);

    const handleUpdateProfile = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Please enter your name.");
            return;
        }

        try {
            setIsSaving(true);

            const { error } = await authClient.updateUser({
                name: name.trim(),
                image: image.trim() || null,
                phone: phone.trim(),
                area: area.trim(),
                bio: bio.trim(),
            });

            if (error) {
                toast.error(error.message || "Could not update your profile.");
                return;
            }

            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error("Profile update error:", error);
            toast.error("Something went wrong while updating your profile.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isPending) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#faf8ff]">
                <div className="flex items-center gap-3 text-purple-600">
                    <LoaderCircle className="animate-spin" size={24} />
                    <span className="font-semibold">Loading profile...</span>
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#faf8ff] px-5">
                <div className="w-full max-w-md rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-lg shadow-purple-100/50">
                    <UserRound className="mx-auto text-purple-500" size={42} />

                    <h1 className="mt-4 text-2xl font-extrabold text-[#29213d]">
                        Sign in required
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Please sign in to view your profile.
                    </p>

                    <Link
                        href="/sign-in"
                        className="mt-6 inline-flex rounded-xl bg-purple-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
                    >
                        Sign In
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#faf8ff] px-4 py-10 sm:px-6 lg:py-14">
            <div className="mx-auto max-w-5xl">

                {/* Page heading */}
                <div className="mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-800"
                    >
                        <ArrowLeft size={17} />
                        Back to Home
                    </Link>

                    <h1 className="mt-5 text-3xl font-extrabold text-[#29213d] sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage your personal information and account details.
                    </p>
                </div>

                <div className="grid gap-7 lg:grid-cols-[300px_1fr]">

                    {/* Profile card */}
                    <aside className="h-fit rounded-3xl border border-purple-100 bg-white p-7 text-center shadow-[0_12px_40px_rgba(91,55,150,0.06)]">

                        <div className="relative mx-auto h-28 w-28">
                            {image ? (
                                <img
                                    src={image}
                                    alt={user.name}
                                    className="h-28 w-28 rounded-full border-4 border-purple-100 object-cover"
                                />
                            ) : (
                                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-purple-100 bg-purple-50 text-purple-600">
                                    <UserRound size={48} />
                                </div>
                            )}

                            <div className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-purple-600 text-white">
                                <Camera size={15} />
                            </div>
                        </div>

                        <h2 className="mt-5 break-words text-xl font-extrabold text-[#29213d]">
                            {user.name}
                        </h2>

                        <p className="mt-1 break-all text-sm text-gray-500">
                            {user.email}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-xs font-bold capitalize text-purple-700">
                            <ShieldCheck size={15} />
                            {user.role || "customer"}
                        </span>

                        <div className="mt-6 border-t border-purple-100 pt-5 text-left">
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                Account Information
                            </p>

                            <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">
                                <Mail size={17} className="shrink-0 text-purple-500" />
                                <span className="break-all">{user.email}</span>
                            </div>

                            <div className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                                <Phone size={17} className="shrink-0 text-purple-500" />
                                <span>{phone || "No phone added"}</span>
                            </div>
                        </div>
                    </aside>

                    {/* Edit form */}
                    <section className="rounded-3xl border border-purple-100 bg-white p-6 shadow-[0_12px_40px_rgba(91,55,150,0.06)] sm:p-8">

                        <div className="mb-7">
                            <h2 className="text-xl font-extrabold text-[#29213d]">
                                Personal Details
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Update your profile information below.
                            </p>
                        </div>

                        <form onSubmit={handleUpdateProfile} className="space-y-5">

                            {/* Name */}
                            <div>
                                <label htmlFor="profile-name" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="profile-name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="profile-email" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="profile-email"
                                        type="email"
                                        value={user.email}
                                        readOnly
                                        className="w-full cursor-not-allowed rounded-xl border border-purple-100 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-500 outline-none"
                                    />
                                </div>

                                <p className="mt-1 text-xs text-gray-400">
                                    Your registered email address cannot be changed here.
                                </p>
                            </div>

                            {/* Photo */}
                            <div>
                                <label htmlFor="profile-image" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Profile Photo URL
                                </label>

                                <div className="relative">
                                    <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="profile-image"
                                        type="url"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        placeholder="https://example.com/photo.jpg"
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label htmlFor="profile-phone" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Phone Number
                                </label>

                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="profile-phone"
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="Enter your phone number"
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Area */}
                            <div>
                                <label htmlFor="profile-area" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    Location / Area
                                </label>

                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                    <input
                                        id="profile-area"
                                        type="text"
                                        value={area}
                                        onChange={(e) => setArea(e.target.value)}
                                        placeholder="Enter your area"
                                        className="w-full rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Bio */}
                            <div>
                                <label htmlFor="profile-bio" className="mb-2 block text-sm font-semibold text-[#29213d]">
                                    About Me
                                </label>

                                <div className="relative">
                                    <FileText className="absolute left-4 top-4 text-gray-400" size={18} />

                                    <textarea
                                        id="profile-bio"
                                        rows={4}
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        placeholder="Tell us a little about yourself..."
                                        className="w-full resize-none rounded-xl border border-purple-100 bg-[#fcfbff] py-3.5 pl-11 pr-4 text-sm text-[#29213d] outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            {/* Save */}
                            <div className="flex justify-end border-t border-purple-100 pt-5">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <Save size={18} />
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
