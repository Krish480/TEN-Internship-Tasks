const express = require('express');
const { validateItem, validateItemId } = require('../middleware/validate');

const router = express.Router();

const items = [
  { id: 1, title: 'Initialize MERN project', completed: true },
  { id: 2, title: 'Build Express server architecture', completed: false },
];
let nextId = 3;

// GET /api/items
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: items.length,
    data: items,
  });
});

// GET /api/items/:id
router.get('/:id', validateItemId, (req, res, next) => {
  const item = items.find((i) => i.id === req.itemId);
  if (!item) {
    const err = new Error(`Item with id ${req.itemId} not found`);
    err.statusCode = 404;
    return next(err);
  }
  res.json({ success: true, data: item });
});

// POST /api/items
router.post('/', validateItem, (req, res) => {
  const { title, completed = false } = req.body;
  const newItem = {
    id: nextId++,
    title: title.trim(),
    completed,
  };
  items.push(newItem);
  res.status(201).json({ success: true, data: newItem });
});

// PUT /api/items/:id
router.put('/:id', validateItemId, validateItem, (req, res, next) => {
  const item = items.find((i) => i.id === req.itemId);
  if (!item) {
    const err = new Error(`Item with id ${req.itemId} not found`);
    err.statusCode = 404;
    return next(err);
  }

  item.title = req.body.title.trim();
  if (req.body.completed !== undefined) {
    item.completed = req.body.completed;
  }

  res.json({ success: true, data: item });
});

// DELETE /api/items/:id
router.delete('/:id', validateItemId, (req, res, next) => {
  const index = items.findIndex((i) => i.id === req.itemId);
  if (index === -1) {
    const err = new Error(`Item with id ${req.itemId} not found`);
    err.statusCode = 404;
    return next(err);
  }

  const [deleted] = items.splice(index, 1);
  res.json({ success: true, message: 'Item deleted', data: deleted });
});

module.exports = router;