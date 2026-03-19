const admin = require('firebase-admin');

admin.initializeApp({
  projectId: 'stocksense-ai-4170',
});

module.exports = admin;
