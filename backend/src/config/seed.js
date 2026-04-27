const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const seedSuperAdmin = async () => {
    try {
        const adminEmail = process.env.SUPERADMIN_EMAIL || 'admin@legalplatform.et';
        const adminPassword = process.env.SUPERADMIN_PASSWORD || 'Admin@123';

        const existingAdmin = await User.findOne({ userType: 'ADMIN' });

        if (existingAdmin) {
            console.log('Admin user already exists.');
            return;
        }

        const superAdmin = new User({
            fullName: 'Platform Administrator',
            email: adminEmail,
            password: adminPassword,
            phone: '+251900000000',
            userType: 'ADMIN',
            accountStatus: 'ACTIVE',
            isVerified: true,
            registrationStatus: 'ACTIVE'
        });

        await superAdmin.save();

        console.log('--- SUPER ADMIN CREATED ---');
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${adminPassword}`);
        console.log('---------------------------');
    } catch (error) {
        console.error('Error seeding super admin:', error);
    }
};

module.exports = seedSuperAdmin;
