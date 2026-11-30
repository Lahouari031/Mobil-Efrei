
const nodemailer = require('nodemailer');

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
const useSmtp = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const transport = useSmtp
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : nodemailer.createTransport({ jsonTransport: true }); 

async function sendMail({ to, subject, text }) {
  await transport.sendMail({ from: MAIL_FROM || SMTP_USER || "Mobil'Efrei <no-reply@mobilefrei.test>", to, subject, text });
  if (!useSmtp) {
    console.log(`\n┌─ 📧 Email to ${to}\n│  ${subject}\n│  ${text}\n└──────────────────────────────\n`);
  }
}

const canDeliverCodes = () => useSmtp || process.env.NODE_ENV === 'development';

module.exports = { sendMail, canDeliverCodes };
