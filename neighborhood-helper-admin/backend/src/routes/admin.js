const express = require('express');
const { query } = require('../database/connection');
const { requireSupportOrAbove } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/admin/dashboard/stats
// @desc Get dashboard statistics
// @access Private (Support+)
router.get('/dashboard/stats', requireSupportOrAbove, async (req, res) => {
  try {
    // Get total users
    const totalUsersResult = await query(
      'SELECT COUNT(*) as count FROM users WHERE role = $1',
      ['user']
    );

    // Get active requests
    const activeRequestsResult = await query(
      'SELECT COUNT(*) as count FROM requests WHERE status = $1',
      ['active']
    );

    // Get completed helps
    const completedHelpsResult = await query(
      'SELECT COUNT(*) as count FROM requests WHERE status = $1',
      ['completed']
    );

    // Get pending reports
    const pendingReportsResult = await query(
      'SELECT COUNT(*) as count FROM reports WHERE status = $1',
      ['pending']
    );

    // Get user growth (last 30 days)
    const userGrowthResult = await query(`
      SELECT COUNT(*) as count 
      FROM users 
      WHERE role = 'user' AND created_at >= CURRENT_DATE - INTERVAL '30 days'
    `);

    // Get request growth (last 30 days)
    const requestGrowthResult = await query(`
      SELECT COUNT(*) as count 
      FROM requests 
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
    `);

    const stats = {
      totalUsers: {
        count: parseInt(totalUsersResult.rows[0].count),
        growth: parseInt(userGrowthResult.rows[0].count),
      },
      activeRequests: {
        count: parseInt(activeRequestsResult.rows[0].count),
        growth: parseInt(requestGrowthResult.rows[0].count),
      },
      completedHelps: {
        count: parseInt(completedHelpsResult.rows[0].count),
      },
      pendingReports: {
        count: parseInt(pendingReportsResult.rows[0].count),
      },
    };

    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// @route GET /api/admin/dashboard/activity
// @desc Get recent activity for dashboard
// @access Private (Support+)
router.get('/dashboard/activity', requireSupportOrAbove, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const activityResult = await query(`
      SELECT 
        al.id,
        al.action,
        al.resource_type,
        al.resource_id,
        al.created_at,
        u.first_name,
        u.last_name,
        u.email
      FROM activity_logs al
      LEFT JOIN users u ON al.user_id = u.id
      ORDER BY al.created_at DESC
      LIMIT $1
    `, [limit]);

    const activities = activityResult.rows.map(row => ({
      id: row.id,
      action: row.action,
      resourceType: row.resource_type,
      resourceId: row.resource_id,
      user: row.first_name && row.last_name 
        ? `${row.first_name} ${row.last_name}`
        : row.email || 'Unknown User',
      timestamp: row.created_at,
    }));

    res.json(activities);
  } catch (error) {
    console.error('Dashboard activity error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// @route GET /api/admin/dashboard/charts/activity
// @desc Get activity chart data
// @access Private (Support+)
router.get('/dashboard/charts/activity', requireSupportOrAbove, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;

    // Get daily user registrations
    const userRegistrationsResult = await query(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM users
      WHERE role = 'user' 
        AND created_at >= CURRENT_DATE - INTERVAL '${days} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    // Get daily request creations
    const requestsResult = await query(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as count
      FROM requests
      WHERE created_at >= CURRENT_DATE - INTERVAL '${days} days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    // Get daily completed helps
    const completedHelpsResult = await query(`
      SELECT 
        DATE(updated_at) as date,
        COUNT(*) as count
      FROM requests
      WHERE status = 'completed' 
        AND updated_at >= CURRENT_DATE - INTERVAL '${days} days'
      GROUP BY DATE(updated_at)
      ORDER BY date ASC
    `);

    const chartData = {
      userRegistrations: userRegistrationsResult.rows,
      requests: requestsResult.rows,
      completedHelps: completedHelpsResult.rows,
    };

    res.json(chartData);
  } catch (error) {
    console.error('Dashboard chart error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// @route GET /api/admin/system/health
// @desc Get system health information
// @access Private (Support+)
router.get('/system/health', requireSupportOrAbove, async (req, res) => {
  try {
    // Database connection check
    const dbHealthResult = await query('SELECT 1');
    const dbHealth = dbHealthResult.rows.length > 0;

    // Get basic system stats
    const systemStats = {
      database: {
        connected: dbHealth,
        timestamp: new Date().toISOString(),
      },
      server: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        version: process.version,
        environment: process.env.NODE_ENV || 'development',
      },
    };

    res.json(systemStats);
  } catch (error) {
    console.error('System health error:', error);
    res.status(500).json({ 
      message: 'System health check failed',
      database: { connected: false },
      server: { status: 'error' },
    });
  }
});

module.exports = router;
