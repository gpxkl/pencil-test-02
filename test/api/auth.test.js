const request = require('supertest');
const app = require('../../src/app');

describe('Auth API', () => {
  it('should return 200 for the root path', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toEqual('Hello, World!');
  });
});
