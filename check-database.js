// Script to check MongoDB database contents
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Transaction from './src/models/Transaction.js';

dotenv.config();

const checkDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');

        // Get all users
        const users = await User.find({});

        console.log('═'.repeat(60));
        console.log('👥 USERS IN DATABASE');
        console.log('═'.repeat(60));
        console.log(`Total Users: ${users.length}\n`);

        users.forEach((user, index) => {
            console.log(`User ${index + 1}:`);
            console.log(`  📧 Email: ${user.email}`);
            console.log(`  💰 Balance: $${user.balance}`);
            console.log(`  🔒 Password Hash: ${user.password.substring(0, 30)}...`);
            console.log(`  📅 Created: ${user.createdAt}`);
            console.log(`  🆔 ID: ${user._id}`);
            console.log('');
        });

        // Get all transactions
        const transactions = await Transaction.find({});

        console.log('═'.repeat(60));
        console.log('📜 TRANSACTIONS IN DATABASE');
        console.log('═'.repeat(60));
        console.log(`Total Transactions: ${transactions.length}\n`);

        if (transactions.length > 0) {
            transactions.forEach((txn, index) => {
                console.log(`Transaction ${index + 1}:`);
                console.log(`  Type: ${txn.type}`);
                console.log(`  Amount: $${txn.amount}`);
                console.log(`  From: ${txn.senderEmail}`);
                console.log(`  To: ${txn.receiverEmail}`);
                console.log(`  Status: ${txn.status}`);
                console.log(`  Date: ${txn.createdAt}`);
                console.log('');
            });
        }

        console.log('═'.repeat(60));
        console.log('✨ Database Check Complete!');
        console.log('═'.repeat(60));

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

checkDatabase();
