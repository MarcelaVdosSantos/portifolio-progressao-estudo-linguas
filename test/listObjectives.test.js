const { expect } = require('chai');
const { createUserAndToken, createObjective, registerUser, loginUser, request, app } = require('./helpers');

async function createUnauthorizedStudent() {
  const payload = {
    name: 'Aluno Não Autorizado',
    email: `unauth-${Date.now()}@test.com`,
    password: 'SenhaSegura456'
  };

  await registerUser(payload);
  const login = await loginUser({ email: payload.email, password: payload.password });

  return login.body;
}

describe('GET /students/:studentId/objectives', () => {
  it('should list objectives and return 200', async () => {
    const student = await createUserAndToken();

    await createObjective(student.id, student.token, {
      title: 'Praticar pronúncia',
      dayOfWeek: 'quarta',
      pillar: 'pronuncia',
      status: 'Não iniciado'
    });

    const response = await request(app)
      .get(`/students/${student.id}/objectives`)
      .set('Authorization', `Bearer ${student.token}`);

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property('objectives').that.is.an('array');
    expect(response.body.objectives).to.have.lengthOf.at.least(1);
  });

  it('should return 403 when using a token for another student', async () => {
    const student = await createUserAndToken();
    const other = await createUnauthorizedStudent();

    const response = await request(app)
      .get(`/students/${student.id}/objectives`)
      .set('Authorization', `Bearer ${other.token}`);

    expect(response.status).to.equal(403);
    expect(response.body).to.have.property('message', 'Acesso negado ao recurso do aluno');
  });
});
