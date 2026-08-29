import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const DESTINATION_EMAIL = "zunaidmullick.engineer@gmail.com";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  social: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors.map(e => e.message).join(", ") },
        { status: 400 }
      );
    }

    const { name, email, subject, message, social } = parsed.data;

    console.log(`[Contact API] Processing message for ${DESTINATION_EMAIL} from ${name} (${email})`);

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${smtpUser}>`,
        replyTo: email,
        to: DESTINATION_EMAIL,
        subject: subject ? `[Portfolio] ${subject}` : `[Portfolio Contact] New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nSocial: ${social || "N/A"}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px;">
            <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 8px;">New Contact Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Social/Website:</strong> ${social ? `<a href="${social}">${social}</a>` : "N/A"}</p>
            <p><strong>Subject:</strong> ${subject || "N/A"}</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <h3 style="color: #4b5563;">Message:</h3>
            <div style="white-space: pre-wrap; background: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #f3f4f6;">${message}</div>
          </div>
        `,
      });
    } else if (process.env.GOOGLE_FORM_LINK) {
      const formLink = process.env.GOOGLE_FORM_LINK;
      const fieldIdName = process.env.GOOGLE_FORM_FIELD_ID_NAME || "entry.1";
      const fieldIdEmail = process.env.GOOGLE_FORM_FIELD_ID_EMAIL || "entry.2";
      const fieldIdMessage = process.env.GOOGLE_FORM_FIELD_ID_MESSAGE || "entry.3";
      const fieldIdSocial = process.env.GOOGLE_FORM_FIELD_ID_SOCIAL || "entry.4";

      await fetch(
        `${formLink}/formResponse?${fieldIdName}=${encodeURIComponent(name)}&${fieldIdEmail}=${encodeURIComponent(email)}&${fieldIdMessage}=${encodeURIComponent(message)}&${fieldIdSocial}=${encodeURIComponent(social || "")}`
      );
    }

    return NextResponse.json(
      { success: true, message: "Your message has been delivered!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      { error: "Internal server error while sending message." },
      { status: 500 }
    );
  }
}

