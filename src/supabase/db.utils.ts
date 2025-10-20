import { eq } from "drizzle-orm";
import { db } from "../db";
import { personaRequest } from "../db/schema";

export const CheckReq = async (requestId: string, personaId: string) => {
  console.log("Checking requestId and personaId:", requestId, personaId);
  const [data] = await db
    .select()
    .from(personaRequest)
    .where(eq(personaRequest.requestId, requestId));

  console.log("Data fetched from personaRequest table:", data);

  if (data.requestId) {
    return true;
  }
  return false;
};
