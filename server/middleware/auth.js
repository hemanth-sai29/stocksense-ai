const mongoose = require('mongoose');
const User = require('../models/User');
const admin = require('../config/firebase');
const { memoryUsers } = require('../data/memoryStore');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      
      // Verify Firebase ID Token
      const decodedToken = await admin.auth().verifyIdToken(token);
      const email = decodedToken.email;
      
      let user;

      // Just-In-Time (JIT) Provisioning: Find or create the MongoDB User
      if (mongoose.connection.readyState === 1) {
        user = await User.findOne({ email });
        
        if (!user) {
          // Create a new User in MongoDB if they registered via Firebase directly
          user = await User.create({
            name: decodedToken.name || email.split('@')[0],
            email,
            password: 'firebase-managed-user-' + Math.random().toString(36).substring(7)
          });
        }
      } else {
        // Fallback to in-memory store if DB is disconnected
        if (!memoryUsers.has(email)) {
          memoryUsers.set(email, {
            _id: email, // safe mock ID
            name: decodedToken.name || email.split('@')[0],
            email,
          });
        }
        user = memoryUsers.get(email);
      }
      
      // Attach the MongoDB user object to the request
      req.user = user;
      next();
    } catch (error) {
      console.error('Firebase Auth Error:', error.message);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };
