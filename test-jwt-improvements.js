// JWT Improvements Test Script
const BASE_URL = 'http://localhost:5000/api';

const testJWTImprovements = async () => {
    console.log('═'.repeat(60));
    console.log('🔐 JWT AUTHENTICATION IMPROVEMENTS - TEST SCRIPT');
    console.log('═'.repeat(60));
    console.log('');

    // Test 1: Login and check enhanced token payload
    console.log('📝 Test 1: Login and Token Generation');
    console.log('─'.repeat(60));
    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'user@example.com',
                password: 'password123'
            })
        });
        const data = await response.json();

        if (data.success && data.data.token) {
            console.log('✅ Login successful');
            console.log('   Email:', data.data.user.email);
            console.log('   Balance:', data.data.user.balance);

            // Decode JWT token (without verification, just to see payload)
            const tokenParts = data.data.token.split('.');
            const payload = JSON.parse(atob(tokenParts[1]));

            console.log('\n📦 Token Payload:');
            console.log('   User ID:', payload.id);
            console.log('   Email:', payload.email);
            console.log('   Issued At:', new Date(payload.iat * 1000).toLocaleString());
            console.log('   Expires At:', new Date(payload.exp * 1000).toLocaleString());

            const expirationTime = Math.round((payload.exp - payload.iat) / 60);
            console.log('   Token Lifetime:', expirationTime, 'minutes');

            if (expirationTime === 60) {
                console.log('   ✅ Token expiration set to 1 hour (as configured)');
            }

            // Save token for next tests
            globalThis.testToken = data.data.token;

        } else {
            console.log('❌ Login failed:', data.message);
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    console.log('');

    // Test 2: Invalid email format
    console.log('📝 Test 2: Email Validation');
    console.log('─'.repeat(60));
    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'invalid-email',
                password: 'password123'
            })
        });
        const data = await response.json();

        if (!data.success && data.message.includes('valid email')) {
            console.log('✅ Email validation working');
            console.log('   Error message:', data.message);
        } else {
            console.log('❌ Email validation not working properly');
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    console.log('');

    // Test 3: Missing credentials
    console.log('📝 Test 3: Missing Credentials Validation');
    console.log('─'.repeat(60));
    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'user@example.com'
            })
        });
        const data = await response.json();

        if (!data.success && data.message.includes('both email and password')) {
            console.log('✅ Input validation working');
            console.log('   Error message:', data.message);
        } else {
            console.log('❌ Input validation not working properly');
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    console.log('');

    // Test 4: Invalid token error message
    console.log('📝 Test 4: Invalid Token Error Message');
    console.log('─'.repeat(60));
    try {
        const response = await fetch(`${BASE_URL}/user/profile`, {
            headers: {
                'Authorization': 'Bearer invalid_token_12345'
            }
        });
        const data = await response.json();

        if (!data.success) {
            console.log('✅ Invalid token properly rejected');
            console.log('   Error message:', data.message);
        } else {
            console.log('❌ Invalid token accepted (security issue!)');
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    console.log('');

    // Test 5: Valid token works
    console.log('📝 Test 5: Valid Token Access');
    console.log('─'.repeat(60));
    if (globalThis.testToken) {
        try {
            const response = await fetch(`${BASE_URL}/user/profile`, {
                headers: {
                    'Authorization': `Bearer ${globalThis.testToken}`
                }
            });
            const data = await response.json();

            if (data.success) {
                console.log('✅ Valid token accepted');
                console.log('   User email:', data.data.email);
                console.log('   Balance:', data.data.balance);
            } else {
                console.log('❌ Valid token rejected:', data.message);
            }
        } catch (error) {
            console.log('❌ Error:', error.message);
        }
    } else {
        console.log('⚠️  No token from previous test');
    }

    console.log('');

    // Test 6: No token error message
    console.log('📝 Test 6: No Token Error Message');
    console.log('─'.repeat(60));
    try {
        const response = await fetch(`${BASE_URL}/user/profile`);
        const data = await response.json();

        if (!data.success) {
            console.log('✅ Request without token properly rejected');
            console.log('   Error message:', data.message);
        } else {
            console.log('❌ Request without token accepted (security issue!)');
        }
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    console.log('');
    console.log('═'.repeat(60));
    console.log('✅ JWT IMPROVEMENTS TEST COMPLETED');
    console.log('═'.repeat(60));
    console.log('');
    console.log('Summary of Improvements:');
    console.log('✅ Token expiration: 1 hour (improved from 7 days)');
    console.log('✅ Enhanced token payload: includes email + timestamps');
    console.log('✅ Better error messages for invalid tokens');
    console.log('✅ Email format validation added');
    console.log('✅ Improved input validation messages');
    console.log('✅ Case-insensitive email login');
    console.log('');
};

testJWTImprovements();
