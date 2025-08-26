import createError from 'http-errors'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing access token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};


export function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return next(createError(401, 'Unauthorized'))
    if (req.user.role !== role) return next(createError(403, 'Forbidden'))
    next()
  }
}
