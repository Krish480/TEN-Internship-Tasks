const validateItem = (req, res, next) => {
  const { title, completed } = req.body || {};

  if (!title || typeof title !== 'string' || !title.trim()) {
    const err = new Error('title is required and must be a non-empty string');
    err.statusCode = 400;
    return next(err);
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    const err = new Error('completed must be a boolean');
    err.statusCode = 400;
    return next(err);
  }

  next();
};

const validateItemId = (req, res, next) => {
  const rawId = req.params.id;
  if (!/^\d+$/.test(rawId) || Number(rawId) <= 0) {
    const err = new Error('Invalid item id; must be a positive integer');
    err.statusCode = 400;
    return next(err);
  }

  req.itemId = Number(rawId);
  next();
};

module.exports = { validateItem, validateItemId };