const router = require('express').Router();

// keep your existing auth routes here
router.get('/ping', (req, res) => res.json({ message: 'auth works' }));

module.exports = router; // this line is required