import { z } from 'zod';

import { emailSchema } from '~/schemas/misc';

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().nonempty('Password is required'),
});

export type Login = z.infer<typeof loginSchema>;
