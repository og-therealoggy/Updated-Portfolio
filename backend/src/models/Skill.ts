import mongoose, { Schema, Document } from "mongoose";

interface ISkill extends Document {
  title: string;
  skills: string[];
  color: string;
  icon?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const SkillSchema = new Schema<ISkill>(
  {
    title: { type: String, required: true, unique: true },
    skills: { type: [String], required: true },
    color: { type: String, required: true },
    icon: { type: String },
  },
  { timestamps: true },
);

const Skill = mongoose.model<ISkill>("Skill", SkillSchema);
export default Skill;
export type { ISkill };
