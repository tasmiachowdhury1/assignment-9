
/**
 * Helpers shared by the sign-in / sign-up flows.
 * Safe to import from both client and server components.
 */

/** Where a signed-in user lands, based on their role. */
export const getDashboardPath = (role?: string): string => {
    switch (role) {
        case "customer":
            return "/dashboard/customer";
        case "technician":
            return "/dashboard/technician";
        case "admin":
            return "/dashboard/admin";
        default:
            return "/";
    }
};

/**
 * Maps the machine-readable codes better-auth appends to OAuth redirects
 * (`/sign-in?error=<code>`) and returns in API errors to user-facing messages.
 */
export const AUTH_ERROR_MESSAGES: Record<string, string> = {
    PROVIDER_NOT_FOUND:
        "Social sign-in is not configured on this server yet. Add the provider credentials to .env.local.",
    oauth_provider_not_found:
        "Social sign-in is not configured on this server yet. Add the provider credentials to .env.local.",
    invalid_client:
        "The provider rejected these credentials. Check the client ID and secret in .env.local.",
    access_denied: "You cancelled the sign-in request. Please try again.",
    state_not_found: "Your sign-in session expired. Please try again.",
    no_code: "The provider did not complete the sign-in. Please try again.",
    invalid_code: "The sign-in response could not be verified. Please try again.",
    unable_to_get_user_info: "We could not read your account from the provider.",
    email_not_found:
        "The provider did not share an email address, which is required to sign in.",
    EMAIL_NOT_VERIFIED: "Please verify your email address before signing in.",
    session_not_found: "We could not verify your session. Please try again.",
    sign_up_disabled: "This provider is not allowed to create new accounts.",
};

/** Human-readable message for an OAuth `?error=` code or API error code. */
export function getAuthErrorMessage(code?: string | null): string {
    if (!code) return "Sign-in failed. Please try again.";

    return (
        AUTH_ERROR_MESSAGES[code] ??
        `Sign-in failed (${code}). Please try again.`
    );
}
