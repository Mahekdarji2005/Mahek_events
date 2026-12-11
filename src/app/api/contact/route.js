import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map();

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const clientIp = forwardedFor.split(',')[0].trim() || 'unknown';

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a few minutes before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const subject = String(body.subject ?? '').trim();
    const message = String(body.message ?? '').trim();
    const honeypot = String(body.website ?? '').trim();

    // Silent drop for bots filling the hidden honeypot field
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Please fill in your name, email address, and message.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 160 || phone.length > 30 || subject.length > 150 || message.length > 3000) {
      return NextResponse.json(
        { success: false, error: 'One or more fields exceed the maximum allowed length.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Mahek Event Contact <onboarding@resend.dev>';
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    if (!apiKey || !receiverEmail) {
      return NextResponse.json(
        { success: false, error: 'Email service is not configured on the server.' },
        { status: 500 }
      );
    }

    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    });

    const displaySubject = subject || 'General Inquiry';
    const resend = new Resend(apiKey);

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;color:#1e293b;">
        <div style="background:linear-gradient(135deg,#0f766e,#14b8a6);padding:24px 28px;color:#ffffff;">
          <h1 style="margin:0;font-size:20px;font-weight:700;">New Contact Form Submission</h1>
          <p style="margin:6px 0 0;font-size:13px;opacity:0.9;">Mahek Events Website</p>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
            <tr>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;width:32%;">Name</td>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;">Email</td>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;">${escapeHtml(email)}</td>
            </tr>
            ${phone ? `
            <tr>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;">Phone</td>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;">${escapeHtml(phone)}</td>
            </tr>` : ''}
            <tr>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;">Subject</td>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;">${escapeHtml(displaySubject)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;">Submitted</td>
              <td style="padding:10px 12px;border:1px solid #e2e8f0;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>

          <div style="background:#f8fafc;border-left:4px solid #0f766e;border-radius:6px;padding:16px 18px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#0f766e;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.65;white-space:pre-wrap;color:#334155;">${escapeHtml(message)}</p>
          </div>
        </div>
        <div style="padding:14px 28px;background:#f1f5f9;font-size:12px;color:#64748b;text-align:center;">
          This email was sent from the Mahek Events website contact form.
        </div>
      </div>
    `;

    const text = [
      'New Contact Form Submission',
      '===========================',
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Subject: ${displaySubject}`,
      `Submitted: ${submittedAt}`,
      '',
      'Message:',
      message,
      '',
      '---',
      'Sent from the Mahek Events website contact form.',
    ]
      .filter((line) => line !== null)
      .join('\n');

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [receiverEmail],
      replyTo: email,
      subject: `[Contact] ${displaySubject} - ${name}`,
      html,
      text,
    });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to send message.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error('Contact email error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to send message.' },
      { status: 500 }
    );
  }
}
