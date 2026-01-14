import type * as z from 'zod';

export async function delay(ms: number = 1000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function randomDelay(minMs: number = 500, maxMs: number = 1500) {
  const ms = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;

  return delay(ms);
}

export function buildZodErrors(issues: z.core.$ZodIssue[]) {
  return issues.map((issue) => ({
    attr: issue.path.join('.'),
    detail: issue.message,
    code: issue.code,
  }));
}
