import mongoose, { Schema, Document } from "mongoose";

interface ICertification extends Document {
  title: string;
  issuer: string;
  link: string;
  obtainedDate?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const CertificationSchema = new Schema<ICertification>(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    link: { type: String, required: true },
    obtainedDate: { type: String },
  },
  { timestamps: true },
);

const Certification = mongoose.model<ICertification>(
  "Certification",
  CertificationSchema,
);
export default Certification;
export type { ICertification };
