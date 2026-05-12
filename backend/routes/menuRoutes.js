const express = require('express');
const { getMenu, addMenuItem, updateMenuItem, deleteMenuItem, bulkUpdateMenu } = require('../controllers/menuController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getMenu);
router.post('/', addMenuItem);
router.put('/bulk', bulkUpdateMenu);
router.put('/:itemId', updateMenuItem);
router.delete('/:itemId', deleteMenuItem);

module.exports = router;
