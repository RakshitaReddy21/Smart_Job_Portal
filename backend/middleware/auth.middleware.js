// ============================================================
// middleware/auth.middleware.js — JWT Verification
// ============================================================

const jwt = require('jsonwebtoken');

const JWT_SECRET = 'prepsmart_secret_key_2025'; // In production: use env variable

/**
 * verifyToken — protects private routes.
 * Reads the Bearer token from Authorization header,
 * verifies it, and attaches the decoded user to req.user.
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided. Access denied.' });
  }

  // Header format: "Bearer <token>"
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token missing. Access denied.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email, name }
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = { verifyToken, JWT_SECRET };