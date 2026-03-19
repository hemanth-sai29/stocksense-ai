const { onRequest } = require('firebase-functions/v2/https');
const app = require('./server');

// Export the Express app as a Firebase Cloud Function
exports.api = onRequest({ region: 'us-central1', cpu: 1, memory: '256MiB' }, app);
