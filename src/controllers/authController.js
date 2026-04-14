const User = require('../models/user');
const bcrypt = require('bcrypt');
const { validationResult } = require('express-validator');

const authController = {
  register: async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const existingUser = User.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: 'User with that email already exists.' });
      }

      await User.create(email, password);
      res.status(201).json({ message: 'User registered successfully.' });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Server error during registration.' });
    }
  },
};

module.exports = authController;
