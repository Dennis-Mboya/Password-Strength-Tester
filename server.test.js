const request = require('supertest');
const express = require('express');
const path = require('path');
const passwordRouter = require('../routes/password');

// build a small app similar to server.js but without listening
function createApp() {
  const app = express();
  app.use(express.json());
  app.use('/check-password', passwordRouter);
  return app;
}

describe('POST /check-password', () => {
  let app;
  beforeAll(() => {
    app = createApp();
  });

  it('responds with score and label', async () => {
    const res = await request(app)
      .post('/check-password')
      .send({ password: 'Test123!' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('score');
    expect(res.body).toHaveProperty('label');
  });

  it('rejects non-string passwords', async () => {
    const res = await request(app)
      .post('/check-password')
      .send({ password: 12345 });
    expect(res.statusCode).toBe(400);
  });
});
