const jwt = require('jsonwebtoken');
const { query } = require('../database/connection');

const requireAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Get user details from database
    const userResult = await query(
      'SELECT id, email, role, first_name, last_name, is_suspended, is_banned FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid token. User not found.' });
    }

    const user = userResult.rows[0];

    if (user.is_suspended) {
      return res.status(403).json({ message: 'Account suspended.' });
    }

    if (user.is_banned) {
      return res.status(403).json({ message: 'Account banned.' });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token.' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired.' });
    }
    
    console.error('Auth middleware error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Insufficient permissions. Required roles: ' + roles.join(', ') 
      });
    }

    next();
  };
};

const requireSuperAdmin = requireRole('super_admin');
const requireModeratorOrAbove = requireRole('super_admin', 'moderator');
const requireSupportOrAbove = requireRole('super_admin', 'moderator', 'support');

module.exports = {
  requireAuth,
  requireRole,
  requireSuperAdmin,
  requireModeratorOrAbove,
  requireSupportOrAbove,
};
