const { registerStudent, loginStudent } = require('../services/authService');

function register(req, res) {
  const { name, email, password } = req.body;
  const result = registerStudent({ name, email, password });

  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  return res.status(201).json({ id: result.id, name: result.name, email: result.email });
}

function login(req, res) {
  const { email, password } = req.body;
  const result = loginStudent({ email, password });

  if (result.error) {
    return res.status(401).json({ message: result.error });
  }

  return res.status(200).json(result);
}

module.exports = {
  register,
  login
};
