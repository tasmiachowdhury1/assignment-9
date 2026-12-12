
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDashboardPath } from "@/lib/auth-helpers";

export default async function AuthCallbackPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const error = typeof params.error === "string" ? params.error : null;

    const rawCallback =
        typeof params.callbackUrl === "string" ? params.callbackUrl : null;
    const callbackUrl =
        rawCallback && rawCallback.startsWith("/") && !rawCallback.startsWith("//")
            ? rawCallback
            : null;

    if (error) {
        const backTo = callbackUrl
            ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
            : "";
        redirect(`/sign-in?error=${encodeURIComponent(error)}${backTo}`);
    }

    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
        redirect(`/sign-in?error=${encodeURIComponent("session_not_found")}`);
    }

    if (callbackUrl) {
        redirect(callbackUrl);
    }

    redirect(getDashboardPath(session.user.role ?? undefined));
}
