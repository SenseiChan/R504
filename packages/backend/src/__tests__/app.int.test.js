let request;
try {
  // Option A: si server.js exporte l'app Express
  const app = require('../server');
  request = require('supertest')(app);
} catch (err) {
  // Log the error to help debugging under Jest
  console.error('Failed to require server:', err);
  // Option B: cible une API locale déjà lancée
  request = require('supertest')('http://localhost:3001');
}

test('GET /api/products -> 200/401/403', async () => {
  try {
    const res = await request.get('/api/products');
    expect([200, 401, 403]).toContain(res.statusCode);
  } catch (err) {
    console.error('Request failed:', err);
    throw err;
  }
});
