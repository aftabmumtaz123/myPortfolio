import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  projectType: z.string().trim().max(80).optional().default(""),
  budget: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(20, "Please provide a little more detail (at least 20 characters).").max(5000),
  website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
