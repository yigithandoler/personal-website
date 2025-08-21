const express = require('express');
const router = express.Router();

// Store feedback in memory instead of Firebase
let feedbacks = [];

router.post('/', async (req, res) => {
  try {
    const feedback = req.body;
    const newFeedback = {
      id: Date.now().toString(),
      ...feedback,
      timestamp: new Date().toISOString()
    };
    
    feedbacks.push(newFeedback);
    res.json({ message: 'Feedback added successfully', feedback: newFeedback });
  } catch (error) {
    console.error('Error adding feedback:', error);
    res.status(500).json({ error: 'Failed to add feedback' });
  }
});

// Optional: Add a GET endpoint to retrieve all feedback
router.get('/', async (req, res) => {
  try {
    res.json(feedbacks);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

module.exports = router;

