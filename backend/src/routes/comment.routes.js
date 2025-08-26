import { Router } from 'express'
import { requireAuth } from '../middleware/auth.js'
import validate from '../middleware/validate.js'
import { createCommentSchema } from '../validators/comment.validators.js'
import { listComments, createComment, deleteComment } from '../controllers/comment.controller.js'

const router = Router()

router.get('/posts/:postId/comments', listComments)
router.post('/posts/:postId/comments', requireAuth, validate(createCommentSchema), createComment)
router.delete('/comments/:id', requireAuth, deleteComment)

export default router
