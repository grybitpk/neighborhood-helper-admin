const express = require('express');
const { requireModeratorOrAbove } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/moderation/reports
// @desc Get pending reports
// @access Private (Moderator+)
router.get('/reports', requireModeratorOrAbove, async (req, res) => {
  res.json({ message: 'Moderation reports - implementation coming soon' });
});

module.exports = router;
