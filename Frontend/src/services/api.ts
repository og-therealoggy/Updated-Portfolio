/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

// Type definitions for API data
interface Skill {
  _id?: string;
  title: string;
  skills: string[];
  color: string;
  icon: string;
}

interface Project {
  _id?: string;
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl: string;
  codeUrl: string;
  features: string[];
  icon: string;
}

interface Experience {
  _id?: string;
  type: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: string;
}

interface Certification {
  _id?: string;
  title: string;
  issuer: string;
  link: string;
  obtainedDate: string;
}

interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

interface PortfolioData {
  _id?: string;
  name: string;
  title: string;
  subtitle?: string;
  description?: string;
  email: string;
  phone?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

const API_URL =
  (import.meta as any).env?.VITE_API_URL || "http://localhost:5500/api";

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Skills API
export const skillsAPI = {
  getAll: () => apiClient.get<Skill[]>("/skills"),
  getById: (id: string) => apiClient.get<Skill>(`/skills/${id}`),
  create: (data: Omit<Skill, "_id">) => apiClient.post<Skill>("/skills", data),
  update: (id: string, data: Partial<Skill>) =>
    apiClient.put<Skill>(`/skills/${id}`, data),
  delete: (id: string) => apiClient.delete(`/skills/${id}`),
};

// Projects API
export const projectsAPI = {
  getAll: () => apiClient.get<Project[]>("/projects"),
  getById: (id: string) => apiClient.get<Project>(`/projects/${id}`),
  create: (data: Omit<Project, "_id">) =>
    apiClient.post<Project>("/projects", data),
  update: (id: string, data: Partial<Project>) =>
    apiClient.put<Project>(`/projects/${id}`, data),
  delete: (id: string) => apiClient.delete(`/projects/${id}`),
};

// Experiences API
export const experiencesAPI = {
  getAll: () => apiClient.get<Experience[]>("/experiences"),
  getById: (id: string) => apiClient.get<Experience>(`/experiences/${id}`),
  create: (data: Omit<Experience, "_id">) =>
    apiClient.post<Experience>("/experiences", data),
  update: (id: string, data: Partial<Experience>) =>
    apiClient.put<Experience>(`/experiences/${id}`, data),
  delete: (id: string) => apiClient.delete(`/experiences/${id}`),
};

// Certifications API
export const certificationsAPI = {
  getAll: () => apiClient.get<Certification[]>("/certifications"),
  getById: (id: string) =>
    apiClient.get<Certification>(`/certifications/${id}`),
  create: (data: Omit<Certification, "_id">) =>
    apiClient.post<Certification>("/certifications", data),
  update: (id: string, data: Partial<Certification>) =>
    apiClient.put<Certification>(`/certifications/${id}`, data),
  delete: (id: string) => apiClient.delete(`/certifications/${id}`),
};

// Contact API
export const contactAPI = {
  getAll: () => apiClient.get<ContactMessage[]>("/contact"),
  getById: (id: string) => apiClient.get<ContactMessage>(`/contact/${id}`),
  submit: (data: ContactMessage) => apiClient.post("/contact/submit", data),
  delete: (id: string) => apiClient.delete(`/contact/${id}`),
};

// Portfolio API
export const portfolioAPI = {
  get: () => apiClient.get<PortfolioData>("/portfolio"),
  update: (data: Partial<PortfolioData>) =>
    apiClient.put<PortfolioData>("/portfolio", data),
};

export default apiClient;
