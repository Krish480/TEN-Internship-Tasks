const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/users');

const router = express.Router();

// GET /api/users
router.get('/', async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, count: users.length, data: users });
});

// POST /api/users
router.post('/', async (req, res) => {
  const { firstName, lastName, email, role } = req.body || {};
  const user = await User.create({ firstName, lastName, email, role });
  res.status(201).json({ success: true, data: user });
});

// GET /api/users/:id
router.get('/:id', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error(`Invalid user id: "${req.params.id}".`);
    err.statusCode = 400;
    return next(err);
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    const err = new Error('User not found.');
    err.statusCode = 404;
    return next(err);
  }
  res.json({ success: true, data: user });
});

module.exports = router;