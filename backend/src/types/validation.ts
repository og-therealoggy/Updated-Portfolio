import { z } from "zod";

export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().email("Invalid email address"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters"),
});

export type ContactFormInput = z.infer<typeof ContactFormSchema>;

export const ProjectSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  longDescription: z.string(),
  image: z.string(),
  tags: z.array(z.string()),
  liveUrl: z.string().url(),
  codeUrl: z.string().url(),
  features: z.array(z.string()),
  icon: z.string(),
});

export type ProjectInput = z.infer<typeof ProjectSchema>;

export const SkillSchema = z.object({
  title: z.string(),
  skills: z.array(z.string()),
  color: z.string(),
  icon: z.string().optional(),
});

export type SkillInput = z.infer<typeof SkillSchema>;

export const ExperienceSchema = z.object({
  type: z.enum(["education", "experience"]),
  title: z.string(),
  organization: z.string(),
  period: z.string(),
  description: z.string(),
  icon: z.string(),
});

export type ExperienceInput = z.infer<typeof ExperienceSchema>;

export const CertificationSchema = z.object({
  title: z.string(),
  issuer: z.string(),
  link: z.string().url(),
  obtainedDate: z.string().optional(),
});

export type CertificationInput = z.infer<typeof CertificationSchema>;

export const PortfolioDataSchema = z.object({
  name: z.string(),
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  github: z.string().url(),
  linkedin: z.string().url(),
  portfolio: z.string().url(),
  leetcode: z.string().url().optional(),
  aboutText: z.string(),
  highlights: z.array(
    z.object({
      icon: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  ),
  socialLinks: z.array(
    z.object({
      icon: z.string(),
      href: z.string().url(),
      label: z.string(),
    }),
  ),
  footerLinks: z.array(
    z.object({
      name: z.string(),
      href: z.string(),
    }),
  ),
});

export type PortfolioDataInput = z.infer<typeof PortfolioDataSchema>;
