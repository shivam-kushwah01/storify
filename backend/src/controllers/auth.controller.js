import createError from 'http-errors'
import User from '../models/User.js'
import { signAccessToken, signRefreshToken, verifyRefresh } from '../utils/generateTokens.js'
import catchAsync from '../utils/catchAsync.js'

export const register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body
  const exists = await User.findOne({ email })
  if (exists) throw createError(409, 'Email already in use')
  const user = await User.create({ name, email, password })
  const accessToken = signAccessToken({ sub: user._id.toString(), role: user.role })
  const refreshToken = signRefreshToken({ sub: user._id.toString() })
  user.refreshTokens.push({ token: refreshToken })
  await user.save()
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl }, accessToken, refreshToken })
})

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email }).select('+password')
  if (!user) throw createError(401, 'Invalid credentials')
  const ok = await user.comparePassword(password)
  if (!ok) throw createError(401, 'Invalid credentials')
  const accessToken = signAccessToken({ sub: user._id.toString(), role: user.role })
  const refreshToken = signRefreshToken({ sub: user._id.toString() })
  user.refreshTokens.push({ token: refreshToken })
  await user.save()
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl }, accessToken, refreshToken })
})

export const me = catchAsync(async (req, res) => {
  res.json({ user: req.user })
})

export const refresh = catchAsync(async (req, res) => {
  const { refreshToken } = req.body
  const decoded = verifyRefresh(refreshToken)
  const user = await User.findById(decoded.sub)
  if (!user) throw createError(401, 'Invalid refresh token')
  const stored = user.refreshTokens.find(rt => rt.token === refreshToken)
  if (!stored) throw createError(401, 'Refresh token revoked')
  // rotate
  user.refreshTokens = user.refreshTokens.filter(rt => rt.token !== refreshToken)
  const newRefresh = signRefreshToken({ sub: user._id.toString() })
  user.refreshTokens.push({ token: newRefresh })
  await user.save()
  const accessToken = signAccessToken({ sub: user._id.toString(), role: user.role })
  res.json({ accessToken, refreshToken: newRefresh })
})

export const logout = catchAsync(async (req, res) => {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null
  if (!token) return res.json({ ok: true }) // nothing to do
  // Invalidate all refresh tokens for this user (or optionally only current one if passed)
  const user = await User.findById(req.user._id)
  user.refreshTokens = []
  await user.save()
  res.json({ ok: true })
})
