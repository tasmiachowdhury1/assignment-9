
import Link from "next/link";
import { Wrench, Home } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#faf7ff] px-6 py-12">
            <div className="w-full max-w-lg text-center">

                <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-purple-100">
                    <Wrench size={48} className="text-purple-700" />
                </div>

                <h1 className="text-8xl font-extrabold text-purple-700">
                    404
                </h1>

                <h2 className="mt-4 text-3xl font-bold text-gray-800">
                    Oops! Page Not Found
                </h2>

                <p className="mx-auto mt-4 max-w-md text-gray-500">
                    Looks like this page needs a little repair!
                    The page you're looking for doesn't exist or may
                    have been moved.
                </p>

                <div className="mt-8 flex justify-center">
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>
                </div>

                <p className="mt-12 text-sm text-gray-400">
                    FixMate — We're here to fix things!
                </p>
            </div>
        </div>
    );
}
