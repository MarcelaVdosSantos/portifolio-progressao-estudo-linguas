const express = require('express');
const {
  addObjective,
  listObjectives,
  updateObjective,
  weeklyProgress,
  monthlyProgress
} = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeStudent = require('../middleware/authorizeMiddleware');

const router = express.Router();

router.use('/:studentId', authMiddleware, authorizeStudent);

router.post('/:studentId/objectives', addObjective);
router.get('/:studentId/objectives', listObjectives);
router.put('/:studentId/objectives/:objectiveId', updateObjective);
router.get('/:studentId/progress/weekly', weeklyProgress);
router.get('/:studentId/progress/monthly', monthlyProgress);

module.exports = router;
