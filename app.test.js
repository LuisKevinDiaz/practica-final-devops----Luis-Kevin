const request = require('supertest');
const app = require('./app');

describe('GET /', () => {
  it('debe responder con status 200 y el mensaje Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hola Mundo');
  });
});