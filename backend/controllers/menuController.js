const Business = require('../models/Business');

// @desc    Get all menu items
// @route   GET /api/menu
const getMenu = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) return res.status(404).json({ success: false, message: 'Business not found' });
    res.json({ success: true, menuItems: business.menuItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add menu item
// @route   POST /api/menu
const addMenuItem = async (req, res) => {
  try {
    const { name, price, category, description, imageUrl, isVeg } = req.body;
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) return res.status(404).json({ success: false, message: 'Business not found' });

    business.menuItems.push({ name, price, category, description, imageUrl, isVeg });
    await business.save();

    res.status(201).json({ 
      success: true, 
      message: 'Menu item added!',
      menuItems: business.menuItems 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update menu item
// @route   PUT /api/menu/:itemId
const updateMenuItem = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) return res.status(404).json({ success: false, message: 'Business not found' });

    const item = business.menuItems.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Menu item not found' });

    Object.assign(item, req.body);
    await business.save();

    res.json({ success: true, message: 'Menu item updated!', menuItems: business.menuItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:itemId
const deleteMenuItem = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) return res.status(404).json({ success: false, message: 'Business not found' });

    business.menuItems = business.menuItems.filter(
      item => item._id.toString() !== req.params.itemId
    );
    await business.save();

    res.json({ success: true, message: 'Menu item deleted!', menuItems: business.menuItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Bulk update menu
// @route   PUT /api/menu/bulk
const bulkUpdateMenu = async (req, res) => {
  try {
    const { menuItems } = req.body;
    const business = await Business.findOneAndUpdate(
      { owner: req.user._id },
      { menuItems, updatedAt: new Date() },
      { new: true }
    );
    res.json({ success: true, message: 'Menu saved!', menuItems: business.menuItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getMenu, addMenuItem, updateMenuItem, deleteMenuItem, bulkUpdateMenu };
