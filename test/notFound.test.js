const { expect } = require('chai');
const { request, app } = require('./helpers');

describe('Fallback route', () => {
  it('should return 404 when endpoint does not exist', async () => {
    const response = await request(app).get('/nonexistent-endpoint');

    expect(response.status).to.equal(404);
    expect(response.body).to.have.property('message', 'Endpoint não encontrado');
  });
});
