import { z } from "zod";

export const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, "Senha atual é obrigatória"),
  newPassword: z.string().min(8, "Nova senha deve ter pelo menos 8 caracteres"),
});

export type ChangePasswordDto = z.infer<typeof changePasswordSchema>;
