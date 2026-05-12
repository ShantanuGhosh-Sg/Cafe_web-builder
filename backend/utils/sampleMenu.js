/**
 * Default sample menu — auto-injected when a user has zero menu items
 * so their site never looks empty on first publish.
 */
const getSampleMenu = (businessType = 'Cafe') => {
  const menus = {
    Cafe: [
      { name: 'Masala Chai', price: 30, category: 'Beverages', description: 'Freshly brewed with ginger & cardamom', isVeg: true },
      { name: 'Cold Coffee', price: 80, category: 'Beverages', description: 'Creamy blended cold coffee', isVeg: true },
      { name: 'Veg Sandwich', price: 60, category: 'Snacks', description: 'Toasted with fresh veggies & chutney', isVeg: true },
      { name: 'Samosa (2 pcs)', price: 25, category: 'Snacks', description: 'Crispy fried with potato filling', isVeg: true },
      { name: 'Gulab Jamun', price: 40, category: 'Desserts', description: 'Soft & syrupy — served warm', isVeg: true },
    ],
    'Sweet Shop': [
      { name: 'Gulab Jamun', price: 40, category: 'Desserts', isVeg: true },
      { name: 'Kaju Katli', price: 80, category: 'Specials', isVeg: true },
      { name: 'Rasgulla', price: 35, category: 'Desserts', isVeg: true },
      { name: 'Jalebi', price: 30, category: 'Desserts', isVeg: true },
      { name: 'Chai', price: 25, category: 'Beverages', isVeg: true },
    ],
    'Snack Shop': [
      { name: 'Samosa', price: 15, category: 'Snacks', isVeg: true },
      { name: 'Kachori', price: 20, category: 'Snacks', isVeg: true },
      { name: 'Pav Bhaji', price: 70, category: 'Main Course', isVeg: true },
      { name: 'Pani Puri', price: 40, category: 'Starters', isVeg: true },
      { name: 'Lassi', price: 50, category: 'Beverages', isVeg: true },
    ],
    Restaurant: [
      { name: 'Dal Makhani', price: 180, category: 'Main Course', description: 'Slow-cooked black lentils', isVeg: true },
      { name: 'Paneer Butter Masala', price: 200, category: 'Main Course', isVeg: true },
      { name: 'Butter Naan', price: 45, category: 'Main Course', isVeg: true },
      { name: 'Chicken Biryani', price: 250, category: 'Specials', isVeg: false },
      { name: 'Gulab Jamun', price: 60, category: 'Desserts', isVeg: true },
    ],
  };

  return (menus[businessType] || menus['Cafe']).map((item, i) => ({
    ...item,
    imageUrl: '',
    isAvailable: true,
    _isSample: true,
  }));
};

module.exports = { getSampleMenu };
