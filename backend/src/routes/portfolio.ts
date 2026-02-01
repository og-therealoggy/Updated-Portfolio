import { Router } from "express";
import PortfolioData from "../models/PortfolioData.js";
import {
  getCachedData,
  setCachedData,
  deleteCachedData,
} from "../services/redisService.js";
import { PortfolioDataSchema } from "../types/validation.js";

const router = Router();

// Get portfolio data
router.get("/", async (req, res) => {
  try {
    const cacheKey = "portfolio_data";
    const cachedData = await getCachedData(cacheKey);

    if (cachedData) {
      return res.json(JSON.parse(cachedData as string));
    }

    let portfolioData = await PortfolioData.findOne();

    // If no data exists, return default structure
    if (!portfolioData) {
      return res.json({
        name: "Gaurav Kumar",
        title: "Full Stack Developer",
        subtitle: "Full Stack Developer",
        description:
          "Computer Science undergraduate crafting scalable web applications with the MERN stack. Passionate about clean code, microservices, and solving complex problems.",
        email: "gauravkrthakur09@gmail.com",
        github: "https://github.com/gaurav-kr-09",
        linkedin: "https://linkedin.com/in/gauravkr09",
        portfolio: "https://gauravkumar.online",
        leetcode: "https://leetcode.com/u/gaurav-kr-09/",
        aboutText:
          "I'm Gaurav Kumar, a Computer Science undergraduate at Netaji Subhash Engineering College, Kolkata (2023-2027). Currently in my 3rd year, I'm deeply passionate about building scalable web applications. My expertise lies in the MERN stack - MongoDB, Express.js, React.js, and Node.js. I've designed and deployed production-ready applications featuring secure authentication, RESTful APIs, and responsive user interfaces. Beyond full-stack development, I'm exploring microservices architecture, Redis for caching, and DevOps practices with Docker and GitHub Actions. I believe in continuous learning and love solving complex algorithmic problems on LeetCode.",
        highlights: [
          {
            icon: "Code",
            title: "Full Stack Development",
            description: "Building end-to-end web applications with MERN stack",
          },
          {
            icon: "Rocket",
            title: "Clean Architecture",
            description: "Writing modular, scalable, and maintainable code",
          },
          {
            icon: "Brain",
            title: "Problem Solver",
            description: "Strong DSA foundation with LeetCode practice",
          },
          {
            icon: "Users",
            title: "Team Player",
            description: "Effective communication and collaboration skills",
          },
        ],
        socialLinks: [
          {
            icon: "Github",
            href: "https://github.com/gaurav-kr-09",
            label: "GitHub",
          },
          {
            icon: "Linkedin",
            href: "https://linkedin.com/in/gauravkr09",
            label: "LinkedIn",
          },
          {
            icon: "Mail",
            href: "mailto:gauravkrthakur09@gmail.com",
            label: "Email",
          },
        ],
        footerLinks: [
          { name: "About", href: "#about" },
          { name: "Skills", href: "#skills" },
          { name: "Projects", href: "#projects" },
          { name: "Experience", href: "#experience" },
          { name: "Contact", href: "#contact" },
        ],
      });
    }

    await setCachedData(cacheKey, portfolioData, 3600);
    res.json(portfolioData);
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    res.status(500).json({ error: "Failed to fetch portfolio data" });
  }
});

// Update portfolio data
router.put("/", async (req, res) => {
  try {
    const validatedData = PortfolioDataSchema.parse(req.body);

    let portfolioData = await PortfolioData.findOne();

    if (!portfolioData) {
      portfolioData = new PortfolioData(validatedData);
    } else {
      Object.assign(portfolioData, validatedData);
    }

    const savedData = await portfolioData.save();
    await deleteCachedData("portfolio_data");

    res.json(savedData);
  } catch (error: any) {
    console.error("Error updating portfolio data:", error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
