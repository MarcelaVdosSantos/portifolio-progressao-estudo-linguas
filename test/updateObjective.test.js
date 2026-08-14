const { expect } = require('chai');
const { createUserAndToken, createObjective, request, app } = require('./helpers');

describe('PUT /students/:studentId/objectives/:objectiveId', () => {
  it('should update an objective and return 200', async () => {
    const student = await createUserAndToken();
    const created = await createObjective(student.id, student.token, {
      title: 'Revisar gramática',
      dayOfWeek: 'quinta',
      pillar: 'escrita',
      status: 'Não iniciado'
    });

    const response = await request(app)
      .put(`/students/${student.id}/objectives/${created.body.id}`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ status: 'Concluído' });

    expect(response.status).to.equal(200);
    expect(response.body).to.have.property('status', 'Concluído');
  });

  it('should return 400 when objective is already started', async () => {
    const student = await createUserAndToken();
    const created = await createObjective(student.id, student.token, {
      title: 'Praticar escrita',
      dayOfWeek: 'sexta',
      pillar: 'escrita',
      status: 'Não iniciado'
    });

    await request(app)
      .put(`/students/${student.id}/objectives/${created.body.id}`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ status: 'Concluído' });

    const response = await request(app)
      .put(`/students/${student.id}/objectives/${created.body.id}`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ title: 'Ajuste de escrita' });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Objetivo só pode ser editado quando não iniciado');
  });

  it('should return 400 when update payload contains invalid status', async () => {
    const student = await createUserAndToken();
    const created = await createObjective(student.id, student.token, {
      title: 'Revisar gramática',
      dayOfWeek: 'quinta',
      pillar: 'escrita',
      status: 'Não iniciado'
    });

    const response = await request(app)
      .put(`/students/${student.id}/objectives/${created.body.id}`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ status: 'Em progresso' });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Status inválido');
  });

  it('should return 400 when update payload contains invalid pillar', async () => {
    const student = await createUserAndToken();
    const created = await createObjective(student.id, student.token, {
      title: 'Revisar gramática',
      dayOfWeek: 'quinta',
      pillar: 'escrita',
      status: 'Não iniciado'
    });

    const response = await request(app)
      .put(`/students/${student.id}/objectives/${created.body.id}`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ pillar: 'audio' });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Pilar inválido');
  });

  it('should return 400 when update payload contains invalid dayOfWeek', async () => {
    const student = await createUserAndToken();
    const created = await createObjective(student.id, student.token, {
      title: 'Estudar pronúncia',
      dayOfWeek: 'sexta',
      pillar: 'pronuncia',
      status: 'Não iniciado'
    });

    const response = await request(app)
      .put(`/students/${student.id}/objectives/${created.body.id}`)
      .set('Authorization', `Bearer ${student.token}`)
      .send({ dayOfWeek: 'feriado' });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Dia da semana inválido');
  });
});
