import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string({
    required_error: "Email jest wymagany",
  }).email("Niepoprawny format email"),
  password: z.string({
    required_error: "Hasło jest wymagane",
  }).min(8, "Hasło musi mieć co najmniej 8 znaków"),
});

export const loginSchema = z.object({
  email: z.string({
    required_error: "Email jest wymagany",
  }).email("Niepoprawny format email"),
  password: z.string({
    required_error: "Hasło jest wymagane",
  }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
