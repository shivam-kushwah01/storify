import createError from 'http-errors'
import Comment from '../models/Comment.js'
import Post from '../models/Post.js'
import catchAsync from '../utils/catchAsync.js'

export const listComments = catchAsync(async (req, res) => {
  const { postId } = req.params
  const comments = await Comment.find({ post: postId }).sort({ createdAt: -1 }).populate('author', 'name avatarUrl')
  res.json({ items: comments })
})

export const createComment = catchAsync(async (req, res) => {
  const { postId } = req.params
  const exists = await Post.exists({ _id: postId })
  if (!exists) throw createError(404, 'Post not found')
  const comment = await Comment.create({ content: req.body.content, post: postId, author: req.user._id })
  res.status(201).json({ comment })
})

export const deleteComment = catchAsync(async (req, res) => {
  const comment = await Comment.findById(req.params.id)
  if (!comment) throw createError(404, 'Comment not found')
  if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw createError(403, 'Forbidden')
  }
  await comment.deleteOne()
  res.json({ ok: true })
})
