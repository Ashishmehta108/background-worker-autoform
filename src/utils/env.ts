import { configDotenv } from "dotenv";
configDotenv();

const env = process.env;

const supabaseUrl = env.SUPABASE_URL;
const supabaseAnonKey = env.SUPABASE_ANON_KEY;
const frontendUrl = env.FRONTEND_URL;
const webhookUrl = env.WEBHOOK_URL;
const port = env.PORT || 8080;
const redisHost = env.REDIS_HOST;
const redisPort = env.REDIS_PORT;
const redisPassword = env.REDIS_PASSWORD;
const redisUsername = env.REDIS_USERNAME;

if (!env.SUPABASE_URL) {
  throw new Error("Missing SUPABASE_URL in environment variables");
}
if (!env.SUPABASE_ANON_KEY) {
  throw new Error("Missing SUPABASE_ANON_KEY in environment variables");
}
if (!env.FRONTEND_URL) {
  throw new Error("Missing FRONTEND_URL in environment variables");
}
if (!env.WEBHOOK_URL) {
  throw new Error("Missing WEBHOOK_URL in environment variables");
}

if (!env.REDIS_HOST) {
  throw new Error("Missing REDIS_HOST in environment variables");
}
if (!env.REDIS_PORT) {
  throw new Error("Missing REDIS_PORT in environment variables");
}
if (!env.REDIS_PASSWORD) {
  throw new Error("Missing REDIS_PASSWORD in environment variables");
}
if (!env.REDIS_USERNAME) {
  throw new Error("Missing REDIS_USERNAME in environment variables");
}

export {
  supabaseAnonKey,
  supabaseUrl,
  frontendUrl,
  webhookUrl,
  port,
  redisHost,
  redisPort,
  redisPassword,
  redisUsername,
};
