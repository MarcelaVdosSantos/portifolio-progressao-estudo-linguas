const {
  createObjective,
  getWeeklyProgress,
  getMonthlyProgress,
  editObjective
} = require('../services/studentService');

function addObjective(req, res) {
  const studentId = req.params.studentId;
  const result = createObjective(studentId, req.body);

  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  return res.status(201).json(result);
}

function listObjectives(req, res) {
  const studentId = req.params.studentId;
  const objectives = require('../models/database').findObjectivesByStudentId(studentId);
  return res.status(200).json({ objectives });
}

function updateObjective(req, res) {
  const studentId = req.params.studentId;
  const objectiveId = req.params.objectiveId;
  const result = editObjective(studentId, objectiveId, req.body);

  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  return res.status(200).json(result);
}

function weeklyProgress(req, res) {
  const studentId = req.params.studentId;
  const progress = getWeeklyProgress(studentId);
  return res.status(200).json(progress);
}

function monthlyProgress(req, res) {
  const studentId = req.params.studentId;
  const month = req.query.month;
  const year = req.query.year;

  if (!month || !year) {
    return res.status(400).json({ message: 'Mês e ano são obrigatórios' });
  }

  const progress = getMonthlyProgress(studentId, month, year);
  return res.status(200).json(progress);
}

module.exports = {
  addObjective,
  listObjectives,
  updateObjective,
  weeklyProgress,
  monthlyProgress
};
