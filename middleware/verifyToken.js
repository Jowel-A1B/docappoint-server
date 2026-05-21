import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
  // Token extraction: prefer cookie `token` but fall back to 'Authorization: Bearer <token>'.
  // Note: `authorization` header may be undefined; keep current behavior unchanged.
  // Safely extract token from cookie or Authorization header (Bearer token).
  // Use optional chaining to avoid calling `.split` on undefined.
  const token = req.cookies?.token || req.headers?.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(403).json({ message: 'Forbidden: Invalid token' });
  }
};

export default verifyToken;
