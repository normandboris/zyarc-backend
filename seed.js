// seed.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import MenuItem from './models/MenuItem.js';

dotenv.config();

const sampleMenu = [
  { name: 'Classic ZyBurger', description: 'Juicy beef patty with lettuce, tomato, and Zy sauce.', price: 8.99, category: 'Burgers', image: '/images/classic-burger.jpg' },
  { name: 'Spicy Chicken Sandwich', description: 'Crispy fried chicken breast with spicy mayo.', price: 9.49, category: 'Burgers', image: '/images/spicy-chicken.jpg' },
  { name: 'Large Fries', description: 'Golden, crispy french fries lightly salted.', price: 3.99, category: 'Sides', image: '/images/fries.jpg' },
  { name: 'Onion Rings', description: 'Thick-cut onion rings with a crispy batter.', price: 4.49, category: 'Sides', image: '/images/onion-rings.jpg' },
  { name: 'Vanilla Shake', description: 'Creamy vanilla milkshake topped with whipped cream.', price: 4.99, category: 'Drinks', image: '/images/vanilla-shake.jpg' },
  { name: 'Fountain Soda', description: 'Choice of cola, diet cola, or lemon-lime.', price: 2.49, category: 'Drinks', image: '/images/soda.jpg' }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to Database...');

    // Clear existing menu items to avoid duplicates
    await MenuItem.deleteMany({});
    console.log('Old menu items cleared.');

    // Insert new sample menu
    await MenuItem.insertMany(sampleMenu);
    console.log('✅ Database successfully seeded with menu items!');

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();


