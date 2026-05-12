const express = require('express');
const { getBusiness, updateBusiness, togglePublish } = require('../controllers/businessController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getBusiness);
router.put('/', updateBusiness);
router.patch('/publish', togglePublish);

module.exports = router;
