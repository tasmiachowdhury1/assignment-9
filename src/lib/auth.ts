
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
    throw new Error("MONGO_URI is missing from environment variables.");
}

if (!process.env.BETTER_AUTH_SECRET) {
    throw new Error("BETTER_AUTH_SECRET is missing from environment variables.");
}

const authBaseURL = (
    process.env.BETTER_AUTH_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const client = new MongoClient(mongoUri);
const db = client.db("fixmateDB");

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const githubClientId = process.env.GITHUB_CLIENT_ID;
const githubClientSecret = process.env.GITHUB_CLIENT_SECRET;

if (!googleClientId || !googleClientSecret) {
    console.warn(
        "[auth] GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET are missing from .env.local — Google sign-in is disabled."
    );
}

if (!githubClientId || !githubClientSecret) {
    console.warn(
        "[auth] GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET are missing from .env.local — GitHub sign-in is disabled."
    );
}

export const auth = betterAuth({
    appName: "FixMate",

    database: mongodbAdapter(db, {
        client,
    }),

    baseURL: authBaseURL,
    secret: process.env.BETTER_AUTH_SECRET,

    trustedOrigins: [
        "http://localhost:3000",
        ...(process.env.NEXT_PUBLIC_APP_URL
            ? [process.env.NEXT_PUBLIC_APP_URL]
            : []),
    ],

    onAPIError: {
        errorURL: "/sign-in",
    },

    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
        minPasswordLength: 6,
    },

    socialProviders: {
        ...(googleClientId && googleClientSecret
            ? {
                google: {
                    clientId: googleClientId,
                    clientSecret: googleClientSecret,
                },
            }
            : {}),
        ...(githubClientId && githubClientSecret
            ? {
                github: {
                    clientId: githubClientId,
                    clientSecret: githubClientSecret,
                },
            }
            : {}),
    },

    // Allow linking existing accounts with trusted social providers.
    account: {
        accountLinking: {
            enabled: true,
            trustedProviders: ["google", "github"],
        },
    },

    user: {
        additionalFields: {
            role: {
                type: ["customer", "technician"],
                required: false,
                defaultValue: "customer",
            },
            phone: {
                type: "string",
                required: false,
            },
            area: {
                type: "string",
                required: false,
            },
            bio: {
                type: "string",
                required: false,
            },
        },
    },

    plugins: [
        jwt({
            jwt: {
                issuer: authBaseURL,
                audience: authBaseURL,

                definePayload: ({ user }) => ({
                    id: user.id,
                    email: user.email,
                    role: user.role,
                }),
            },
        }),
    ],
});
