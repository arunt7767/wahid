import nodemailer from 'nodemailer';

export async function sendInterestEmails(data: {
  name: string;
  email: string;
  item: string;
  note?: string;
}) {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASS;
  const founderEmail = process.env.FOUNDER_EMAIL;

  if (!gmailUser || !gmailPass || !founderEmail) {
    throw new Error('Missing GMAIL_USER, GMAIL_APP_PASS, or FOUNDER_EMAIL environment variables.');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: gmailUser, pass: gmailPass }
  });

  const timestamp = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dubai' });

  // Confirmation to the interested person
  await transporter.sendMail({
    from: `WĀHID <${gmailUser}>`,
    to: data.email,
    subject: 'مكانك محفوظ في WĀHID',
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; padding: 48px 32px; background: #0A0A0A; color: #FAFAFA;">
        <p style="color: #C9A84C; font-size: 24px; text-align: center;">◆</p>
        <h1 style="font-size: 28px; font-weight: 400; text-align: center; margin-bottom: 32px;">Dear ${data.name},</h1>
        <p style="font-size: 16px; line-height: 1.8; color: #AAAAAA;">
          Thank you for your interest in WĀHID. We are still in our founding phase — a deliberate, quiet period before we open our doors to the world.
        </p>
        <p style="font-size: 16px; line-height: 1.8; color: #AAAAAA; margin-top: 16px;">
          We do not send newsletters. We do not send noise. When WĀHID is ready, you will receive one personal message. That is our promise.
        </p>
        ${data.item ? `<p style="font-size: 16px; line-height: 1.8; color: #C9A84C; margin-top: 16px;">You expressed interest in: <em>${data.item}</em>. We have noted it.</p>` : ''}
        <p style="font-size: 16px; line-height: 1.8; color: #AAAAAA; margin-top: 24px;">Until then — there is only one.</p>
        <p style="color: #C9A84C; font-size: 20px; text-align: center; margin-top: 40px;">◆ WĀHID · وَاحِد</p>
      </div>
    `
  });

  // Notification to you
  await transporter.sendMail({
    from: `WĀHID Interest <${gmailUser}>`,
    to: founderEmail,
    subject: `New interest: ${data.name} — WĀHID`,
    html: `
      <div style="font-family: monospace; padding: 24px; background: #111; color: #eee;">
        <h2 style="color: #C9A84C;">New WĀHID Interest Signal</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Item of Interest:</strong> ${data.item || 'Not specified'}</p>
        <p><strong>Note:</strong> ${data.note || 'None'}</p>
        <p><strong>Timestamp (Dubai):</strong> ${timestamp}</p>
      </div>
    `
  });
}
