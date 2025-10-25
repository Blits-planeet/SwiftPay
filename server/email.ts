// Email notification service
// In production, this would integrate with a real email service like SendGrid, Mailgun, etc.

export interface EmailOptions {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
  // Simulated email sending
  console.log("=".repeat(60));
  console.log("📧 EMAIL NOTIFICATION");
  console.log("=".repeat(60));
  console.log(`To: ${options.to}`);
  console.log(`Subject: ${options.subject}`);
  console.log("-".repeat(60));
  console.log(options.text);
  console.log("=".repeat(60));
  
  // In production, you would use a real email service:
  // await mailgunClient.send(options);
  // or await sendgridClient.send(options);
  
  return Promise.resolve();
}

export async function sendContactNotification(
  name: string,
  email: string,
  subject: string,
  message: string
): Promise<void> {
  await sendEmail({
    to: "contact.driftV8.xyz",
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
}

export async function sendCustomOrderNotification(
  customerName: string,
  customerEmail: string,
  category: string,
  description: string,
  estimatedPrice: string
): Promise<void> {
  // Send to custom@driftV8.xyz
  await sendEmail({
    to: "custom@driftV8.xyz",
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
