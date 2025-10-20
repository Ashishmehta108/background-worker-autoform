import { eq } from "drizzle-orm";
import { db } from "../db";
import { persona } from "../db/schema";

export const getPersona = async (personaId: string) => {
  const [data] = await db
    .select()
    .from(persona)
    .where(eq(persona.personaId, personaId));

  if (!data.personaId) throw new Error("persona didn't exists");
  if (!data.userId) throw new Error("persona has no associated userId");
  return data;
};
