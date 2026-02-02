import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
    {
        name: 'Aura Floating Armchair',
        description: 'A revolutionary armchair that offers a weightless seating experience. Minimalist design with premium velvet texture.',
        price: 1299,
        category: 'Living Room',
        material: 'Velvet, Glass, Carbon Fiber',
        dimensions: { width: 85, height: 95, depth: 80 },
        images: ['/hero-furniture.png'],
        stock: 12,
        isFeatured: true
    },
    {
        name: 'Nebula Coffee Table',
        description: 'A sleek, circular coffee table that appears to hover mid-air. Tempered glass top with a matte slate base.',
        price: 549,
        category: 'Living Room',
        material: 'Glass, Slate',
        dimensions: { width: 90, height: 40, depth: 90 },
        images: ['https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800'],
        stock: 25,
        isFeatured: true
    },
    {
        name: 'Zenith Workspace Chair',
        description: 'Ergonomic excellence meet gravity-defying aesthetics. Perfect for the modern office.',
        price: 899,
        category: 'Workspace',
        material: 'Mesh, Polymer, Aluminum',
        dimensions: { width: 65, height: 110, depth: 65 },
        images: ['https://images.unsplash.com/photo-1505843490701-5be5d0b19d58?auto=format&fit=crop&q=80&w=800'],
        stock: 15,
        isFeatured: false
    },
    {
        name: 'Elysium Bed Frame',
        description: 'Transform your bedroom into a sanctuary of weightless sleep.',
        price: 2499,
        category: 'Essentials',
        material: 'Solid Oak, Fabric',
        dimensions: { width: 180, height: 120, depth: 210 },
        images: ['https://images.unsplash.com/photo-1505693419148-93baaff99c92?auto=format&fit=crop&q=80&w=800'],
        stock: 8,
        isFeatured: true
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Database Seeded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
