const express = require('express');
const { requireSupportOrAbove } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/notifications
// @desc Get notifications
// @access Private (Support+)
router.get('/', requireSupportOrAbove, async (req, res) => {
  res.json({ message: 'Notifications - implementation coming soon' });
});

module.exports = router;
