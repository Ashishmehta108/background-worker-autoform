import { createClient } from "redis";
import { redisHost, redisPassword, redisPort, redisUsername } from "../utils/env";

export const client = createClient({
  username: redisUsername,
  password: redisPassword,
  socket: {
    host: redisHost,
    port: Number(redisPort),
  },
});

client.on("error", (err: any) => console.log("Redis Client Error", err));
