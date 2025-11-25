// routes/auth.js

const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Route: POST /api/register
router.post('/register', async (req, res) => {
  try {
    const { fullname, email, phone, travelers, departure } = req.body;

    const newUser = new User({
      fullname,
      email,
      phone,
      travelers,
      departure,
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });

  } catch (error) {
    console.error('Error while registering user:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

module.exports = router;
