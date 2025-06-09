'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Group, PasswordInput, Stack, TextInput } from '@mantine/core';
import { Controller, useForm } from 'react-hook-form';

import { Login, loginSchema } from '~/schemas/(auth)/login';

export function LoginForm() {
  const form = useForm<Login>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: Login) => {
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

      <Group mt="xs">
        <Button type="submit">Login Now</Button>
      </Group>
    </Stack>
  );
}
