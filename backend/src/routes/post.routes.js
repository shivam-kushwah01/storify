import { Router } from 'express'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import validate from '../middleware/validate.js'
import { requireAuth } from '../middleware/auth.js'
import { createPostSchema, updatePostSchema } from '../validators/post.validators.js'
import { listPosts, createPost, getPost, updatePost, deletePost} from '../controllers/post.controller.js'
import catchAsync from '../utils/catchAsync.js'

const router = Router()

router.get('/', listPosts)
router.get('/:id', getPost)

router.post('/', requireAuth, validate(createPostSchema), createPost)
router.patch('/:id', requireAuth, validate(updatePostSchema), updatePost)
router.delete('/:id', requireAuth, deletePost)

// Uploads
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const uploadDir = process.env.UPLOAD_DIR || 'uploads'

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', uploadDir)),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    const base = path.basename(file.originalname, ext).replace(/[^a-z0-9]/gi, '-').toLowerCase()
    cb(null, `${Date.now()}-${base}${ext}`)
  }
})
const upload = multer({ storage })

router.post('/uploads', requireAuth, upload.single('file'), catchAsync(async (req, res) => {
  const base = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`
  const fileUrl = `${base}/uploads/${req.file.filename}`
  res.status(201).json({ url: fileUrl })
}))

export default router
