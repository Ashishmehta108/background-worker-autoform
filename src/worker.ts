import { queue } from "./utils/queue";
import { getFileContent } from "./supabase/download";
import callAi from "./ai/ai";
import { callWebhook } from "./webhooks/callwebhook";
import { getPersona } from "./supabase/getPersona";
import { CheckReq } from "./supabase/db.utils";

queue.process(async (job) => {
  console.log("Worker processing job:", job.id, job.data);
  const checkRequest = await CheckReq(job.data.requestId, job.data.personaId);
  console.log("checkRequest", checkRequest);
  if (!checkRequest) {
    console.log("requestId unauthenticated ");
    return;
  }
  const persona = await getPersona(job.data.personaId);
  console.log(persona);
  const data = await getFileContent(
    job.data.document.storagePath,
    job.data.document.storageFolder
  );
  //@ts-ignore
  const info = await callAi(data, persona);
  await callWebhook(info!, job.data.personaId);
});

// queue.process(async (job) => {
//   console.log("job got");
//   await fetch("http://localhost:3000/api/persona/personaId", {
//     method: "PUT",
//     body: JSON.stringify({ message: "hi" }),
//   });
// });
