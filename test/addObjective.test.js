const { expect } = require('chai');
const { createUserAndToken, createObjective } = require('./helpers');

describe('POST /students/:studentId/objectives', () => {
  it('should create a new objective and return 201', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, student.token, {
      title: 'Ler um capítulo',
      dayOfWeek: 'segunda',
      pillar: 'leitura',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(201);
    expect(response.body).to.include({ title: 'Ler um capítulo' });
    expect(response.body).to.have.property('id');
  });

  it('should return 401 when no token is provided', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, '', {
      title: 'Praticar vocabulário',
      dayOfWeek: 'terça',
      pillar: 'vocabulario',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(401);
    expect(response.body).to.have.property('message');
  });

  it('should return 400 when dayOfWeek is invalid', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, student.token, {
      title: 'Meta inválida',
      dayOfWeek: 'feriado',
      pillar: 'leitura',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Dia da semana inválido');
  });

  it('should enforce a maximum of 7 objectives per student', async () => {
    const student = await createUserAndToken();
    const days = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];

    await Promise.all(days.map((day) =>
      createObjective(student.id, student.token, {
        title: `Objetivo ${day}`,
        dayOfWeek: day,
        pillar: 'vocabulario',
        status: 'Não iniciado'
      })
    ));

    const response = await createObjective(student.id, student.token, {
      title: 'Objetivo extra',
      dayOfWeek: 'domingo',
      pillar: 'leitura',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Máximo de 7 objetivos por semana atingido');
  });

  it('should prevent duplicate objectives for the same day of the week', async () => {
    const student = await createUserAndToken();

    await createObjective(student.id, student.token, {
      title: 'Objetivo primeira vez',
      dayOfWeek: 'quarta',
      pillar: 'leitura',
      status: 'Não iniciado'
    });

    const response = await createObjective(student.id, student.token, {
      title: 'Objetivo duplicado',
      dayOfWeek: 'quarta',
      pillar: 'vocabulario',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Já existe objetivo para este dia da semana');
  });

  it('should return 400 when objective payload is invalid', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, student.token, {
      title: 'Objetivo inválido',
      dayOfWeek: 'domingo',
      pillar: 'leitura'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Status inválido');
  });

  it('should return 400 when title is missing', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, student.token, {
      dayOfWeek: 'terça',
      pillar: 'vocabulario',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Título do objetivo é obrigatório');
  });

  it('should return 400 when pillar is invalid', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, student.token, {
      title: 'Objetivo inválido',
      dayOfWeek: 'quarta',
      pillar: 'audio',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Pilar inválido');
  });

  it('should return 400 when dayOfWeek type is invalid', async () => {
    const student = await createUserAndToken();
    const response = await createObjective(student.id, student.token, {
      title: 'Dia inválido',
      dayOfWeek: 5,
      pillar: 'vocabulario',
      status: 'Não iniciado'
    });

    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('message', 'Dia da semana inválido');
  });
});
