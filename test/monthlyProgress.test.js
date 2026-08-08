const { expect } = require('chai');
const { createUserAndToken, createObjective, request, app } = require('./helpers');

describe('GET /students/:studentId/progress/monthly', () => {
  it('should return 400 when month or year is missing', async () => {
    const student = await createUserAndToken();

    const response = await request(app)
      .get(`/students/${student.id}/progress/monthly`)
      .set('Authorization', `Bearer ${student.token}`);

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Mês e ano são obrigatórios');
  });

  it('should return monthly progress and include month/year in response', async () => {
    const student = await createUserAndToken();
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    await createObjective(student.id, student.token, {
      title: 'Estudar vocabulário',
      dayOfWeek: 'quarta',
      pillar: 'vocabulario',
      status: 'Concluído',
      date: now.toISOString()
    });

    const response = await request(app)
      .get(`/students/${student.id}/progress/monthly?month=${month}&year=${year}`)
      .set('Authorization', `Bearer ${student.token}`);

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property('month', month);
    expect(response.body).to.have.property('year', year);
    expect(response.body.progress).to.equal(100);
  });
});
