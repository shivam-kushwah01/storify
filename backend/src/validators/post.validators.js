import { z } from 'zod'

export const createPostSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    content: z.string().min(1),
    coverImage: z.string().url().optional(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().optional()
  }),
  query: z.object({}).passthrough(),
  params: z.object({})
})

export const updatePostSchema = z.object({
  body: z.object({
    title: z.string().min(2).optional(),
    content: z.string().min(1).optional(),
    coverImage: z.string().url().optional(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().optional()
  }),
  query: z.object({}).passthrough(),
  params: z.object({ id: z.string().length(24, 'Invalid post id') })
})
