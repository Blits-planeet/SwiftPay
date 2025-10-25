
import { Resend } from 'resend';

// Initialize Resend with API key from environment variable
const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailOptions {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
  try {
    await resend.emails.send({
      from: 'Project V8 <noreply@driftv8.xyz>',
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html || options.text.replace(/\n/g, '<br>'),
    });
    console.log(`✅ Email sent to ${options.to}: ${options.subject}`);
  } catch (error) {
    console.error('❌ Failed to send email:', error);
    throw error;
  }
}

export async function sendContactNotification(
  name: string,
  email: string,
  subject: string,
  message: string
): Promise<void> {
  await sendEmail({
    to: "contact@driftv8.xyz",
    subject: `New Contact Form: ${subject}`,
    text: `
New contact form submission from Project V8:

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
This is an automated notification from Project V8 Payment Platform.
    `.trim(),
  });

  // Send confirmation to customer
  await sendEmail({
    to: email,
    subject: "We received your message - Project V8",
    text: `
Hello ${name},

Thank you for contacting us! We've received your message and will get back to you shortly.

Your message:
${message}

Best regards,
DriftV8 Team

---
Project V8 Payment Platform
    `.trim(),
  });
}

export async function sendCustomOrderNotification(
  customerName: string,
  customerEmail: string,
  category: string,
  description: string,
  estimatedPrice: string
): Promise<void> {
  // Send to your business email
  await sendEmail({
    to: "custom@driftv8.xyz",
    subject: `New Custom Order: ${category}`,
    text: `
New custom order request:

Customer: ${customerName}
Email: ${customerEmail}
Category: ${category}
Estimated Price: $${estimatedPrice}

Description:
${description}

---
This is an automated notification from Project V8 Payment Platform.
    `.trim(),
  });

  // Send confirmation to customer
  await sendEmail({
    to: customerEmail,
    subject: "Custom Order Received - Project V8",
    text: `
Hello ${customerName},

Thank you for your custom order request! We've received the following details:

Category: ${category}
Estimated Price: $${estimatedPrice} (excluding VAT/BTW)

Description:
${description}

We'll review your request and get back to you shortly with a detailed quote and timeline.

Best regards,
DriftV8 Team

---
Project V8 Payment Platform
    `.trim(),
  });
}
