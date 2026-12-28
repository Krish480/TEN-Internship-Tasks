const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/task');
const User = require('../models/users');

const router = express.Router();

// GET /api/tasks?status=todo&priority=high&search=schema
router.get('/', async (req, res) => {
  const { status, priority, search } = req.query;
  const filter = {};

  if (status && status !== 'all') filter.status = status;
  if (priority && priority !== 'all') filter.priority = priority;
  if (search && search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { description: { $regex: escaped, $options: 'i' } },
    ];
  }

  const tasks = await Task.find(filter)
    .populate('assignee', 'firstName lastName email role')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: tasks.length, data: tasks });
});

// GET /api/tasks/:id
router.get('/:id', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error(`Invalid task id: "${req.params.id}".`);
    err.statusCode = 400;
    return next(err);
  }

  const task = await Task.findById(req.params.id).populate(
    'assignee',
    'firstName lastName email role'
  );
  if (!task) {
    const err = new Error('Task not found.');
    err.statusCode = 404;
    return next(err);
  }

  res.json({ success: true, data: task });
});

// POST /api/tasks
router.post('/', async (req, res, next) => {
  const {
    title,
    description,
    status,
    priority,
    estimatedHours,
    dueDate,
    assignee,
  } = req.body || {};

  let assigneeId = null;
  if (assignee) {
    if (!mongoose.Types.ObjectId.isValid(assignee)) {
      const err = new Error('Invalid assignee ID format.');
      err.statusCode = 400;
      return next(err);
    }
    const exists = await User.exists({ _id: assignee });
    if (!exists) {
      const err = new Error('Referenced assignee user does not exist.');
      err.statusCode = 404;
      return next(err);
    }
    assigneeId = assignee;
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    estimatedHours,
    dueDate: dueDate || null,
    assignee: assigneeId,
  });

  const populated = await task.populate('assignee', 'firstName lastName email role');
  res.status(201).json({ success: true, data: populated });
});

// PATCH /api/tasks/:id
router.patch('/:id', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error(`Invalid task id: "${req.params.id}".`);
    err.statusCode = 400;
    return next(err);
  }

  const allowed = [
    'title',
    'description',
    'status',
    'priority',
    'estimatedHours',
    'dueDate',
    'assignee',
  ];
  const updates = {};
  for (const key of allowed) {
    if (req.body && req.body[key] !== undefined) {
      updates[key] = req.body[key] === '' && (key === 'dueDate' || key === 'assignee')
        ? null
        : req.body[key];
    }
  }

  const task = await Task.findByIdAndUpdate(req.params.id, updates, {
    returnDocument: 'after',
    runValidators: true,
  }).populate('assignee', 'firstName lastName email role');

  if (!task) {
    const err = new Error('Task not found.');
    err.statusCode = 404;
    return next(err);
  }

  res.json({ success: true, data: task });
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    const err = new Error(`Invalid task id: "${req.params.id}".`);
    err.statusCode = 400;
    return next(err);
  }

  const deleted = await Task.findByIdAndDelete(req.params.id);
  if (!deleted) {
    const err = new Error('Task not found.');
    err.statusCode = 404;
    return next(err);
  }

  res.json({ success: true, message: 'Task deleted.', data: deleted });
});

module.exports = router;