import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(2000),
  company: z.string().optional(), // honeypot (should stay empty)
});

export type MessageInput = z.infer<typeof messageSchema>;

