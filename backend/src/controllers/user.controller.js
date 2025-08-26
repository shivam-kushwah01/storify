import catchAsync from '../utils/catchAsync.js'
import User from '../models/User.js'

export const getMe = catchAsync(async (req, res) => {
  res.json({ user: req.user })
})

export const updateMe = catchAsync(async (req, res) => {
  const { name, avatarUrl } = req.body
  if (name) req.user.name = name
  if (avatarUrl) req.user.avatarUrl = avatarUrl
  await req.user.save()
  res.json({ user: req.user })
})

export const getPublicProfile = catchAsync(async (req, res) => {
  const user = await User.findById(req.params.id).select('name avatarUrl createdAt')
  if (!user) return res.status(404).json({ error: { message: 'User not found' } })
  res.json({ user })
})
