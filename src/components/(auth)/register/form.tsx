'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, PasswordInput, Stack, TextInput } from '@mantine/core';
import { Controller, useForm } from 'react-hook-form';

import { PhoneNumberInput } from '~/components/core/phone-number';
import { Register, registerSchema } from '~/schemas/(auth)/register';

export function RegisterForm() {
  const form = useForm<Register>({
    mode: 'all',
    resolver: zodResolver(registerSchema),
    values: {
      email: '',
      password: '',
      phoneNumber: '',
    },
  });

  const onSubmit = (values: Register) => {
    alert(JSON.stringify(values, null, 2));
  };

  return (
    <Stack
      component="form"
      maw={400}
      w="100%"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Controller
        control={form.control}
        name="email"
        render={({ field, fieldState: { error } }) => (
          <TextInput
            {...field}
            autoFocus
            error={error?.message}
            label="Email"
            placeholder="Insert email"
            type="email"
          />
        )}
      />

      <Controller
        control={form.control}
        name="password"
        render={({ field, fieldState: { error } }) => (
          <PasswordInput
            {...field}
            error={error?.message}
            label="Password"
            placeholder="Insert password"
          />
        )}
      />

      <Controller
        control={form.control}
        name="phoneNumber"
        render={({ field, fieldState: { error } }) => (
          <PhoneNumberInput
            {...field}
            error={error?.message}
            label="Phone Number"
          />
        )}
      />

      <Button type="submit">Submit</Button>
    </Stack>
  );
}
