const { v4: uuidv4 } = require('uuid');

const students = [];
const objectives = [];

function createStudent({ name, email, password }) {
  const student = {
    id: uuidv4(),
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  students.push(student);
  return student;
}

function findStudentByEmail(email) {
  return students.find((student) => student.email.toLowerCase() === email.toLowerCase());
}

function findStudentById(id) {
  return students.find((student) => student.id === id);
}

function addObjective(studentId, objective) {
  const stored = {
    id: uuidv4(),
    studentId,
    dayOfWeek: objective.dayOfWeek,
    pillar: objective.pillar,
    title: objective.title,
    status: objective.status,
    date: objective.date,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  objectives.push(stored);
  return stored;
}

function findObjectivesByStudentId(studentId) {
  return objectives.filter((objective) => objective.studentId === studentId);
}

function findObjectiveById(studentId, objectiveId) {
  return objectives.find(
    (objective) => objective.studentId === studentId && objective.id === objectiveId
  );
}

function updateObjective(studentId, objectiveId, updates) {
  const objective = findObjectiveById(studentId, objectiveId);
  if (!objective) return null;

  if (updates.title !== undefined) {
    objective.title = updates.title;
  }
  if (updates.pillar !== undefined) {
    objective.pillar = updates.pillar;
  }
  if (updates.dayOfWeek !== undefined) {
    objective.dayOfWeek = updates.dayOfWeek;
  }
  if (updates.status !== undefined) {
    objective.status = updates.status;
  }
  objective.updatedAt = new Date().toISOString();

  return objective;
}

module.exports = {
  createStudent,
  findStudentByEmail,
  findStudentById,
  addObjective,
  findObjectivesByStudentId,
  findObjectiveById,
  updateObjective
};
