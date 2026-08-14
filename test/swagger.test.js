const { expect } = require('chai');
const { request, app } = require('./helpers');

describe('Swagger UI', () => {
  it('should return swagger html at /api/docs and status 200', async () => {
    const response = await request(app).get('/api/docs/').redirects(1);

    expect(response.status).to.equal(200);
    expect(response.headers['content-type']).to.match(/text\/html/);
    expect(response.text).to.include('Swagger UI');
  });
});
