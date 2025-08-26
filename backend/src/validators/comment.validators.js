import { z } from 'zod'

export const createCommentSchema = z.object({
  body: z.object({
    content: z.string().min(1)
  }),
  query: z.object({}).passthrough(),
  params: z.object({ postId: z.string().length(24, 'Invalid post id') })
})
