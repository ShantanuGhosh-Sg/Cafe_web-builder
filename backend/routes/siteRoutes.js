const express = require('express');
const { getSiteByUsername, previewSite } = require('../controllers/siteController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/preview/:username', protect, previewSite);
router.get('/:username', getSiteByUsername);

module.exports = router;
