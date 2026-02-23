const express = require('express');
const router = express.Router();

const { evaluatePassword } = require('../utils/passwordEvaluator');

// POST /check-password
router.post('/', (req, res) => {
  const { password } = req.body;

  if (typeof password !== 'string') {
    return res.status(400).json({ error: 'Password must be a string.' });
  }

  // do NOT log or store the password
  const result = evaluatePassword(password);
  res.json(result);
});

module.exports = router;
