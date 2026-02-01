import { Router } from "express";
import Project from "../models/Project.js";
import {
  getCachedData,
  setCachedData,
  deleteCachedData,
} from "../services/redisService.js";
import { ProjectSchema } from "../types/validation.js";

const router = Router();

// Get all projects
router.get("/", async (req, res) => {
  try {
    const cacheKey = "all_projects";
    const cachedProjects = await getCachedData(cacheKey);

    if (
      cachedProjects &&
      typeof cachedProjects === "string" &&
      cachedProjects.trim()
    ) {
      return res.json(JSON.parse(cachedProjects));
    }

    const projects = await Project.find().sort({ id: 1 });
    await setCachedData(cacheKey, projects, 3600);

    res.json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Get project by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = `project_${id}`;
    const cachedProject = await getCachedData(cacheKey);

    if (
      cachedProject &&
      typeof cachedProject === "string" &&
      cachedProject.trim()
    ) {
      return res.json(JSON.parse(cachedProject));
    }

    const project = await Project.findOne({ id: parseInt(id) });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    await setCachedData(cacheKey, project, 3600);
    res.json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

// Create project
router.post("/", async (req, res) => {
  try {
    const validatedData = ProjectSchema.parse(req.body);
    const project = new Project(validatedData);
    const savedProject = await project.save();

    await deleteCachedData("all_projects");

    res.status(201).json(savedProject);
  } catch (error: any) {
    console.error("Error creating project:", error);
    res.status(400).json({ error: error.message });
  }
});

// Update project
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = ProjectSchema.parse(req.body);

    const project = await Project.findOneAndUpdate(
      { id: parseInt(id) },
      validatedData,
      { new: true },
    );

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    await deleteCachedData("all_projects");
    await deleteCachedData(`project_${id}`);

    res.json(project);
  } catch (error: any) {
    console.error("Error updating project:", error);
    res.status(400).json({ error: error.message });
  }
});

// Delete project
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findOneAndDelete({ id: parseInt(id) });

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    await deleteCachedData("all_projects");
    await deleteCachedData(`project_${id}`);

    res.json({ message: "Project deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting project:", error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
