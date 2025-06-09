import { z } from 'zod';

export const profileSchema = z.object({
  fullName: z.string().default(''),
  email: z.string().email(),
});

export type Profile = z.infer<typeof profileSchema>;
