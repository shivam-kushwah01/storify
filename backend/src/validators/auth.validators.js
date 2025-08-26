import { z } from 'zod'

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6)
  }),
  query: z.object({}).passthrough(),
  params: z.object({})
})

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6)
  }),
  query: z.object({}).passthrough(),
  params: z.object({})
})

export const refreshSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(10)
  }),
  query: z.object({}).passthrough(),
  params: z.object({})
})
