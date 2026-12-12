const bars = [
    "h-24 w-full",
    "h-24 w-full",
    "h-24 w-full",
    "h-40 w-full",
    "h-40 w-full",
    "h-40 w-full",
];

export default function DashboardLoading() {
    return (
        <div className="min-h-screen bg-[#faf8ff] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-6xl">
                <div className="h-8 w-56 animate-pulse rounded-lg bg-purple-100" />
                <div className="mt-2 h-4 w-72 animate-pulse rounded bg-purple-50" />

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {bars.slice(0, 3).map((bar, index) => (
                        <div
                            key={`stat-${index}`}
                            className={`animate-pulse rounded-2xl border border-purple-100 bg-white p-5 ${bar}`}
                        >
                            <div className="h-4 w-24 animate-pulse rounded bg-purple-100" />
                            <div className="mt-4 h-8 w-16 animate-pulse rounded bg-purple-50" />
                        </div>
                    ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {bars.slice(3).map((bar, index) => (
                        <div
                            key={`card-${index}`}
                            className={`animate-pulse rounded-2xl border border-purple-100 bg-white p-5 ${bar}`}
                        >
                            <div className="h-full w-full animate-pulse rounded-xl bg-purple-50" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
