
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 465),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

// Automatic thank-you email template
function thankYouEmail(name: string) {
  const safeName = escapeHtml(name);

  return `
  <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>Alpha Labs — Message Received</title>
</head>

<body style="margin:0;padding:0;background-color:#050505;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation" style="background-color:#050505;padding:48px 16px;">
    <tr>
      <td align="center">

        <!-- OUTER CARD -->
        <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation" style="max-width:580px;background-color:#0c0c0d;border:1px solid #1e1e21;border-radius:10px;overflow:hidden;">

          <!-- SUBTLE TOP ACCENT LINE -->
          <tr>
            <td style="height:2px;background:linear-gradient(90deg, #1e1e21 0%, #52525b 50%, #1e1e21 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- HEADER -->
          <tr>
            <td style="padding:36px 44px 32px;border-bottom:1px solid #1a1a1d;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation">
                <tr>
                  <td valign="middle">
                    <div style="font-size:22px;font-weight:600;color:#fafafa;letter-spacing:3px;line-height:1;">
                      <span style="font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:26px;color:#e4e4e7;margin-right:6px;">&alpha;</span>ALPHA LABS
                    </div>
                    <div style="font-size:10px;font-weight:500;color:#71717a;letter-spacing:3.5px;margin-top:10px;text-transform:uppercase;">
                      Engineered with Curiosity
                    </div>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:5px 10px;background-color:#141416;border:1px solid #27272a;border-radius:4px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:10px;color:#a1a1aa;letter-spacing:1.5px;">
                      REF // 001
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- MAIN CONTENT -->
          <tr>
            <td style="padding:48px 44px 44px;">

              <div style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#71717a;letter-spacing:2.5px;text-transform:uppercase;margin-bottom:18px;">
                Message Received
              </div>

              <h1 style="font-size:26px;font-weight:600;line-height:1.35;letter-spacing:-0.4px;color:#fafafa;margin:0 0 24px;">
                Thank you for reaching out, ${safeName}.
              </h1>

              <p style="font-size:15px;line-height:1.75;color:#a1a1aa;margin:0 0 18px;">
                Thank you for connecting with Alpha Labs. We've successfully received your message and appreciate you taking the time to get in touch.
              </p>

              <p style="font-size:15px;line-height:1.75;color:#a1a1aa;margin:0 0 34px;">
                Your message matters to us. We'll review your enquiry and will be in touch shortly.
              </p>

              <!-- QUOTE BLOCK -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation" style="margin-bottom:38px;">
                <tr>
                  <td style="border-left:2px solid #52525b;padding:16px 22px;background-color:#121214;border-radius:0 6px 6px 0;">
                    <p style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:15px;line-height:1.6;color:#e4e4e7;margin:0;">
                      &ldquo;Good things begin with meaningful conversations.&rdquo;
                    </p>
                  </td>
                </tr>
              </table>

              <!-- SIGNATURE -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-top:1px solid #1a1a1d;padding-top:28px;">
                <tr>
                  <td>
                    <p style="font-size:13px;color:#71717a;margin:0 0 8px;">
                      Best regards,
                    </p>
                    <div style="font-size:15px;font-weight:600;color:#f4f4f5;letter-spacing:0.2px;margin-bottom:4px;">
                      Subhadip Samanta
                    </div>
                    <div style="font-size:12px;color:#71717a;letter-spacing:0.5px;">
                      Founder &mdash; Alpha Labs
                    </div>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding:26px 44px;background-color:#09090a;border-top:1px solid #1a1a1d;">
              <p style="font-size:11px;font-weight:500;color:#71717a;letter-spacing:1.5px;margin:0 0 8px;">
                ALPHA LABS &copy; 2026
              </p>
              <p style="font-size:11px;line-height:1.6;color:#52525b;margin:0;">
                This is an automated confirmation email. Please reply directly to this message if you need to share anything further.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
  `;
}

export async function POST(request: Request) {
  try {
    // Check server configuration
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASSWORD ||
      !process.env.CONTACT_EMAIL
    ) {
      console.error("SMTP environment variables are missing.");

      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const { senderName, senderEmail, message } = body;

    // Validate input
    if (
      typeof senderName !== "string" ||
      typeof senderEmail !== "string" ||
      typeof message !== "string" ||
      !senderName.trim() ||
      !senderEmail.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const name = senderName.trim();
    const visitorEmail = senderEmail.trim();
    const visitorMessage = message.trim();

    if (
      name.length > 100 ||
      visitorEmail.length > 254 ||
      visitorMessage.length > 5000
    ) {
      return NextResponse.json(
        { error: "Input exceeds the allowed length." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(visitorEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 1. Send enquiry notification to Alpha Labs
    await transporter.sendMail({
      from: `"Alpha Labs Portfolio" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: visitorEmail,
      subject: `New Portfolio Enquiry from ${name.replace(/[\r\n]/g, " ")}`,
      text: `
New message received through Alpha Labs Portfolio.

Name: ${name}
Email: ${visitorEmail}

Message:
${visitorMessage}
      `,
    });

    // 2. Send automatic thank-you email to visitor
    try {
      await transporter.sendMail({
        from: `"Alpha Labs" <${process.env.SMTP_USER}>`,
        to: visitorEmail,
        replyTo: process.env.SMTP_USER,
        subject: "Thank you for reaching out | Alpha Labs",
        text: `
Hi ${name},

Thank you for reaching out to Alpha Labs!

We've successfully received your message.
We appreciate your interest and will be in touch shortly.

Best regards,
Subhadip Samanta
Founder / Alpha Labs
        `,
        html: thankYouEmail(name),
      });
    } catch (autoReplyError) {
      // The original enquiry has already been delivered.
      console.error("Thank-you email delivery failed:", autoReplyError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully!",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        error: "Unable to send your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
