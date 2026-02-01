import mongoose, { Schema, Document } from "mongoose";

interface IPortfolioData extends Document {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  email: string;
  phone?: string;
  github: string;
  linkedin: string;
  portfolio: string;
  leetcode?: string;
  aboutText: string;
  highlights: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  socialLinks: Array<{
    icon: string;
    href: string;
    label: string;
  }>;
  footerLinks: Array<{
    name: string;
    href: string;
  }>;
  createdAt?: Date;
  updatedAt?: Date;
}

const PortfolioDataSchema = new Schema<IPortfolioData>(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    github: { type: String, required: true },
    linkedin: { type: String, required: true },
    portfolio: { type: String, required: true },
    leetcode: { type: String },
    aboutText: { type: String, required: true },
    highlights: [
      {
        icon: String,
        title: String,
        description: String,
      },
    ],
    socialLinks: [
      {
        icon: String,
        href: String,
        label: String,
      },
    ],
    footerLinks: [
      {
        name: String,
        href: String,
      },
    ],
  },
  { timestamps: true },
);

const PortfolioData = mongoose.model<IPortfolioData>(
  "PortfolioData",
  PortfolioDataSchema,
);
export default PortfolioData;
export type { IPortfolioData };
