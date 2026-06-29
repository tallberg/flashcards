import express from 'express';

const router = express.Router();

// Example GET endpoint
router.get('/hello', (req, res) => {
  const name = req.query.name || 'World';
  res.json({
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
  });
});

// Example POST endpoint
router.post('/message', (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text field is required' });
  }

  res.json({
    received: text,
    length: text.length,
    reversed: text.split('').reverse().join(''),
    timestamp: new Date().toISOString(),
  });
});

// Example GET endpoint with path parameter
router.get('/user/:id', (req, res) => {
  const { id } = req.params;

  res.json({
    userId: id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
  });
});

export default router;
