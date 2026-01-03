require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const { registerApi } = require('./api');

const nodemailer = require('nodemailer');
const multer = require('multer');

const app = express();

// Configure Multer for memory storage (files kept in RAM)
const upload = multer({ storage: multer.memoryStorage() });

// Email Transporter Setup
let transporter;

async function createTransporter() {
  if (transporter) return transporter;

  // Check for Gmail credentials
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    console.log('📧 Initializing Gmail Transporter...');
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
    console.log('✅ Gmail Transporter Ready');
  } else if (process.env.SMTP_HOST) {
    // Use custom SMTP if provided
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    // Fallback to Ethereal (Fake SMTP) for testing
    console.log('⚠️ No Gmail credentials found (GMAIL_USER, GMAIL_APP_PASSWORD)');
    console.log('   Falling back to Ethereal Email for testing...');
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    console.log('✨ Ethereal Email initialized');
    console.log('   User:', testAccount.user);
    console.log('   Pass:', testAccount.pass);
  }
  return transporter;
}

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',').map((s) => s.trim()) || ['http://localhost:5173'],
    credentials: true,
  })
);

// Health check
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({ 
    status: 'ok', 
    env: process.env.NODE_ENV || 'development',
    database: dbStatus
  });
});

// Email sending endpoint
app.post('/api/send-prescription-email', upload.single('pdf'), async (req, res) => {
  try {
    const { email, prescriptionId, patientName, doctorName } = req.body;
    const medicines = req.body.medicines ? JSON.parse(req.body.medicines) : [];
    
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const mailTransport = await createTransporter();

    const mailOptions = {
      from: '"Health Platform" <no-reply@healthplatform.com>',
      to: email,
      subject: `New Prescription from ${doctorName || 'your Doctor'}`,
      text: `Dear ${patientName || 'Patient'},\n\nPlease find attached your prescription from ${doctorName}.\n\nStay healthy!\nHealth Platform Team`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>Medical Prescription</h2>
          <p>Dear <strong>${patientName || 'Patient'}</strong>,</p>
          <p>Please find attached your prescription from <strong>${doctorName}</strong>.</p>
          <hr />
          <p style="font-size: 12px; color: #777;">This is an automated message. Please do not reply.</p>
        </div>
      `,
      attachments: []
    };

    // Attach PDF if provided
    if (req.file) {
      mailOptions.attachments.push({
        filename: `Prescription_${prescriptionId || 'New'}.pdf`,
        content: req.file.buffer,
        contentType: 'application/pdf'
      });
    }

    const info = await mailTransport.sendMail(mailOptions);

    console.log('📧 Email sent:', info.messageId);
    // Preview only available when using Ethereal account
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('🔗 Preview URL:', previewUrl);
    }

    res.json({ 
      message: 'Prescription email sent successfully',
      previewUrl: previewUrl || null
    });
  } catch (err) {
    console.error('Email sending error', err);
    res.status(500).json({ message: 'Failed to send email' });
  }
});

// Register REST APIs for students and patients
registerApi(app);

// Mongo connection
async function connectDB() {
  try {
    const db = process.env.DATABASE.replace('<PASSWORD>', process.env.DATABASE_PASSWORD);
    mongoose.set('strictQuery', true);
    await mongoose.connect(db, {
      // options can be added here if needed
    });
    console.log('Connected to local MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

const port = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});
