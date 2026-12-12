
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  UserRound,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  Menu,
  X,
  User,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

type ProfileUser = {
  name: string;
  email: string;
  image?: string | null;
  role?: "customer" | "technician" | "admin";
};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const user = session?.user as ProfileUser | undefined;

  const dashboardPath =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "technician"
        ? "/dashboard/technician"
        : "/dashboard/customer";

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message);
      }

      setDropdownOpen(false);
      setMobileOpen(false);

      router.push("/sign-in");
      router.refresh();
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#f7f5ff]/85 p-3 backdrop-blur-md sm:p-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1600px] flex-wrap items-center rounded-[28px] bg-white px-5 py-5 shadow-[0_4px_24px_rgba(76,29,149,0.06)] sm:px-6 lg:px-12 lg:py-7"
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="FixMate home"
          className="flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <Image
            src="/Images/02_fixmate_logo-Photoroom.png"
            alt="FixMate"
            width={485}
            height={155}
            preload
            className="h-7 w-auto sm:h-8 lg:h-10"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="order-last mt-5 hidden w-full list-none items-center justify-center gap-5 sm:gap-6 lg:order-none lg:ml-14 lg:mt-0 lg:flex lg:w-auto lg:justify-start lg:gap-10">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex pb-2 text-[15px] transition-colors lg:text-base ${isActive
                      ? "font-medium text-[#7c3aed]"
                      : "text-[#333333] hover:text-[#7c3aed]"
                    }`}
                >
                  {link.label}

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#7c3aed]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Authentication / Profile */}
        <div className="ml-auto hidden shrink-0 items-center gap-3 sm:gap-4 lg:flex">
          {isPending ? (
            <div className="h-11 w-28 animate-pulse rounded-full bg-purple-100" />
          ) : user ? (
            <div className="relative">
              {/* Profile Button */}
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex cursor-pointer items-center gap-3 rounded-full border border-purple-100 bg-white py-1.5 pl-1.5 pr-4 transition hover:border-purple-300 hover:bg-purple-50"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "Profile"}
                    className="h-10 w-10 rounded-full border-2 border-purple-100 object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                    <UserRound size={21} />
                  </div>
                )}

                <span className="max-w-32 truncate text-sm font-semibold text-[#29213d]">
                  {user.name || "My Account"}
                </span>

                <ChevronDown
                  size={17}
                  className={`text-purple-600 transition-transform ${dropdownOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {/* Profile Dropdown */}
              {dropdownOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close profile menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setDropdownOpen(false)}
                  />

                  <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xl shadow-purple-100/70">
                    <div className="border-b border-purple-100 bg-[#faf8ff] p-4">
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name || "Profile"}
                            className="h-11 w-11 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                            <UserRound size={22} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#29213d]">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-gray-500">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <span className="mt-3 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-bold capitalize text-purple-700">
                        {user.role || "customer"}
                      </span>
                    </div>

                    <div className="p-2">
                      <Link
                        href={dashboardPath}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-purple-50 hover:text-purple-700"
                      >
                        <LayoutDashboard size={18} />
                        Dashboard
                      </Link>

                      <Link
                        href="/dashboard/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-purple-50 hover:text-purple-700"
                      >
                        <User size={18} />
                        Update Profile
                      </Link>

                      <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={isSigningOut}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        <LogOut size={18} />
                        {isSigningOut ? "Signing out..." : "Sign Out"}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex h-11 items-center justify-center rounded-full border-2 border-[#7c3aed] px-5 text-[15px] font-medium text-[#7c3aed] transition-colors hover:bg-[#7c3aed]/10 sm:h-12 sm:px-6 lg:text-base"
              >
                Login
              </Link>

              <Link
                href="/sign-up"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#7c3aed] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#6d28d9] sm:h-12 sm:px-6 lg:text-base"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="ml-auto flex items-center gap-3 lg:hidden">
          {user && !isPending && (
            <Link
              href="/dashboard/profile"
              aria-label="My Profile"
              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-purple-100 bg-purple-50"
            >
              {user.image ? (
                <img
                  src={user.image}
                  alt={user.name || "Profile"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={20} className="text-purple-600" />
              )}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            className="cursor-pointer rounded-xl p-2 text-[#29213d] transition hover:bg-purple-50"
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1600px] rounded-2xl border border-purple-100 bg-white p-5 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive
                      ? "bg-purple-50 text-purple-700"
                      : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 border-t border-purple-100 pt-4">
            {isPending ? (
              <div className="h-10 animate-pulse rounded-xl bg-purple-50" />
            ) : user ? (
              <>
                <div className="mb-4 flex items-center gap-3">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="h-12 w-12 rounded-full border-2 border-purple-100 object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                      <UserRound size={23} />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#29213d]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                    <p className="text-xs font-semibold capitalize text-purple-600">
                      {user.role || "customer"}
                    </p>
                  </div>
                </div>

                <Link
                  href={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-purple-50"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <Link
                  href="/dashboard/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-purple-50"
                >
                  <User size={18} />
                  My Profile
                </Link>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="mt-2 flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 disabled:opacity-50"
                >
                  <LogOut size={18} />
                  {isSigningOut ? "Signing out..." : "Sign Out"}
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border-2 border-[#7c3aed] py-3 text-center text-sm font-semibold text-[#7c3aed]"
                >
                  Login
                </Link>

                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-[#7c3aed] py-3 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
