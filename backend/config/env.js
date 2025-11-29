import { config } from "dotenv";

// Load a local .env file only when not running in production. In production
// environments (Render, Vercel, etc.) environment variables are provided
// by the platform and we should avoid trying to load local files.
if (process.env.NODE_ENV !== "production") {
  config({ path: `.env.${process.env.NODE_ENV || "development"}.local` });
}

export const {
  PORT,
  NODE_ENV,
  SERVER_URL,
  FRONTEND_URL,
  DB_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  ARCJET_ENV,
  ARCJET_KEY,
  QSTASH_TOKEN,
  QSTASH_URL,
  EMAIL_PASSWORD,
} = process.env;
