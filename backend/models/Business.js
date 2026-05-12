const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: {
    type: String,
    required: true,
    enum: ['Snacks', 'Beverages', 'Desserts', 'Main Course', 'Breakfast', 'Starters', 'Specials', 'Other']
  },
  description: { type: String, trim: true, maxlength: 200 },
  imageUrl: { type: String, default: '' },
  isAvailable: { type: Boolean, default: true },
  isVeg: { type: Boolean, default: true }
});

const businessSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  // Business Info
  businessName: { type: String, required: true, trim: true, maxlength: 100 },
  tagline: { type: String, trim: true, maxlength: 150 },
  description: { type: String, trim: true, maxlength: 1000 },
  businessType: {
    type: String,
    enum: ['Cafe', 'Snack Shop', 'Sweet Shop', 'Restaurant', 'Bakery', 'Juice Bar', 'Other'],
    default: 'Cafe'
  },

  // Media
  logoUrl: { type: String, default: '' },
  shopImages: [{ type: String }],
  heroImage: { type: String, default: '' },

  // Menu
  menuItems: [menuItemSchema],

  // Contact & Location
  phone: { type: String, trim: true },
  email: { type: String, trim: true, lowercase: true },
  address: { type: String, trim: true, maxlength: 300 },
  city: { type: String, trim: true },
  state: { type: String, trim: true },
  pincode: { type: String, trim: true },
  googleMapsLink: { type: String, trim: true },
  googleMapsEmbedUrl: { type: String, trim: true },

  // Social
  whatsapp: { type: String, trim: true },
  instagram: { type: String, trim: true },
  facebook: { type: String, trim: true },

  // Site settings
  themeColor: { type: String, default: '#D97706' },
  isPublished: { type: Boolean, default: false },
  
  // SEO
  metaTitle: { type: String, trim: true },
  metaDescription: { type: String, trim: true },

  // Timing
  openingHours: {
    monday: { open: String, close: String, closed: Boolean },
    tuesday: { open: String, close: String, closed: Boolean },
    wednesday: { open: String, close: String, closed: Boolean },
    thursday: { open: String, close: String, closed: Boolean },
    friday: { open: String, close: String, closed: Boolean },
    saturday: { open: String, close: String, closed: Boolean },
    sunday: { open: String, close: String, closed: Boolean }
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

businessSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Business', businessSchema);
