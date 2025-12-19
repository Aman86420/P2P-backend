// Simple API test script
const testLogin = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: 'alice@example.com',
                password: 'alice123'
            })
        });

        const data = await response.json();
        console.log('\n✅ Login Test Response:');
        console.log(JSON.stringify(data, null, 2));

        if (data.success && data.data && data.data.token) {
            console.log('\n✅ Token received successfully!');
            return data.data.token;
        } else {
            console.log('\n❌ Login failed');
            return null;
        }
    } catch (error) {
        console.error('❌ Error:', error.message);
        return null;
    }
};

const testHealth = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/health');
        const data = await response.json();
        console.log('\n✅ Health Check Response:');
        console.log(JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
};

const runTests = async () => {
    console.log('🧪 Testing P2P Wallet Backend...\n');

    await testHealth();
    const token = await testLogin();

    if (token) {
        console.log('\n✅ All tests passed! Backend is working correctly.');
    } else {
        console.log('\n⚠️  Some tests failed. Check the output above.');
    }
};

runTests();
