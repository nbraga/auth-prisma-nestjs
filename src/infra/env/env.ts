import { z } from "zod";

export const envSchema = z.object({
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string(),
  PORT: z.coerce.number().optional().default(3333),
  MAIL_FROM: z.string(),
  MAIL_HOST: z.string(),
  MAIL_PORT: z.coerce.number(),
  MAIL_USER: z.string(),
  MAIL_PASS: z.string(),
  FRONTEND_URL: z.string(),
  RECAPTCHA_SECRET_KEY: z.string().optional().default(""),
  EMAIL_CONTACT_US: z.email(),
  BUCKET_REGION: z.string(),
  BUCKET_NAMESPACE: z.string(),
  BUCKET_ACCESS_KEY: z.string(),
  BUCKET_SECRET_KEY: z.string(),
  BUCKET_BUCKET: z.string(),
});

export type Env = z.infer<typeof envSchema>;
