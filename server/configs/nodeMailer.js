import nodemailer from 'nodemailer';

// SMTP settings come from the environment, e.g. for Brevo:
// SMTP_HOST=smtp-relay.brevo.com, SMTP_PORT=587
const port = Number(process.env.SMTP_PORT) || 587;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail = async ({ to, subject, body }) => {
  if (!process.env.SMTP_HOST) {
    throw new Error('SMTP_HOST is not set; cannot send email');
  }
  return transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to,
    subject,
    html: body,
  });
};

export default sendEmail;
