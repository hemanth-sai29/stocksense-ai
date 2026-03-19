const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Note: /register and /login routes are now deprecated and handled strictly by the frontend 
// via the Firebase Authentication SDK. We keep them here in case of legacy fallback 
// but all web clients use Firebase.

// Get current user details, verified dynamically against the Firebase Token
router.get('/me', protect, (req, res) => {
  if (!req.user) {
     return res.status(404).json({ message: 'User not found' });
  }
  res.json(req.user);
});

module.exports = router;
