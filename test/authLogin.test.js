const { expect } = require('chai');
const { registerUser, loginUser } = require('./helpers');

describe('POST /auth/login', () => {
  it('should authenticate a valid student and return 200', async () => {
    const payload = {
      name: 'Aluno Login',
      email: `login-${Date.now()}@test.com`,
      password: 'SenhaLogin123'
    };

    await registerUser(payload);
    const response = await loginUser({ email: payload.email, password: payload.password });

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property('token');
    expect(response.body.student).to.include({ email: payload.email });
  });

  it('should return 401 when credentials are invalid', async () => {
    const response = await loginUser({ email: 'naoexiste@test.com', password: 'senhaerrada' });

    expect(response.status).to.equal(401);
    expect(response.body).to.have.property('message', 'Credenciais inválidas');
  });
});
