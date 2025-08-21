const express = require('express');
const router = express.Router();

// Store projects in memory instead of Firebase
let projects = [
  {
    id: "1",
    title: "Web Based Multiplayer Game (KeyClash)",
    description: "Implemented a browser-based multiplayer game using NodeJS, NextJS, MongoDB, Redis. Implemented multiplayer type-racer game for improving keyboard typing skills and also designing it as a game and providing a competitive environment. By offering a variety of game modes, the platform empowers users to sharpen their skills and challenge friends or opponents in custom lobbies. An integrated scoring system adds a competitive edge, ensuring an engaging and enjoyable experience for everyone.",
    technologies: ["NodeJS", "NextJS", "MongoDB", "Redis"],
    imageUrl: null,
    githubUrl: null,
    liveUrl: null,
    category: "Full Stack",
    startDate: "2025-10",
    endDate: "2025-05"
  },
  {
    id: "2",
    title: "College Football Playmaker Mobile Application - Android",
    description: "Implemented by using Kotlin. Developed a streamlined Android app for sports team management. It enables users to add, delete, and update player profiles, record and store player statistics, and dynamically adjust player positions on a field-style layout. The field view offers an intuitive interface for organizing and visualizing team formations.",
    technologies: ["Kotlin", "Android", "Java"],
    imageUrl: null,
    githubUrl: null,
    liveUrl: null,
    category: "Mobile Development",
    startDate: "2024-11",
    endDate: "2025-12"
  },
  {
    id: "3",
    title: "College Football Playmaker Mobile Application - iOS",
    description: "Implemented by using Swift with Storyboard. Implemented a straightforward iOS app for managing sports teams. Users can add, delete, and update player profiles, track and store individual statistics, and even adjust each player's position on a field-style layout. This intuitive field view makes organizing and visualizing team formations effortless.",
    technologies: ["Swift", "iOS", "Storyboard", "Xcode"],
    imageUrl: null,
    githubUrl: null,
    liveUrl: null,
    category: "Mobile Development",
    startDate: "2024-11",
    endDate: "2025-12"
  }
];

router.get('/', async (req, res) => {
  try {
    // Return projects directly from memory
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

module.exports = router;

