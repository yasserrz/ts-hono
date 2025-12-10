import { z } from 'zod';

export const userSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  age: z.number().int().min(0, 'Age must be positive').optional(),
  createdAt: z.date().optional(),
});

export type User = z.infer<typeof userSchema>;
