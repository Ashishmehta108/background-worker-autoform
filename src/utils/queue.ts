import Bull from "bull";
import { redisHost, redisPassword, redisPort, redisUsername } from "./env";

export const queue = new Bull("parse-pdf-queue", {
  redis: {
    host: redisHost,
    password: redisPassword,
    port: Number(redisPort),
    username: redisUsername,
  },
});

// queue.add({
//   personaId: "examplePersonaId",
//   requestId: "exampleRequestId",
//   document: "exampleDocument",
// });

// const processq = queue.process(async (job) => {
//   console.log("Processing job:", job.id, job.data);
//   const data = await getFileContent("exampleDocument", "exampleFolder");
//   const info = await callAi(data);
//   await callWebhook(info!);
// });
