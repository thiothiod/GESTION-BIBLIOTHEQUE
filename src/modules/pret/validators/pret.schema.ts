import { z } from "zod";

export const createPretSchema = z.object({
  idAdherent: z.coerce
    .number()
    .positive("L'id adhérent doit être positif"),

  idOuvrage: z.coerce
    .number()
    .positive("L'id ouvrage doit être positif"),
});
