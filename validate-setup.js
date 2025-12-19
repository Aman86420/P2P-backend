import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Transaction from './src/models/Transaction.js';

dotenv.config();

console.log('🔍 Backend Validation Script\n');
console.log('='.repeat(50));

// Check 1: Environment Variables
console.log('\n✓ Checking environment variables...');
const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET', 'PORT', 'JWT_EXPIRE'];
const missingVars = requiredEnvVars.filter(v => !process.env[v]);

if (missingVars.length > 0) {
    console.error(`❌ Missing environment variables: ${missingVars.join(', ')}`);
    console.log('Please check your .env file');
    process.exit(1);
}
console.log('✅ All required environment variables present');

// Check 2: MongoDB Connection
console.log('\n✓ Testing MongoDB connection...');
try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connection successful');
    console.log(`   Database: ${mongoose.connection.name}`);
} catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure MongoDB is running');
    console.log('   2. Check MONGODB_URI in .env');
    console.log('   3. For atomic transactions, ensure replica set is enabled:');
    console.log('      mongod --replSet rs0');
    process.exit(1);
}

// Check 3: Models
console.log('\n✓ Checking database models...');
try {
    const userCount = await User.countDocuments();
    const txnCount = await Transaction.countDocuments();
    console.log(`✅ User model working (${userCount} users)`);
    console.log(`✅ Transaction model working (${txnCount} transactions)`);

    if (userCount === 0) {
        console.log('\n⚠️  No users found. Run: npm run seed');
    }
} catch (error) {
    console.error('❌ Model check failed:', error.message);
    process.exit(1);
}

// Check 4: JWT Secret Strength
console.log('\n✓ Checking JWT security...');
if (process.env.JWT_SECRET.length < 32) {
    console.warn('⚠️  JWT_SECRET should be at least 32 characters for production');
} else {
    console.log('✅ JWT_SECRET length is secure');
}

console.log('\n' + '='.repeat(50));
console.log('✅ All validation checks passed!');
console.log('🚀 You can now run: npm start');
console.log('='.repeat(50) + '\n');

await mongoose.disconnect();
process.exit(0);
