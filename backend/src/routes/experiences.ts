import { Router } from "express";
import Experience from "../models/Experience.js";
import {
  getCachedData,
  setCachedData,
  deleteCachedData,
} from "../services/redisService.js";
import { ExperienceSchema } from "../types/validation.js";

const router = Router();

// Get all experiences
router.get("/", async (req, res) => {
  try {
    const cacheKey = "all_experiences";
    const cachedExperiences = await getCachedData(cacheKey);

    if (
      cachedExperiences &&
      typeof cachedExperiences === "string" &&
      cachedExperiences.trim()
    ) {
      return res.json(JSON.parse(cachedExperiences));
    }

    const experiences = await Experience.find();
    await setCachedData(cacheKey, experiences, 3600);

    res.json(experiences);
  } catch (error) {
    console.error("Error fetching experiences:", error);
    res.status(500).json({ error: "Failed to fetch experiences" });
  }
});

// Get experience by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = `experience_${id}`;
    const cachedExperience = await getCachedData(cacheKey);

    if (
      cachedExperience &&
      typeof cachedExperience === "string" &&
      cachedExperience.trim()
    ) {
      return res.json(JSON.parse(cachedExperience));
    }

    const experience = await Experience.findById(id);

    if (!experience) {
      return res.status(404).json({ error: "Experience not found" });
    }

    await setCachedData(cacheKey, experience, 3600);
    res.json(experience);
  } catch (error) {
    console.error("Error fetching experience:", error);
    res.status(500).json({ error: "Failed to fetch experience" });
  }
});

// Create experience
router.post("/", async (req, res) => {
  try {
    const validatedData = ExperienceSchema.parse(req.body);
    const experience = new Experience(validatedData);
    const savedExperience = await experience.save();

    await deleteCachedData("all_experiences");

    res.status(201).json(savedExperience);
  } catch (error: any) {
    console.error("Error creating experience:", error);
    res.status(400).json({ error: error.message });
  }
});

// Update experience
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = ExperienceSchema.parse(req.body);

    const experience = await Experience.findByIdAndUpdate(id, validatedData, {
      new: true,
    });

    if (!experience) {
      return res.status(404).json({ error: "Experience not found" });
    }

    await deleteCachedData("all_experiences");
    await deleteCachedData(`experience_${id}`);

    res.json(experience);
  } catch (error: any) {
    console.error("Error updating experience:", error);
    res.status(400).json({ error: error.message });
  }
});

// Delete experience
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findByIdAndDelete(id);

    if (!experience) {
      return res.status(404).json({ error: "Experience not found" });
    }

    await deleteCachedData("all_experiences");
    await deleteCachedData(`experience_${id}`);

    res.json({ message: "Experience deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting experience:", error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
