const { expect } = require('chai');
const { createUserAndToken, createObjective, request, app } = require('./helpers');

describe('GET /students/:studentId/progress/weekly', () => {
  it('should return weekly progress 0 when no objectives exist', async () => {
    const student = await createUserAndToken();

    const response = await request(app)
      .get(`/students/${student.id}/progress/weekly`)
      .set('Authorization', `Bearer ${student.token}`);

    expect(response.status).to.equal(200);
    expect(response.body).to.deep.include({ progress: 0, totalObjectives: 0, completedObjectives: 0 });
  });

  it('should return weekly progress with completed objective', async () => {
    const student = await createUserAndToken();

    await createObjective(student.id, student.token, {
      title: 'Falar por 10 minutos',
      dayOfWeek: 'sexta',
      pillar: 'pronuncia',
      status: 'Concluído'
    });

    const response = await request(app)
      .get(`/students/${student.id}/progress/weekly`)
      .set('Authorization', `Bearer ${student.token}`);

    expect(response.status).to.equal(200);
    expect(response.body.progress).to.equal(100);
    expect(response.body.totalObjectives).to.equal(1);
  });
});
