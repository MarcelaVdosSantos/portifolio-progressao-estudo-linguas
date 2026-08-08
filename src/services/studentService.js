const {
  findStudentById,
  addObjective,
  findObjectivesByStudentId,
  findObjectiveById,
  updateObjective
} = require('../models/database');

const VALID_PILLARS = ['leitura', 'pronuncia', 'vocabulario', 'escrita'];
const VALID_STATUS = ['Não iniciado', 'Concluído', 'Cancelado'];
const VALID_DAYS = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];

function validateObjectivePayload(payload) {
  if (!payload.title || typeof payload.title !== 'string') {
    return 'Título do objetivo é obrigatório';
  }

  if (!payload.dayOfWeek || typeof payload.dayOfWeek !== 'string' || !VALID_DAYS.includes(payload.dayOfWeek.toLowerCase())) {
    return 'Dia da semana inválido';
  }

  if (!payload.pillar || typeof payload.pillar !== 'string' || !VALID_PILLARS.includes(payload.pillar.toLowerCase())) {
    return 'Pilar inválido';
  }

  if (!payload.status || typeof payload.status !== 'string' || !VALID_STATUS.includes(payload.status)) {
    return 'Status inválido';
  }

  return null;
}

function createObjective(studentId, payload) {
  const student = findStudentById(studentId);
  if (!student) {
    return { error: 'Aluno não encontrado' };
  }

  const validationError = validateObjectivePayload(payload);
  if (validationError) {
    return { error: validationError };
  }

  const existingObjectives = findObjectivesByStudentId(studentId);
  if (existingObjectives.length >= 7) {
    return { error: 'Máximo de 7 objetivos por semana atingido' };
  }

  const countByDay = existingObjectives.filter(
    (objective) => objective.dayOfWeek.toLowerCase() === payload.dayOfWeek.toLowerCase()
  ).length;

  if (countByDay >= 1) {
    return { error: 'Já existe objetivo para este dia da semana' };
  }

  const objective = addObjective(studentId, {
    ...payload,
    dayOfWeek: payload.dayOfWeek.toLowerCase(),
    pillar: payload.pillar.toLowerCase(),
    date: payload.date || new Date().toISOString()
  });

  return objective;
}

function getWeeklyProgress(studentId) {
  const objectives = findObjectivesByStudentId(studentId);
  const relevantObjectives = objectives.filter((objective) => objective.status !== 'Cancelado');
  const total = relevantObjectives.length;

  if (total === 0) {
    return { progress: 0, totalObjectives: objectives.length, completedObjectives: 0 };
  }

  const completed = relevantObjectives.filter((objective) => objective.status === 'Concluído').length;
  const progress = Math.round((completed / total) * 100);

  return {
    progress,
    totalObjectives: objectives.length,
    completedObjectives: completed,
    canceledObjectives: objectives.filter((objective) => objective.status === 'Cancelado').length
  };
}

function getMonthlyProgress(studentId, month, year) {
  const objectives = findObjectivesByStudentId(studentId).filter((objective) => {
    const date = new Date(objective.date);
    return date.getMonth() + 1 === Number(month) && date.getFullYear() === Number(year);
  });

  const relevantObjectives = objectives.filter((objective) => objective.status !== 'Cancelado');
  const total = relevantObjectives.length;

  if (total === 0) {
    return { progress: 0, totalObjectives: objectives.length, completedObjectives: 0 };
  }

  const completed = relevantObjectives.filter((objective) => objective.status === 'Concluído').length;
  const progress = Math.round((completed / total) * 100);

  return {
    progress,
    totalObjectives: objectives.length,
    completedObjectives: completed,
    canceledObjectives: objectives.filter((objective) => objective.status === 'Cancelado').length,
    month: Number(month),
    year: Number(year)
  };
}

function editObjective(studentId, objectiveId, updates) {
  const objective = findObjectiveById(studentId, objectiveId);
  if (!objective) {
    return { error: 'Objetivo não encontrado' };
  }

  if (objective.status !== 'Não iniciado') {
    return { error: 'Objetivo só pode ser editado quando não iniciado' };
  }

  const payload = {
    title: updates.title || objective.title,
    dayOfWeek: updates.dayOfWeek || objective.dayOfWeek,
    pillar: updates.pillar || objective.pillar,
    status: updates.status || objective.status
  };

  const validationError = validateObjectivePayload(payload);
  if (validationError) {
    return { error: validationError };
  }

  const edited = updateObjective(studentId, objectiveId, {
    ...updates,
    dayOfWeek: payload.dayOfWeek.toLowerCase(),
    pillar: payload.pillar.toLowerCase()
  });

  return edited;
}

module.exports = {
  createObjective,
  getWeeklyProgress,
  getMonthlyProgress,
  editObjective,
  VALID_PILLARS,
  VALID_STATUS,
  VALID_DAYS
};
