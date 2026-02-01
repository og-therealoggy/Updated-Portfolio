import mongoose, { Schema, Document } from "mongoose";

interface IProject extends Document {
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
  createdAt?: Date;
  updatedAt?: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    longDescription: { type: String, required: true },
    image: { type: String, required: true },
    tags: { type: [String], required: true },
    liveUrl: { type: String, required: true },
    codeUrl: { type: String, required: true },
    features: { type: [String], required: true },
    icon: { type: String, required: true },
  },
  { timestamps: true },
);

const Project = mongoose.model<IProject>("Project", ProjectSchema);
export default Project;
export type { IProject };
