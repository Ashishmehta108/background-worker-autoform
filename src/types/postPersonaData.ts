import z from "zod";

export const personaDataSchema = z.object({
  personaId: z.string(),
  requestId: z.string(),
  document: z.object({
    storagePath: z.string(),
    storageFolder: z.string(),
  }),
});
