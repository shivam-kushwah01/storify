import createError from 'http-errors'
import Post from '../models/Post.js'
import catchAsync from '../utils/catchAsync.js'

export const listPosts = catchAsync(async (req, res) => {
  const { page = 1, limit = 10, q = '', author } = req.query
  const filter = {}
  if (q) filter.$text = { $search: q }
  if (author) filter.author = author
  const skip = (Number(page) - 1) * Number(limit)
  const [items, total] = await Promise.all([
    Post.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('author', 'name avatarUrl'),
    Post.countDocuments(filter)
  ])
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) })
})

export const createPost = catchAsync(async (req, res) => {
  const body = req.body
  const post = await Post.create({ ...body, author: req.user._id })
  res.status(201).json({ post })
})

export const getPost = catchAsync(async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'name avatarUrl')
  if (!post) throw createError(404, 'Post not found')
  res.json({ post })
})

export const updatePost = catchAsync(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) throw createError(404, 'Post not found')
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw createError(403, 'Forbidden')
  }
  Object.assign(post, req.body)
  await post.save()
  res.json({ post })
})

export const deletePost = catchAsync(async (req, res) => {
  const post = await Post.findById(req.params.id)
  if (!post) throw createError(404, 'Post not found')
  if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw createError(403, 'Forbidden')
  }
  await post.deleteOne()
  res.json({ ok: true })
})
