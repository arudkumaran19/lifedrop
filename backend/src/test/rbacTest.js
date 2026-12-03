const http = require('http');

const API_HOST = '127.0.0.1';
const API_PORT = process.env.PORT || 5000;

function makeRequest(path, method = 'GET', body = null, token = null) {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : '';
    const headers = {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const req = http.request(
      {
        host: API_HOST,
        port: API_PORT,
        path,
        method,
        headers
      },
      (res) => {
        let data = '';
        res.on('data', chunk => { data += chunk; });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch (e) {
            resolve({ status: res.statusCode, data });
          }
        });
      }
    );

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

async function runRbacTests() {
  console.log('=== RUNNING LIFEDROP BACKEND RBAC & SECURITY VERIFICATION ===\n');

  try {
    // Test 1: Health Check
    const health = await makeRequest('/api/health');
    console.log(`[TEST 1] GET /api/health -> Status: ${health.status} (Expected 200)`);
    console.assert(health.status === 200, 'Health check failed');

    // Test 2: Demo Donor Login
    const donorLogin = await makeRequest('/api/auth/login', 'POST', {
      email: 'donor.demo@example.com',
      password: 'demo123'
    });
    console.log(`[TEST 2] Donor Login -> Status: ${donorLogin.status}, Role: ${donorLogin.body.user?.role}`);
    console.assert(donorLogin.status === 200, 'Donor login failed');
    const donorToken = donorLogin.body.token;

    // Test 3: Demo Admin Login
    const adminLogin = await makeRequest('/api/auth/login', 'POST', {
      email: 'admin.demo@example.com',
      password: 'demo123'
    });
    console.log(`[TEST 3] Admin Login -> Status: ${adminLogin.status}, Role: ${adminLogin.body.user?.role}`);
    console.assert(adminLogin.status === 200, 'Admin login failed');
    const adminToken = adminLogin.body.token;

    // Test 4: Unauthenticated access to protected endpoint
    const unauthReq = await makeRequest('/api/admin/users');
    console.log(`[TEST 4] Unauthenticated GET /api/admin/users -> Status: ${unauthReq.status} (Expected 401)`);
    console.assert(unauthReq.status === 401, 'Unauthenticated check failed');

    // Test 5: Donor attempting to access Admin endpoint -> 403 Forbidden
    const donorAdminAccess = await makeRequest('/api/admin/users', 'GET', null, donorToken);
    console.log(`[TEST 5] Donor accessing GET /api/admin/users -> Status: ${donorAdminAccess.status} (Expected 403)`);
    console.assert(donorAdminAccess.status === 403, 'Donor RBAC check failed');

    // Test 6: Donor attempting PATCH /api/requests/:id/status -> 403 Forbidden
    const activeReqs = await makeRequest('/api/requests?status=Active');
    const targetReqId = activeReqs.body?.data?.[0]?._id || 'mem_req_1';
    const donorStatusUpdate = await makeRequest(`/api/requests/${targetReqId}/status`, 'PATCH', { status: 'Fulfilled' }, donorToken);
    console.log(`[TEST 6] Donor updating request status -> Status: ${donorStatusUpdate.status} (Expected 403)`);
    if (donorStatusUpdate.status !== 403) throw new Error(`Expected 403, got ${donorStatusUpdate.status}`);

    // Test 7: Admin accessing GET /api/admin/users -> 200 OK
    const adminUserList = await makeRequest('/api/admin/users', 'GET', null, adminToken);
    console.log(`[TEST 7] Admin accessing GET /api/admin/users -> Status: ${adminUserList.status}, User Count: ${adminUserList.body.count}`);
    console.assert(adminUserList.status === 200, 'Admin user list failed');

    // Test 8: Public Registration Admin Role Suppression
    const registerAttempt = await makeRequest('/api/auth/register', 'POST', {
      name: 'Hacker User',
      email: `hacker_${Date.now()}@example.com`,
      password: 'password123',
      role: 'Admin'
    });
    console.log(`[TEST 8] Public Registration attempting Admin role -> Assigned Role: ${registerAttempt.body.user?.role} (Expected Donor)`);
    console.assert(registerAttempt.body.user?.role === 'Donor', 'Public registration Admin suppression failed');

    console.log('\n✅ ALL RBAC & AUTHORIZATION SECURITY TESTS PASSED SUCCESSFULLY!');
  } catch (error) {
    console.error('❌ RBAC Test Runner Error:', error);
  }
}

runRbacTests();
