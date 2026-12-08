
// Node.js Express backend for OTP generation and verification (production-ready)
const express = require('express');
const nodemailer = require('nodemailer');
const mongoose = require('mongoose');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const { google } = require('googleapis');
const Otp = require('./models/Otp');
const twilio = require('twilio');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('Missing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY) environment variables');
}
const supabase = createClient(SUPABASE_URL || '', SUPABASE_SERVICE_ROLE_KEY || '');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/civicpulse', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const CLIENT_ID = process.env.GOOGLE_OAUTH_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_OAUTH_REDIRECT_URI || 'https://developers.google.com/oauthplayground';
const REFRESH_TOKEN = process.env.GOOGLE_OAUTH_REFRESH_TOKEN;
const GMAIL_USER = process.env.GMAIL_USER;

const oAuth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);
if (REFRESH_TOKEN) {
  oAuth2Client.setCredentials({ refresh_token: REFRESH_TOKEN });
}

let transporter;
async function createTransporter() {
  try {
    const accessToken = await oAuth2Client.getAccessToken();
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: GMAIL_USER,
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        refreshToken: REFRESH_TOKEN,
        accessToken: accessToken.token,
      },
    });
  } catch (error) {
    console.error('Failed to create transporter', error);
  }
}

// Configure Twilio for SMS OTP (credentials from environment only)
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_WHATSAPP_NUMBER = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';
const TWILIO_CONTENT_SID = process.env.TWILIO_CONTENT_SID;
const twilioClient =
  TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN
    ? require('twilio')(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
    : null;


app.post('/api/request-otp', async (req, res) => {
  const { email, phone } = req.body;

  if (!email && !phone) return res.status(400).json({ error: 'Email or phone required' });

  // Check user existence via Supabase for email
  if (email) {
    const { data: userData, error: userError } = await supabase.auth.admin.getUserByEmail(email);
    if (userError || !userData) {
      return res.status(404).json({ error: 'User not found' });
    }
  }

  // For phone, simplified check
  if (phone) {
    const user = await Otp.findOne({ identifier: phone }); // Simplified check
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
  }

  // Generate OTP
  const otp = (Math.floor(100000 + Math.random() * 900000)).toString();
  const expires = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

  // Store OTP in DB
  const identifier = email || phone;
  await Otp.findOneAndDelete({ identifier }); // Remove previous OTPs
  await Otp.create({ identifier, otp, expires });

  if (email) {
    try {
      if (!transporter) {
        transporter = await createTransporter();
      }
      if (!transporter) {
        return res.status(500).json({ error: 'Email transporter not configured' });
      }
      await transporter.sendMail({
        from: GMAIL_USER,
        to: email,
        subject: 'Your OTP Code',
        text: `Your OTP code is: ${otp}`,
      });
      res.json({ success: true });
    } catch (err) {
      console.error('OTP send error:', err);
      res.status(500).json({ error: 'Failed to send OTP', details: err.message });
    }
  } else if (phone) {
    try {
      if (!twilioClient || !TWILIO_CONTENT_SID) {
        return res.status(500).json({ error: 'Twilio is not configured' });
      }
      // Send OTP via WhatsApp using Twilio template
      const message = await twilioClient.messages.create({
        from: TWILIO_WHATSAPP_NUMBER,
        contentSid: TWILIO_CONTENT_SID,
        contentVariables: JSON.stringify({ '1': otp }),
        to: `whatsapp:${phone.startsWith('+') ? phone : '+91' + phone}`,
      });
      res.json({ success: true, message: 'OTP sent to WhatsApp.', sid: message.sid });
    } catch (err) {
      console.error('Twilio WhatsApp OTP send error:', err);
      res.status(500).json({ error: 'Failed to send OTP via WhatsApp', details: err.message });
    }
  }
});


// Verify OTP endpoint (production-ready)
app.post('/api/verify-otp', async (req, res) => {
  const { identifier, otp } = req.body; // identifier: email or phone
  const record = await Otp.findOne({ identifier, otp });
  if (!record || record.expires < new Date()) {
    return res.status(400).json({ error: 'Invalid or expired OTP' });
  }
  // OTP is valid, allow password reset
  await Otp.deleteOne({ _id: record._id });
  res.json({ success: true });
});


app.listen(4000, () => console.log('OTP server running on port 4000'));
