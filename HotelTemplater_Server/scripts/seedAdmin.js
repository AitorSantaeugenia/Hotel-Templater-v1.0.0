/**
 * Seeds admin and a regular user for testing.
 * Run: node scripts/seedAdmin.js
 * - admin@admin.com / Admin1 (role: admin)
 * - user@user.com / User1 (role: user, for booking rooms)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User.model');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_db';
const ADMIN_EMAIL = 'admin@admin.com';
const ADMIN_DEFAULT_PASSWORD = 'Admin1';
const USER_EMAIL = 'user@user.com';
const USER_DEFAULT_PASSWORD = 'User1';

async function ensureUser(email, password, name, role) {
    const existing = await User.findOne({ email });
    if (existing) {
        existing.role = role;
        await existing.save();
        console.log(`Updated ${email} to role: ${role}`);
    } else {
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);
        await User.create({ email, password: hashedPassword, name, role });
        console.log(`Created ${role} user: ${email} with password: ${password}`);
    }
}

async function seedUsers() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        await ensureUser(ADMIN_EMAIL, ADMIN_DEFAULT_PASSWORD, 'Admin', 'admin');
        await ensureUser(USER_EMAIL, USER_DEFAULT_PASSWORD, 'Regular User', 'user');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('Seed failed:', error);
        process.exit(1);
    }
}

seedUsers();
