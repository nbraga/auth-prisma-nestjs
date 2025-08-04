import { z } from "zod";

export const confirmEmailUserSchema = z.object({
  userId: z.string().uuid(),
});

export type ConfirmEmailUserDto = z.infer<typeof confirmEmailUserSchema>;
