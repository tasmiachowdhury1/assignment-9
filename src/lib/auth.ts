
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
    process.env.BETTER_AUTH_URL || "http://localhost:3001"
).replace(/\/+$/, "");

const client = new MongoClient(mongoUri);
const db = client.db("fixmateDB");

export const auth = betterAuth({
    appName: "FixMate",

    database: mongodbAdapter(db, {
        client,
    }),

    baseURL: authBaseURL,
    secret: process.env.BETTER_AUTH_SECRET,

    trustedOrigins: [
        "http://localhost:3001",
        ...(process.env.NEXT_PUBLIC_APP_URL
            ? [process.env.NEXT_PUBLIC_APP_URL]
            : []),
    ],

    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
        minPasswordLength: 6,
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
