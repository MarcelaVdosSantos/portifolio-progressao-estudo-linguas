const jwt = require('jsonwebtoken');
const { findStudentByEmail, createStudent } = require('../models/database');

const JWT_SECRET = process.env.JWT_SECRET || 'studylang-secret';
const JWT_EXPIRES_IN = '1h';

function registerStudent({ name, email, password }) {
  const existing = findStudentByEmail(email);
  if (existing) {
    return { error: 'E-mail já cadastrado' };
  }

  const student = createStudent({ name, email, password });
  return student;
}

function loginStudent({ email, password }) {
  const student = findStudentByEmail(email);
  if (!student || student.password !== password) {
    return { error: 'Credenciais inválidas' };
  }

  const token = jwt.sign({ id: student.id, email: student.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });

  return { token, student: { id: student.id, name: student.name, email: student.email } };
}

module.exports = {
  registerStudent,
  loginStudent
};
