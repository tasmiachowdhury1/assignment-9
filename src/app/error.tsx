"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Home, RefreshCw, Wrench } from "lucide-react";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("FixMate page error:", error);
    }, [error]);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#faf7ff] px-6 py-12">
            <div className="w-full max-w-lg text-center">
                <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-purple-100">
                    <Wrench size={48} className="text-purple-700" />
                </div>

                <h1 className="text-6xl font-extrabold text-purple-700">
                    Oops!
                </h1>

                <h2 className="mt-4 text-2xl font-bold text-gray-800">
                    Something needs fixing
                </h2>

                <p className="mx-auto mt-4 max-w-md text-gray-500">
                    We hit an unexpected error while loading this page. Your
                    data is safe - try again, or head back home.
                </p>

                {error?.digest && (
                    <p className="mt-3 font-mono text-xs text-gray-400">
                        Error ref: {error.digest}
                    </p>
                )}

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={reset}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
                    >
                        <RefreshCw size={18} />
                        Try Again
                    </button>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-6 py-3 font-semibold text-purple-700 transition hover:bg-purple-50"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>
                </div>

                <p className="mt-12 text-sm text-gray-400">
                    FixMate - We&apos;re here to fix things!
                </p>
            </div>
        </main>
    );
}
