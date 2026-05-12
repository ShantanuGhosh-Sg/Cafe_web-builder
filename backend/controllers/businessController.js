const Business = require('../models/Business');

// @desc    Get user's business
// @route   GET /api/business
const getBusiness = async (req, res) => {
  try {
    let business = await Business.findOne({ owner: req.user._id });
    if (!business) {
      business = await Business.create({ 
        owner: req.user._id, 
        businessName: `${req.user.name}'s Cafe` 
      });
    }
    res.json({ success: true, business });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update business info
// @route   PUT /api/business
const updateBusiness = async (req, res) => {
  try {
    const allowedFields = [
      'businessName', 'tagline', 'description', 'businessType',
      'phone', 'email', 'address', 'city', 'state', 'pincode',
      'googleMapsLink', 'googleMapsEmbedUrl',
      'whatsapp', 'instagram', 'facebook',
      'themeColor', 'isPublished', 'metaTitle', 'metaDescription',
      'openingHours', 'logoUrl', 'heroImage', 'shopImages'
    ];

    const updates = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const business = await Business.findOneAndUpdate(
      { owner: req.user._id },
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true, upsert: true }
    );

    res.json({ 
      success: true, 
      message: 'Business updated successfully!', 
      business 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Publish / unpublish site
// @route   PATCH /api/business/publish
const togglePublish = async (req, res) => {
  try {
    const business = await Business.findOne({ owner: req.user._id });
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business not found' });
    }

    business.isPublished = !business.isPublished;
    await business.save();

    res.json({
      success: true,
      message: business.isPublished ? 'Site published!' : 'Site unpublished.',
      isPublished: business.isPublished
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getBusiness, updateBusiness, togglePublish };
