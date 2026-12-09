// Express backend for contact form
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

function createContactTransporter() {
  const user = process.env.CONTACT_MAIL_USER;
  const pass = process.env.CONTACT_MAIL_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  });
}

router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;
  const mailUser = process.env.CONTACT_MAIL_USER;
  const mailTo = process.env.CONTACT_MAIL_TO || mailUser;
  const transporter = createContactTransporter();

  if (!transporter || !mailUser || !mailTo) {
    return res.status(500).json({
      error: 'Contact email service is not configured.',
    });
  }

  try {
    await transporter.sendMail({
      from: mailUser,
      to: mailTo,
      replyTo: email,
      subject: `[CivicPulse Contact] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
