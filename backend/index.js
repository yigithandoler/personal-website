const express = require('express');
const admin = require('firebase-admin');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Load environment variables
dotenv.config();

// Initialize Firebase Admin SDK
let serviceAccount;
try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    // Ensure the JSON string is properly formatted
    const cleanJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON.replace(/\n/g, '').trim();
    serviceAccount = JSON.parse(cleanJson);
  } else {
    serviceAccount = require('./serviceAccountKey.json');
  }
} catch (error) {
  console.error('Error parsing Firebase credentials:', error);
  process.exit(1); // Exit if we can't initialize Firebase
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Set up Express
const app = express();
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());

// Add security headers
app.use(helmet());

// Add rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Example route
app.get('/', (req, res) => {
  res.send('Welcome to the Express.js and Firebase backend!');
});

// Import routes
const experiencesRouter = require('./experiences');
const projectsRouter = require('./projects');
const feedbackRouter = require('./feedback');
// Use routes
app.use('/experiences', experiencesRouter);
app.use('/projects', projectsRouter);
app.use('/leave-feedback', feedbackRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}).on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please try a different port or kill the process using this port.`);
    process.exit(1);
  }
  console.error('Server error:', error);
});