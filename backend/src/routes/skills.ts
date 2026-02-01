import { Router } from "express";
import Skill from "../models/Skill.js";
import {
  getCachedData,
  setCachedData,
  deleteCachedData,
} from "../services/redisService.js";
import { SkillSchema } from "../types/validation.js";

const router = Router();

// Get all skills
router.get("/", async (req, res) => {
  try {
    const cacheKey = "all_skills";
    const cachedSkills = await getCachedData(cacheKey);

    if (
      cachedSkills &&
      typeof cachedSkills === "string" &&
      cachedSkills.trim()
    ) {
      return res.json(JSON.parse(cachedSkills));
    }

    const skills = await Skill.find();
    await setCachedData(cacheKey, skills, 3600);

    res.json(skills);
  } catch (error) {
    console.error("Error fetching skills:", error);
    res.status(500).json({ error: "Failed to fetch skills" });
  }
});

// Get skill by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = `skill_${id}`;
    const cachedSkill = await getCachedData(cacheKey);

    if (cachedSkill && typeof cachedSkill === "string" && cachedSkill.trim()) {
      return res.json(JSON.parse(cachedSkill));
    }

    const skill = await Skill.findById(id);

    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    await setCachedData(cacheKey, skill, 3600);
    res.json(skill);
  } catch (error) {
    console.error("Error fetching skill:", error);
    res.status(500).json({ error: "Failed to fetch skill" });
  }
});

// Create skill
router.post("/", async (req, res) => {
  try {
    const validatedData = SkillSchema.parse(req.body);
    const skill = new Skill(validatedData);
    const savedSkill = await skill.save();

    await deleteCachedData("all_skills");

    res.status(201).json(savedSkill);
  } catch (error: any) {
    console.error("Error creating skill:", error);
    res.status(400).json({ error: error.message });
  }
});

// Update skill
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = SkillSchema.parse(req.body);

    const skill = await Skill.findByIdAndUpdate(id, validatedData, {
      new: true,
    });

    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    await deleteCachedData("all_skills");
    await deleteCachedData(`skill_${id}`);

    res.json(skill);
  } catch (error: any) {
    console.error("Error updating skill:", error);
    res.status(400).json({ error: error.message });
  }
});

// Delete skill
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const skill = await Skill.findByIdAndDelete(id);

    if (!skill) {
      return res.status(404).json({ error: "Skill not found" });
    }

    await deleteCachedData("all_skills");
    await deleteCachedData(`skill_${id}`);

    res.json({ message: "Skill deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting skill:", error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
