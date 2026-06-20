import * as z from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email format" }).min(1, { message: "Email cannot be empty" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const createTicketSchema = z.object({
  title: z
    .string()
    .min(1, { message: "Title cannot be empty" })
    .max(100, { message: "Title cannot exceed 100 characters" }),
  description: z.string().min(1, { message: "Description cannot be empty" }),
});

export const commentSchema = z.object({
  content: z.string().min(1, { message: "Comment cannot be empty" }),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type CreateTicketFormData = z.infer<typeof createTicketSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;
