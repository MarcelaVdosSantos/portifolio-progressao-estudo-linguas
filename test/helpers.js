const request = require('supertest');
const app = require('../src/app');

function uniqueEmail() {
  return `user-${Date.now()}-${Math.floor(Math.random() * 1000)}@test.com`;
}

async function registerUser(user) {
  return request(app).post('/auth/register').send(user);
}

async function loginUser(credentials) {
  return request(app).post('/auth/login').send(credentials);
}

async function createUserAndToken() {
  const user = {
    name: 'Aluno Teste',
    email: uniqueEmail(),
    password: 'Senha1234'
  };

  await registerUser(user);
  const login = await loginUser({ email: user.email, password: user.password });

  return {
    id: login.body.student.id,
    token: login.body.token,
    email: user.email,
    password: user.password
  };
}

async function createObjective(studentId, token, payload) {
  return request(app)
    .post(`/students/${studentId}/objectives`)
    .set('Authorization', `Bearer ${token}`)
    .send(payload);
}

module.exports = {
  request,
  app,
  registerUser,
  loginUser,
  createUserAndToken,
  createObjective
};
