import { z } from 'zod';

import { loginSchema } from '~/schemas/(auth)/login';

export const registerSchema = loginSchema.extend({
  phoneNumber: z
    .string()
    .regex(
      /^(?:8[1-9][0-9]{6,10}|[2-9][0-9]{1,3}[0-9]{5,8})$/,
      'Invalid phone number format',
    ),
});

export type Register = z.infer<typeof registerSchema>;
