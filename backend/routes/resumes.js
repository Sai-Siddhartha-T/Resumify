const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Resumes API working' });
});

module.exports = router;
