const express = require('express');
const { requireSupportOrAbove } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/analytics/overview
// @desc Get analytics overview
// @access Private (Support+)
router.get('/overview', requireSupportOrAbove, async (req, res) => {
  res.json({ message: 'Analytics overview - implementation coming soon' });
});

module.exports = router;
