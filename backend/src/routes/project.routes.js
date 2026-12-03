const express = require("express");

const {
  createProject,
  getMyProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");

const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// All project routes require authentication
router.use(protect);

// Create a project
router.post("/project", createProject);

// Get logged-in user's projects
router.get("/allProjects", getMyProjects);

// Get a single project
router.get("/:id", getProjectById);

// Update a project
router.patch("/:id", updateProject);

// Delete a project
router.delete("/:id", deleteProject);

module.exports = router;
