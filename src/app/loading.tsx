
import { Wrench, LoaderCircle } from "lucide-react";

export default function Loading() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#faf8ff] px-6">
            <div className="text-center">
                <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-100">
                    <Wrench size={38} className="text-purple-700" />

                    <LoaderCircle
                        size={24}
                        className="absolute -right-2 -top-2 animate-spin text-purple-500"
                    />
                </div>

                <h2 className="text-2xl font-extrabold text-[#29213d]">
                    FixMate
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Getting everything ready for you...
                </p>

                <div className="mx-auto mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-purple-100">
                    <div className="h-full w-1/2 animate-pulse rounded-full bg-purple-600" />
                </div>
            </div>
        </main>
    );
}
