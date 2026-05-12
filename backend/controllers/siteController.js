const User = require('../models/User');
const Business = require('../models/Business');

// @desc    Get public site data by username
// @route   GET /api/site/:username
const getSiteByUsername = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }

    const business = await Business.findOne({ owner: user._id });
    if (!business || !business.isPublished) {
      return res.status(404).json({ 
        success: false, 
        message: 'This site is not published yet' 
      });
    }

    res.json({
      success: true,
      site: {
        ...business.toObject(),
        ownerName: user.name,
        username: user.username
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Preview site (authenticated, even if unpublished)
// @route   GET /api/site/preview/:username
const previewSite = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }

    const business = await Business.findOne({ owner: user._id });
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    res.json({
      success: true,
      site: {
        ...business.toObject(),
        ownerName: user.name,
        username: user.username
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSiteByUsername, previewSite };
