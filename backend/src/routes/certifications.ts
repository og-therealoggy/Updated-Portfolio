import { Router } from "express";
import Certification from "../models/Certification.js";
import {
  getCachedData,
  setCachedData,
  deleteCachedData,
} from "../services/redisService.js";
import { CertificationSchema } from "../types/validation.js";

const router = Router();

// Get all certifications
router.get("/", async (req, res) => {
  try {
    const cacheKey = "all_certifications";
    const cachedCertifications = await getCachedData(cacheKey);

    if (
      cachedCertifications &&
      typeof cachedCertifications === "string" &&
      cachedCertifications.trim()
    ) {
      return res.json(JSON.parse(cachedCertifications));
    }

    const certifications = await Certification.find();
    await setCachedData(cacheKey, certifications, 3600);

    res.json(certifications);
  } catch (error) {
    console.error("Error fetching certifications:", error);
    res.status(500).json({ error: "Failed to fetch certifications" });
  }
});

// Get certification by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = `certification_${id}`;
    const cachedCertification = await getCachedData(cacheKey);

    if (
      cachedCertification &&
      typeof cachedCertification === "string" &&
      cachedCertification.trim()
    ) {
      return res.json(JSON.parse(cachedCertification));
    }

    const certification = await Certification.findById(id);

    if (!certification) {
      return res.status(404).json({ error: "Certification not found" });
    }

    await setCachedData(cacheKey, certification, 3600);
    res.json(certification);
  } catch (error) {
    console.error("Error fetching certification:", error);
    res.status(500).json({ error: "Failed to fetch certification" });
  }
});

// Create certification
router.post("/", async (req, res) => {
  try {
    const validatedData = CertificationSchema.parse(req.body);
    const certification = new Certification(validatedData);
    const savedCertification = await certification.save();

    await deleteCachedData("all_certifications");

    res.status(201).json(savedCertification);
  } catch (error: any) {
    console.error("Error creating certification:", error);
    res.status(400).json({ error: error.message });
  }
});

// Update certification
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const validatedData = CertificationSchema.parse(req.body);

    const certification = await Certification.findByIdAndUpdate(
      id,
      validatedData,
      {
        new: true,
      },
    );

    if (!certification) {
      return res.status(404).json({ error: "Certification not found" });
    }

    await deleteCachedData("all_certifications");
    await deleteCachedData(`certification_${id}`);

    res.json(certification);
  } catch (error: any) {
    console.error("Error updating certification:", error);
    res.status(400).json({ error: error.message });
  }
});

// Delete certification
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const certification = await Certification.findByIdAndDelete(id);

    if (!certification) {
      return res.status(404).json({ error: "Certification not found" });
    }

    await deleteCachedData("all_certifications");
    await deleteCachedData(`certification_${id}`);

    res.json({ message: "Certification deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting certification:", error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
