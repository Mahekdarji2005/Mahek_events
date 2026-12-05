import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

const FALLBACK_RECIPIENT = 'mahekeventsss@gmail.com';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      mobile,
      email,
      city,
      eventAddress,
      eventType,
      eventDate,
      preferredTime,
      guests,
      indoorOutdoor,
      venueType,
      theme,
      selectedServices,
      budget,
      specialRequirements,
    } = body;

    if (!fullName || !mobile || !email || !city || !eventAddress || !eventDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required booking fields.' },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER || FALLBACK_RECIPIENT;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpPass) {
      return NextResponse.json(
        { success: false, error: 'SMTP_PASS environment variable is not configured.' },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const servicesText = Array.isArray(selectedServices) && selectedServices.length
      ? selectedServices.join(', ')
      : 'None';

    const rows = [
      ['Full Name', fullName],
      ['Mobile Number', mobile],
      ['Email Address', email],
      ['City', city],
      ['Event Address', eventAddress],
      ['Event Type', eventType],
      ['Event Date', eventDate],
      ['Preferred Time', preferredTime],
      ['Number of Guests', guests],
      ['Indoor / Outdoor', indoorOutdoor],
      ['Venue Type', venueType],
      ['Preferred Theme', theme || 'Not specified'],
      ['Selected Services', servicesText],
      ['Approximate Budget (INR)', budget ? `₹${Number(budget).toLocaleString('en-IN')}` : 'Not specified'],
      ['Special Requirements', specialRequirements || 'None'],
    ];

    const htmlRows = rows
      .map(
        ([label, value]) => `
          <tr>
            <td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;width:36%;">${escapeHtml(label)}</td>
            <td style="padding:8px 12px;border:1px solid #e2e8f0;">${escapeHtml(value)}</td>
          </tr>`
      )
      .join('');

    const textBody = rows.map(([label, value]) => `${label}: ${value}`).join('\n');

    await transporter.sendMail({
      from: `"Mahek Events Website" <${smtpUser}>`,
      to: FALLBACK_RECIPIENT,
      replyTo: email,
      subject: `New Event Booking Request: ${eventType} - ${fullName}`,
      text: textBody,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#1e293b;">
          <h2 style="color:#0f766e;margin-bottom:12px;">New Event Booking Request</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${htmlRows}
          </table>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Booking email error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send booking email.' },
      { status: 500 }
    );
  }
}
