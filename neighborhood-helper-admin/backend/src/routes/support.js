const express = require('express');
const { requireSupportOrAbove } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/support/tickets
// @desc Get support tickets
// @access Private (Support+)
router.get('/tickets', requireSupportOrAbove, async (req, res) => {
  res.json({ message: 'Support tickets - implementation coming soon' });
});

module.exports = router;
