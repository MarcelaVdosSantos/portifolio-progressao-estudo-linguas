const { expect } = require('chai');
const { registerUser } = require('./helpers');

describe('POST /auth/register', () => {
  it('should register a new student and return 201', async () => {
    const response = await registerUser({
      name: 'Aluno Registro',
      email: `register-${Date.now()}@test.com`,
      password: 'SenhaSegura123'
    });

    expect(response.status).to.equal(201);
    expect(response.body).to.have.property('id');
    expect(response.body).to.include({ name: 'Aluno Registro' });
  });

  it('should return 400 when the email is already registered', async () => {
    const payload = {
      name: 'Aluno Repetido',
      email: `duplicate-${Date.now()}@test.com`,
      password: 'SenhaSegura123'
    };

    await registerUser(payload);
    const response = await registerUser(payload);

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'E-mail já cadastrado');
  });
});
