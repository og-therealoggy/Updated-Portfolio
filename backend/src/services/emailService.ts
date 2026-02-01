import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendContactEmail = async (
  name: string,
  email: string,
  message: string,
) => {
  try {
    const result = await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@portfolio.com",
      to: process.env.TO_EMAIL || "",
      reply_to: email,
      subject: `New Contact Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>New Contact Message</h2>
          <p><strong>From:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
          <hr />
          <p style="color: #999; font-size: 12px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>
      `,
    });

    return result;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

export const sendConfirmationEmail = async (email: string, name: string) => {
  try {
    const result = await resend.emails.send({
      from: process.env.FROM_EMAIL || "noreply@portfolio.com",
      to: email,
      subject: "Message Received - Thank You",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Thank You, ${name}!</h2>
          <p>I have received your message and will get back to you as soon as possible.</p>
          <p>Best regards,</p>
          <p><strong>Gaurav Kumar</strong></p>
          <p style="color: #999; font-size: 12px;">
            This is an automated response. Please do not reply to this email.
          </p>
        </div>
      `,
    });

    return result;
  } catch (error) {
    console.error("Error sending confirmation email:", error);
    throw error;
  }
};

export default resend;
