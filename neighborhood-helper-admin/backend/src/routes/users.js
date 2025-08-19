const express = require('express');
const { query } = require('../database/connection');
const { requireSupportOrAbove, requireModeratorOrAbove } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/users
// @desc Get all users with pagination and filtering
// @access Private (Support+)
router.get('/', requireSupportOrAbove, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';
    const role = req.query.role || '';
    const status = req.query.status || '';

    let whereClause = "WHERE role = 'user'";
    const queryParams = [];
    let paramIndex = 1;

    if (search) {
      whereClause += ` AND (first_name ILIKE $${paramIndex} OR last_name ILIKE $${paramIndex} OR email ILIKE $${paramIndex})`;
      queryParams.push(`%${search}%`);
      paramIndex++;
    }

    if (status === 'suspended') {
      whereClause += ` AND is_suspended = true`;
    } else if (status === 'banned') {
      whereClause += ` AND is_banned = true`;
    } else if (status === 'active') {
      whereClause += ` AND is_suspended = false AND is_banned = false`;
    }

    const usersResult = await query(`
      SELECT 
        id, email, first_name, last_name, phone, neighborhood,
        is_verified, is_suspended, is_banned, created_at, last_login
      FROM users
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `, [...queryParams, limit, offset]);

    const countResult = await query(`
      SELECT COUNT(*) as total FROM users ${whereClause}
    `, queryParams);

    const total = parseInt(countResult.rows[0].total);
    const totalPages = Math.ceil(total / limit);

    res.json({
      users: usersResult.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// @route GET /api/users/:id
// @desc Get user by ID
// @access Private (Support+)
router.get('/:id', requireSupportOrAbove, async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    
    const userResult = await query(`
      SELECT 
        id, email, first_name, last_name, phone, address, neighborhood,
        is_verified, is_suspended, is_banned, role, created_at, updated_at, last_login
      FROM users
      WHERE id = $1
    `, [userId]);

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(userResult.rows[0]);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// @route PUT /api/users/:id/suspend
// @desc Suspend user
// @access Private (Moderator+)
router.put('/:id/suspend', requireModeratorOrAbove, async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const { reason } = req.body;

    await query(`
      UPDATE users 
      SET is_suspended = true, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $1 AND role = 'user'
    `, [userId]);

    // Log the action
    await query(`
      INSERT INTO activity_logs (user_id, action, resource_type, resource_id, details)
      VALUES ($1, $2, $3, $4, $5)
    `, [req.user.id, 'suspend_user', 'user', userId, JSON.stringify({ reason })]);

    res.json({ message: 'User suspended successfully' });
  } catch (error) {
    console.error('Suspend user error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// @route PUT /api/users/:id/unsuspend
// @desc Unsuspend user
// @access Private (Moderator+)
router.put('/:id/unsuspend', requireModeratorOrAbove, async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    await query(`
      UPDATE users 
      SET is_suspended = false, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $1 AND role = 'user'
    `, [userId]);

    // Log the action
    await query(`
      INSERT INTO activity_logs (user_id, action, resource_type, resource_id)
      VALUES ($1, $2, $3, $4)
    `, [req.user.id, 'unsuspend_user', 'user', userId]);

    res.json({ message: 'User unsuspended successfully' });
  } catch (error) {
    console.error('Unsuspend user error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
