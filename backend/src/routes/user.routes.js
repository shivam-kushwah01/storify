import { Router } from 'express'
import { requireAuth } from '../middleware/auth.js'
import { getMe, updateMe, getPublicProfile } from '../controllers/user.controller.js'

const router = Router()

router.get('/me', requireAuth, getMe)
router.put('/me', requireAuth, updateMe)
router.get('/:id', getPublicProfile)

export default router
