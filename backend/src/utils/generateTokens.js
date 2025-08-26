import jwt from 'jsonwebtoken'

export function signAccessToken(payload) {
  const secret = process.env.JWT_ACCESS_SECRET
  const expiresIn = process.env.JWT_ACCESS_EXPIRES || '15m'
  return jwt.sign(payload, secret, { expiresIn })
}

export function signRefreshToken(payload) {
  const secret = process.env.JWT_REFRESH_SECRET
  const expiresIn = process.env.JWT_REFRESH_EXPIRES || '7d'
  return jwt.sign(payload, secret, { expiresIn })
}

export function verifyAccess(token) {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET)
}

export function verifyRefresh(token) {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET)
}
