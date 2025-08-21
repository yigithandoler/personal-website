const express = require('express');
const router = express.Router();
// Store experiences in memory instead of Firebase
let experiences = [
  {
    id: "1",
    company: "Innova IT Solutions",
    location: "Ankara, Turkey",
    position: "Front-end Developer Intern",
    startDate: "2023-07",
    endDate: "2023-09",
    technologies: ["HTML", "CSS", "JavaScript", "Angular"],
    description: [
      "Implemented a dynamic dashboard using Angular framework.",
      "Conducted comprehensive front-end tests and bug fixes.",
    ]
  },
  {
    id: "2",
    company: "Promet Bilgi Sistemleri",
    location: "Ankara, Turkey",
    position: "Back-end Developer Intern",
    startDate: "2024-01",
    endDate: "2024-06",
    technologies: ["JavaSpring","PostgreSQL","Node.js","React"],
    description: [
      "Developed algorithms for core product features.",
      "Managed database bindings and clustering setups."
    ]
  }
];

router.get('/', async (req, res) => {
  try {
    // Return experiences directly from memory
    res.json(experiences);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    res.status(500).json({ error: 'Failed to fetch experiences' });
  }
});

// One-time initialization route (now just returns success since data is already in memory)
router.post('/init', async (req, res) => {
  try {
    res.json({ message: 'Experiences are already initialized in memory' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

module.exports = router;