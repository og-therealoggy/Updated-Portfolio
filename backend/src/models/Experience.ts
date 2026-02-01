import mongoose, { Schema, Document } from "mongoose";

interface IExperience extends Document {
  type: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    type: { type: String, enum: ["education", "experience"], required: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    period: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
  },
  { timestamps: true },
);

const Experience = mongoose.model<IExperience>("Experience", ExperienceSchema);
export default Experience;
export type { IExperience };
