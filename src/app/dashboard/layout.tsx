
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    Wrench,
    PlusCircle,
    ClipboardList,
    Users,
    CreditCard,
    User,
    Home,
    Menu,
    X,
    LogOut,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const dashboardMenus = {
    customer: [
        { name: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
        { name: "My Bookings", href: "/dashboard/customer/bookings", icon: ClipboardList },
        { name: "Payments", href: "/dashboard/customer/payments", icon: CreditCard },
    ],
    technician: [
        { name: "Overview", href: "/dashboard/technician", icon: LayoutDashboard },
        { name: "Add Service", href: "/dashboard/technician/add-service", icon: PlusCircle },
        { name: "My Services", href: "/dashboard/technician/my-services", icon: Wrench },
        { name: "Manage Requests", href: "/dashboard/technician/requests", icon: ClipboardList },
    ],
    admin: [
        { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
        { name: "Manage Users", href: "/dashboard/admin/users", icon: Users },
        { name: "Services", href: "/dashboard/admin/services", icon: Wrench },
        { name: "Bookings", href: "/dashboard/admin/bookings", icon: ClipboardList },
        { name: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
    ],
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();

    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const result = await authClient.getSession();
                const currentUser = result.data?.user;

                if (!currentUser) {
                    router.replace("/sign-in");
                    return;
                }

                const role = (currentUser as any).role;

                if (
                    !role ||
                    !["customer", "technician", "admin"].includes(role)
                ) {
                    router.replace("/");
                    return;
                }

                const allowedPrefix = `/dashboard/${role}`;

                if (
                    pathname.startsWith("/dashboard/customer") ||
                    pathname.startsWith("/dashboard/technician") ||
                    pathname.startsWith("/dashboard/admin")
                ) {
                    if (!pathname.startsWith(allowedPrefix)) {
                        router.replace(allowedPrefix);
                        return;
                    }
                }

                setUser(currentUser);
            } catch {
                router.replace("/sign-in");
            } finally {
                setLoading(false);
            }
        };

        checkUser();
    }, [pathname, router]);

    const handleLogout = async () => {
        await authClient.signOut();
        router.replace("/sign-in");
        router.refresh();
    };

    if (loading || !user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#faf8ff]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
            </div>
        );
    }

    const role = (user as any).role as keyof typeof dashboardMenus;
    const menus = dashboardMenus[role];

    return (
        <div className="min-h-screen bg-[#faf8ff] md:flex">
            {/* Mobile overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 md:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-purple-100 bg-white transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-20 items-center justify-between border-b border-purple-100 px-6">
                    <Link href="/" className="text-2xl font-extrabold text-purple-700">
                        Fix<span className="text-pink-500">Mate</span>
                    </Link>

                    <button
                        onClick={() => setMenuOpen(false)}
                        className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-purple-50 md:hidden"
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="border-b border-purple-100 p-5">
                    <div className="flex items-center gap-3">
                        <img
                            src={user.image || "/default-avatar.png"}
                            alt="Profile"
                            className="h-12 w-12 rounded-full border-2 border-purple-200 object-cover"
                        />
                        <div className="min-w-0">
                            <p className="truncate font-semibold text-gray-800">
                                {user.name}
                            </p>
                            <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold capitalize text-purple-700">
                                {role}
                            </span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 space-y-2 overflow-y-auto p-4">
                    <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Dashboard Menu
                    </p>

                    {menus.map((item) => {
                        const Icon = item.icon;
                        const active =
                            pathname === item.href ||
                            (item.href !== `/dashboard/${role}` &&
                                pathname.startsWith(item.href + "/"));

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${active
                                        ? "bg-purple-600 text-white shadow-lg shadow-purple-200"
                                        : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                                    }`}
                            >
                                <Icon size={19} />
                                {item.name}
                            </Link>
                        );
                    })}

                    <Link
                        href="/dashboard/profile"
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${pathname === "/dashboard/profile"
                                ? "bg-purple-600 text-white"
                                : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                            }`}
                    >
                        <User size={19} />
                        Update Profile
                    </Link>
                </nav>

                <div className="space-y-2 border-t border-purple-100 p-4">
                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-purple-50"
                    >
                        <Home size={19} />
                        Back to Home
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="cursor-pointer flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
                    >
                        <LogOut size={19} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1">
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-purple-100 bg-white/90 px-5 backdrop-blur-xl md:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMenuOpen(true)}
                            className="cursor-pointer rounded-lg p-2 text-purple-700 hover:bg-purple-50 md:hidden"
                            aria-label="Open menu"
                        >
                            <Menu size={24} />
                        </button>

                        <div>
                            <h1 className="text-lg font-bold text-gray-800 md:text-xl">
                                {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
                            </h1>
                            <p className="hidden text-xs text-gray-500 sm:block">
                                Welcome back, {user.name}
                            </p>
                        </div>
                    </div>

                    <img
                        src={user.image || "/default-avatar.png"}
                        alt="Profile"
                        className="h-10 w-10 rounded-full border-2 border-purple-200 object-cover"
                    />
                </header>

                <div className="p-5 md:p-8">{children}</div>
            </main>
        </div>
    );
}
