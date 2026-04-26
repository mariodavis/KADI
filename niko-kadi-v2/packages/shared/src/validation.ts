import { z } from "zod";

export const idNumberSchema = z
  .string()
  .regex(/^\d{6,10}$/, "ID number must be 6 to 10 digits");

export const voterInputSchema = z.object({
  idNumber: idNumberSchema,
  surname: z.string().min(2),
});
