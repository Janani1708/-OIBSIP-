const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Inventory = require('./models/Inventory');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch((err) => console.log(err));

const seedData = [
    { name: 'Thin Crust', category: 'base', quantity: 50, price: 100 },
    { name: 'Thick Crust', category: 'base', quantity: 50, price: 120 },
    { name: 'Cheese Burst', category: 'base', quantity: 50, price: 150 },
    { name: 'Wheat Base', category: 'base', quantity: 50, price: 130 },
    { name: 'Gluten Free', category: 'base', quantity: 50, price: 180 },

    { name: 'Tomato Basil', category: 'sauce', quantity: 50, price: 50 },
    { name: 'Spicy Red', category: 'sauce', quantity: 50, price: 50 },
    { name: 'BBQ', category: 'sauce', quantity: 50, price: 60 },
    { name: 'Pesto', category: 'sauce', quantity: 50, price: 70 },
    { name: 'White Garlic', category: 'sauce', quantity: 50, price: 60 },

    { name: 'Mozzarella', category: 'cheese', quantity: 50, price: 80 },
    { name: 'Cheddar', category: 'cheese', quantity: 50, price: 90 },
    { name: 'Parmesan', category: 'cheese', quantity: 50, price: 100 },
    { name: 'Feta', category: 'cheese', quantity: 50, price: 110 },
    { name: 'Vegan Cheese', category: 'cheese', quantity: 50, price: 120 },

    { name: 'Onion', category: 'veggie', quantity: 100, price: 20 },
    { name: 'Tomato', category: 'veggie', quantity: 100, price: 20 },
    { name: 'Capsicum', category: 'veggie', quantity: 100, price: 30 },
    { name: 'Mushroom', category: 'veggie', quantity: 100, price: 40 },
    { name: 'Olives', category: 'veggie', quantity: 100, price: 50 },
    { name: 'Jalapeno', category: 'veggie', quantity: 100, price: 40 },
    { name: 'Corn', category: 'veggie', quantity: 100, price: 30 },

    { name: 'Chicken', category: 'meat', quantity: 50, price: 80 },
    { name: 'Pepperoni', category: 'meat', quantity: 50, price: 100 },
    { name: 'Sausage', category: 'meat', quantity: 50, price: 90 },
];

const seedDB = async () => {
    await Inventory.deleteMany({});
    await Inventory.insertMany(seedData);

    await User.deleteMany({});
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
        isVerified: true
    });

    console.log('Database Seeded with Inventory and Admin User!');
    process.exit();
};

seedDB();
