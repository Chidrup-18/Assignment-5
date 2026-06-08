const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/foodexpress');

const User = require('./models/User');
const Menu = require('./models/Menu');

const menuItems = [
  { name: 'Crispy Veg Rolls', description: 'Golden fried rolls stuffed with spiced vegetables', price: 149, category: 'Starters', available: true },
  { name: 'Paneer Tikka', description: 'Smoky marinated paneer chunks with mint chutney', price: 229, category: 'Starters', available: true },
  { name: 'Chicken Wings', description: 'Spicy buffalo wings served with blue cheese dip', price: 269, category: 'Starters', available: true },
  { name: 'Butter Chicken', description: 'Tender chicken in rich tomato-butter gravy', price: 349, category: 'Main Course', available: true },
  { name: 'Dal Makhani', description: 'Slow-cooked black lentils in cream and spices', price: 249, category: 'Main Course', available: true },
  { name: 'Paneer Butter Masala', description: 'Soft paneer cubes in aromatic butter gravy', price: 299, category: 'Main Course', available: true },
  { name: 'Chicken Biryani', description: 'Fragrant basmati rice with spiced chicken', price: 379, category: 'Main Course', available: true },
  { name: 'Gulab Jamun', description: 'Soft milk dumplings soaked in rose syrup', price: 99, category: 'Desserts', available: true },
  { name: 'Chocolate Lava Cake', description: 'Warm molten chocolate cake with vanilla ice cream', price: 179, category: 'Desserts', available: true },
  { name: 'Mango Lassi', description: 'Chilled blended yogurt drink with fresh mango', price: 89, category: 'Beverages', available: true },
  { name: 'Masala Chai', description: 'Spiced Indian tea with ginger and cardamom', price: 49, category: 'Beverages', available: true },
  { name: 'Fresh Lime Soda', description: 'Zesty lime with sparkling water and chaat masala', price: 69, category: 'Beverages', available: true },
];

async function seed() {
  await User.deleteMany({});
  await Menu.deleteMany({});

  const adminPass = await bcrypt.hash('admin123', 10);
  await User.create({ name: 'Admin', email: 'admin@food.com', password: adminPass, role: 'admin' });

  const customerPass = await bcrypt.hash('customer123', 10);
  await User.create({ name: 'Test Customer', email: 'customer@food.com', password: customerPass, role: 'customer' });

  await Menu.insertMany(menuItems);

  console.log('✅ Database seeded!');
  console.log('Admin:    admin@food.com / admin123');
  console.log('Customer: customer@food.com / customer123');
  mongoose.disconnect();
}

seed().catch(console.error);
