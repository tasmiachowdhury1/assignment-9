export default function ServicesLoading() {
    return (
        <main className="min-h-screen bg-[#faf8ff] px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">
                <div className="h-9 w-64 animate-pulse rounded-lg bg-purple-100" />
                <div className="mt-3 h-4 w-96 max-w-full animate-pulse rounded bg-purple-50" />

                <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-purple-100 bg-white p-4 sm:flex-row sm:items-center">
                    <div className="h-11 flex-1 animate-pulse rounded-xl bg-purple-50" />
                    <div className="h-11 w-44 animate-pulse rounded-xl bg-purple-50" />
                    <div className="h-11 w-44 animate-pulse rounded-xl bg-purple-50" />
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="animate-pulse overflow-hidden rounded-2xl border border-purple-100 bg-white"
                        >
                            <div className="h-44 w-full bg-purple-50" />
                            <div className="space-y-3 p-5">
                                <div className="h-4 w-3/4 animate-pulse rounded bg-purple-100" />
                                <div className="h-3 w-1/2 animate-pulse rounded bg-purple-50" />
                                <div className="h-3 w-2/3 animate-pulse rounded bg-purple-50" />
                                <div className="h-9 w-full animate-pulse rounded-xl bg-purple-100" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
