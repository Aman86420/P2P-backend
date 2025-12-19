import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

dotenv.config();

const seedUsers = [
    {
        email: 'user@example.com',
        password: 'password123',
        balance: 1200,
    },
    {
        email: 'alice@example.com',
        password: 'alice123',
        balance: 850,
    },
    {
        email: 'bob@example.com',
        password: 'bob123',
        balance: 2500,
    },
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Transaction.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Insert seed users (using create to trigger password hashing)
        const users = await User.create(seedUsers);
        console.log(`✅ Seeded ${users.length} users`);

        // Create some sample transactions
        const [user1, user2, user3] = users;

        const sampleTransactions = [
            // Transaction 1: user -> alice (200)
            {
                userId: user1._id,
                senderEmail: user1.email,
                receiverEmail: user2.email,
                amount: 200,
                type: 'sent',
                status: 'Completed',
                createdAt: new Date('2025-12-15T10:30:00Z'),
            },
            {
                userId: user2._id,
                senderEmail: user1.email,
                receiverEmail: user2.email,
                amount: 200,
                type: 'received',
                status: 'Completed',
                createdAt: new Date('2025-12-15T10:30:00Z'),
            },
            // Transaction 2: bob -> user (450)
            {
                userId: user3._id,
                senderEmail: user3.email,
                receiverEmail: user1.email,
                amount: 450,
                type: 'sent',
                status: 'Completed',
                createdAt: new Date('2025-12-14T14:20:00Z'),
            },
            {
                userId: user1._id,
                senderEmail: user3.email,
                receiverEmail: user1.email,
                amount: 450,
                type: 'received',
                status: 'Completed',
                createdAt: new Date('2025-12-14T14:20:00Z'),
            },
            // Transaction 3: user -> bob (100)
            {
                userId: user1._id,
                senderEmail: user1.email,
                receiverEmail: user3.email,
                amount: 100,
                type: 'sent',
                status: 'Completed',
                createdAt: new Date('2025-12-13T09:15:00Z'),
            },
            {
                userId: user3._id,
                senderEmail: user1.email,
                receiverEmail: user3.email,
                amount: 100,
                type: 'received',
                status: 'Completed',
                createdAt: new Date('2025-12-13T09:15:00Z'),
            },
        ];

        await Transaction.insertMany(sampleTransactions);
        console.log(`✅ Seeded ${sampleTransactions.length} transactions`);

        console.log('\n📋 Seed Data Summary:');
        console.log('━'.repeat(50));
        users.forEach((user) => {
            console.log(`📧 ${user.email}`);
            console.log(`   Password: ${seedUsers.find(u => u.email === user.email).password}`);
            console.log(`   Balance: $${user.balance}`);
            console.log('');
        });
        console.log('━'.repeat(50));
        console.log('✨ Database seeding completed successfully!\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};

seedDatabase();
