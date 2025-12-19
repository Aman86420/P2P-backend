// Comprehensive API test script
const BASE_URL = 'http://localhost:5000/api';
let authToken = '';

const testHealth = async () => {
    console.log('\n🏥 Testing Health Endpoint...');
    try {
        const response = await fetch(`${BASE_URL}/health`);
        const data = await response.json();
        console.log('✅ Health check passed:', data.message);
        return true;
    } catch (error) {
        console.error('❌ Health check failed:', error.message);
        return false;
    }
};

const testLogin = async () => {
    console.log('\n🔐 Testing Login...');
    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'alice@example.com',
                password: 'alice123'
            })
        });
        const data = await response.json();

        if (data.success && data.data && data.data.token) {
            authToken = data.data.token;
            console.log('✅ Login successful');
            console.log('   User:', data.data.user.email);
            console.log('   Balance: $' + data.data.user.balance);
            console.log('   Token:', authToken.substring(0, 30) + '...');
            return true;
        } else {
            console.log('❌ Login failed:', data.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Login error:', error.message);
        return false;
    }
};

const testProfile = async () => {
    console.log('\n👤 Testing User Profile...');
    try {
        const response = await fetch(`${BASE_URL}/user/profile`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        const data = await response.json();

        if (data.success) {
            console.log('✅ Profile fetched successfully');
            console.log('   Email:', data.data.email);
            console.log('   Balance: $' + data.data.balance);
            return true;
        } else {
            console.log('❌ Profile fetch failed:', data.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Profile error:', error.message);
        return false;
    }
};

const testTransactions = async () => {
    console.log('\n📜 Testing Transaction History...');
    try {
        const response = await fetch(`${BASE_URL}/transactions`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        const data = await response.json();

        if (data.success) {
            console.log('✅ Transactions fetched successfully');
            console.log('   Total transactions:', data.data.length);
            if (data.data.length > 0) {
                console.log('   Latest transaction:');
                const latest = data.data[0];
                console.log('     Type:', latest.type);
                console.log('     Amount: $' + latest.amount);
                console.log('     Status:', latest.status);
            }
            return true;
        } else {
            console.log('❌ Transaction fetch failed:', data.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Transaction error:', error.message);
        return false;
    }
};

const testTransfer = async () => {
    console.log('\n💸 Testing Money Transfer...');
    try {
        const response = await fetch(`${BASE_URL}/transfer`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
                receiverEmail: 'bob@example.com',
                amount: 50
            })
        });
        const data = await response.json();

        if (data.success) {
            console.log('✅ Transfer successful');
            console.log('   To:', data.data.receiverEmail);
            console.log('   Amount: $' + data.data.amount);
            console.log('   New Balance: $' + data.data.newBalance);
            return true;
        } else {
            console.log('❌ Transfer failed:', data.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Transfer error:', error.message);
        return false;
    }
};

const testInvalidLogin = async () => {
    console.log('\n🔒 Testing Invalid Credentials...');
    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'alice@example.com',
                password: 'wrongpassword'
            })
        });
        const data = await response.json();

        if (!data.success && response.status === 401) {
            console.log('✅ Invalid credentials properly rejected');
            return true;
        } else {
            console.log('❌ Security issue: invalid credentials accepted');
            return false;
        }
    } catch (error) {
        console.error('❌ Invalid login test error:', error.message);
        return false;
    }
};

const testUnauthorizedAccess = async () => {
    console.log('\n🚫 Testing Unauthorized Access...');
    try {
        const response = await fetch(`${BASE_URL}/user/profile`, {
            headers: {
                'Authorization': 'Bearer invalid-token'
            }
        });
        const data = await response.json();

        if (!data.success && response.status === 401) {
            console.log('✅ Unauthorized access properly blocked');
            return true;
        } else {
            console.log('❌ Security issue: unauthorized access allowed');
            return false;
        }
    } catch (error) {
        console.error('❌ Unauthorized access test error:', error.message);
        return false;
    }
};

const runAllTests = async () => {
    console.log('═'.repeat(60));
    console.log('🧪 P2P WALLET BACKEND - COMPREHENSIVE API TESTS');
    console.log('═'.repeat(60));

    const results = {
        health: await testHealth(),
        invalidLogin: await testInvalidLogin(),
        login: await testLogin(),
        unauthorized: await testUnauthorizedAccess(),
        profile: await testProfile(),
        transactions: await testTransactions(),
        transfer: await testTransfer(),
    };

    console.log('\n═'.repeat(60));
    console.log('📊 TEST SUMMARY');
    console.log('═'.repeat(60));

    const totalTests = Object.keys(results).length;
    const passedTests = Object.values(results).filter(r => r === true).length;

    Object.entries(results).forEach(([test, passed]) => {
        const icon = passed ? '✅' : '❌';
        const name = test.charAt(0).toUpperCase() + test.slice(1).replace(/([A-Z])/g, ' $1');
        console.log(`${icon} ${name}`);
    });

    console.log('\n' + '─'.repeat(60));
    console.log(`Total: ${passedTests}/${totalTests} tests passed`);

    if (passedTests === totalTests) {
        console.log('\n🎉 ALL TESTS PASSED! Backend is fully operational!');
    } else {
        console.log('\n⚠️  Some tests failed. Please review the errors above.');
    }
    console.log('═'.repeat(60));
};

runAllTests();
