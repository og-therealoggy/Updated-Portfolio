import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";
import {
  sendContactEmail,
  sendConfirmationEmail,
} from "../services/emailService.js";
import { ContactFormSchema } from "../types/validation.js";

const router = Router();

// Get all contact messages
router.get("/", async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// Get contact message by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const message = await ContactMessage.findById(id);

    if (!message) {
      return res.status(404).json({ error: "Message not found" });
    }

    res.json(message);
  } catch (error) {
    console.error("Error fetching message:", error);
    res.status(500).json({ error: "Failed to fetch message" });
  }
});

// Submit contact form
router.post("/submit", async (req, res) => {
  try {
    const validatedData = ContactFormSchema.parse(req.body);

    // Save message to database
    const message = new ContactMessage({
      ...validatedData,
      status: "pending",
    });
    const savedMessage = await message.save();

    try {
      // Send email to admin
      await sendContactEmail(
        validatedData.name,
        validatedData.email,
        validatedData.message,
      );

      // Send confirmation email to user
      await sendConfirmationEmail(validatedData.email, validatedData.name);

      // Update status to sent
      savedMessage.status = "sent";
      await savedMessage.save();

      res.status(201).json({
        success: true,
        message: "Message sent successfully!",
        data: savedMessage,
      });
    } catch (emailError) {
      console.error("Error sending emails:", emailError);

      // Update status to failed
      savedMessage.status = "failed";
      await savedMessage.save();

      res.status(201).json({
        success: true,
        message:
          "Message saved but email delivery failed. We will contact you soon.",
        data: savedMessage,
      });
    }
  } catch (error: any) {
    console.error("Error submitting contact form:", error);
    res.status(400).json({
      error: error.errors ? error.errors[0].message : error.message,
    });
  }
});

// Delete contact message
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const message = await ContactMessage.findByIdAndDelete(id);

    if (!message) {
      return res.status(404).json({ error: "Message not found" });
    }

    res.json({ message: "Message deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting message:", error);
    res.status(400).json({ error: error.message });
  }
});

export default router;
