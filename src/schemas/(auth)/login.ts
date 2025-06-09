import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address').default(''),
  password: z.string().nonempty('Password is required').default(''),
});

export type Login = z.infer<typeof loginSchema>;
