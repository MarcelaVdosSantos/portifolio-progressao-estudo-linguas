function authorizeStudent(req, res, next) {
  if (req.user.id !== req.params.studentId) {
    return res.status(403).json({ message: 'Acesso negado ao recurso do aluno' });
  }

  next();
}

module.exports = authorizeStudent;
