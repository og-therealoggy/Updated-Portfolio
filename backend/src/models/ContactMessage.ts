import mongoose, { Schema, Document } from "mongoose";

interface IContactMessage extends Document {
  name: string;
  email: string;
  message: string;
  status: "pending" | "sent" | "failed";
  createdAt?: Date;
  updatedAt?: Date;
}

const ContactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
  },
  { timestamps: true },
);

const ContactMessage = mongoose.model<IContactMessage>(
  "ContactMessage",
  ContactMessageSchema,
);
export default ContactMessage;
export type { IContactMessage };
