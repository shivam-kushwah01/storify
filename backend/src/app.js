import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import path from 'path'
import { fileURLToPath } from 'url'
import rateLimit from 'express-rate-limit'
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import postRoutes from './routes/post.routes.js'
import commentRoutes from './routes/comment.routes.js'
import errorHandler from './middleware/error.js'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Security + CORS
app.use(helmet())

// Enable CORS for all origins (development only)
app.use(cors());

// Or for specific origins (recommended for production)
app.use(cors({
  origin: "http://localhost:5173", // Your frontend URL
  credentials: true // If you need to send cookies
}));


// Common
app.use(express.json({ limit: '2mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'))

// Rate limit (generic)
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }))

// Static uploads
const uploadDir = process.env.UPLOAD_DIR || 'uploads'
app.use('/uploads', express.static(path.join(__dirname, uploadDir)))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/posts', postRoutes)
app.use('/api', commentRoutes) // includes /posts/:postId/comments & /comments/:id

app.get('/api/health', (req, res) => res.json({ ok: true }))

// Error handler
app.use(errorHandler)

export default app
