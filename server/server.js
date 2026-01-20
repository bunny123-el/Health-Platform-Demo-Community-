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
    // Remove spaces from app password if present
    const appPassword = process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, '');
    console.log('   Gmail User:', process.env.GMAIL_USER);
    console.log('   App Password:', appPassword.substring(0, 4) + '****' + appPassword.substring(appPassword.length - 4));
    
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: appPassword,
      },
    });
    
    // Verify connection (non-blocking - will verify when sending email if this fails)
    try {
      await transporter.verify();
      console.log('✅ Gmail Transporter Ready and Verified');
    } catch (verifyErr) {
      console.warn('⚠️ Gmail verification failed during startup:', verifyErr.message);
      console.warn('   This is not critical - verification will be attempted when sending emails');
      console.warn('   Common causes:');
      console.warn('   1. App Password may be incorrect');
      console.warn('   2. 2-Step Verification may not be enabled');
      console.warn('   3. App Password may have been revoked');
      console.warn('   4. Network connectivity issues');
      console.warn('   Server will continue, but emails may fail to send');
      // Don't throw - let the server start, verification will happen when sending
    }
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
    const { email, prescriptionId, patientName, doctorName, diagnosis, medicines, dietAdvice, followupDays } = req.body;
    const medicinesList = medicines ? (typeof medicines === 'string' ? JSON.parse(medicines) : medicines) : [];
    
    console.log('📧 Received email request:');
    console.log('   To:', email);
    console.log('   PDF file received:', req.file ? 'Yes' : 'No');
    if (req.file) {
      console.log('   PDF filename:', req.file.originalname);
      console.log('   PDF size:', req.file.size, 'bytes');
      console.log('   PDF mimetype:', req.file.mimetype);
    }
    
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const mailTransport = await createTransporter();

    // Build medicines HTML
    let medicinesHtml = '';
    if (medicinesList && medicinesList.length > 0) {
      medicinesHtml = '<div style="margin: 20px 0;"><h3 style="color: #4285f4; margin-bottom: 10px;">Prescribed Medicines:</h3><ul style="list-style: none; padding: 0;">';
      medicinesList.forEach((med) => {
        medicinesHtml += `<li style="margin: 10px 0; padding: 10px; background: #f5f5f5; border-left: 3px solid #4285f4;">`;
        medicinesHtml += `<strong>${med.name || 'Medicine'}</strong>`;
        if (med.dose) medicinesHtml += ` - ${med.dose}`;
        if (med.frequency) medicinesHtml += ` (${med.frequency})`;
        if (med.duration) medicinesHtml += ` for ${med.duration}`;
        if (med.notes) medicinesHtml += `<br/><em style="color: #666; font-size: 0.9em;">Note: ${med.notes}</em>`;
        medicinesHtml += `</li>`;
      });
      medicinesHtml += '</ul></div>';
    }

    // Build diet advice HTML
    let dietAdviceHtml = '';
    if (dietAdvice && dietAdvice.trim()) {
      dietAdviceHtml = `<div style="margin: 20px 0;"><h3 style="color: #4285f4; margin-bottom: 10px;">Diet & Lifestyle Advice:</h3><p style="background: #f0f7ff; padding: 15px; border-left: 3px solid #4285f4;">${dietAdvice}</p></div>`;
    }

    // Build follow-up HTML
    let followupHtml = '';
    if (followupDays && followupDays.trim()) {
      followupHtml = `<div style="margin: 20px 0;"><p><strong>Follow-up:</strong> Please schedule a follow-up appointment in <strong>${followupDays} days</strong>.</p></div>`;
    }

    // Validate and use the email from request
    const recipientEmail = email.trim();
    if (!recipientEmail || !recipientEmail.includes('@')) {
      console.error('❌ Invalid email address:', recipientEmail);
      return res.status(400).json({ message: 'Invalid email address' });
    }
    
    console.log('📧 Preparing email:');
    console.log('   From:', process.env.GMAIL_USER || 'Health Platform');
    console.log('   To:', recipientEmail);
    console.log('   Subject:', `New Prescription from ${doctorName || 'your Doctor'}`);
    
    const mailOptions = {
      from: `"Health Platform" <${process.env.GMAIL_USER || 'no-reply@healthplatform.com'}>`,
      to: recipientEmail,
      subject: `New Prescription from ${doctorName || 'your Doctor'}`,
      text: `Dear ${patientName || 'Patient'},\n\nPlease find attached your prescription from ${doctorName}.\n\n${diagnosis ? `Diagnosis: ${diagnosis}\n\n` : ''}${medicinesList.length > 0 ? `Medicines:\n${medicinesList.map(m => `- ${m.name} ${m.dose || ''} ${m.frequency || ''} ${m.duration || ''}`).join('\n')}\n\n` : ''}${dietAdvice ? `Diet Advice: ${dietAdvice}\n\n` : ''}${followupDays ? `Follow-up: ${followupDays} days\n\n` : ''}Stay healthy!\nHealth Platform Team`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto;">
          <div style="background: #4285f4; color: white; padding: 20px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">Medical Prescription</h1>
          </div>
          <div style="padding: 20px; background: #fff;">
            <p>Dear <strong>${patientName || 'Patient'}</strong>,</p>
            <p>Please find attached your prescription from <strong>${doctorName || 'Doctor'}</strong>.</p>
            
            ${diagnosis ? `<div style="margin: 20px 0;"><h3 style="color: #4285f4; margin-bottom: 10px;">Diagnosis:</h3><p style="background: #fff3cd; padding: 15px; border-left: 3px solid #ffc107;">${diagnosis}</p></div>` : ''}
            
            ${medicinesHtml}
            
            ${dietAdviceHtml}
            
            ${followupHtml}
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
            <p style="font-size: 12px; color: #777; text-align: center;">This is an automated message. Please do not reply.</p>
            <p style="font-size: 12px; color: #777; text-align: center;">Health Platform Team</p>
          </div>
        </div>
      `,
      attachments: []
    };

    // Attach PDF if provided
    if (req.file) {
      console.log('📎 Attaching PDF to email...');
      mailOptions.attachments.push({
        filename: `Prescription_${prescriptionId || 'New'}.pdf`,
        content: req.file.buffer,
        contentType: req.file.mimetype || 'application/pdf'
      });
      console.log('✅ PDF attached successfully');
    } else {
      console.warn('⚠️ No PDF file received in request');
      console.warn('   Request files:', req.files);
      console.warn('   Request body keys:', Object.keys(req.body));
    }

    // Verify connection before sending (if not already verified)
    try {
      await mailTransport.verify();
      console.log('✅ Gmail connection verified');
    } catch (verifyErr) {
      console.warn('⚠️ Gmail verification failed before sending:', verifyErr.message);
      // Continue anyway - sometimes verification fails but sending works
    }

    const info = await mailTransport.sendMail(mailOptions);

    console.log('📧 Email sent successfully!');
    console.log('   Message ID:', info.messageId);
    console.log('   To:', recipientEmail);
    console.log('   From:', mailOptions.from);
    console.log('   Subject:', mailOptions.subject);
    console.log('   Attachments:', mailOptions.attachments.length);
    if (mailOptions.attachments.length > 0) {
      mailOptions.attachments.forEach((att, idx) => {
        console.log(`   Attachment ${idx + 1}:`, att.filename, `(${att.content ? att.content.length : 0} bytes)`);
      });
    }
    
    // Preview only available when using Ethereal account
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('🔗 Ethereal Preview URL:', previewUrl);
      console.log('   (This is only for testing - emails are not actually sent with Ethereal)');
    } else {
      console.log('✅ Email sent via Gmail - check inbox (and spam folder)');
      if (mailOptions.attachments.length > 0) {
        console.log('📎 PDF attachment included in email');
      }
    }

    res.json({ 
      message: 'Prescription email sent successfully',
      messageId: info.messageId,
      to: recipientEmail,
      previewUrl: previewUrl || null
    });
  } catch (err) {
    console.error('❌ Email sending error:', err.message);
    console.error('   Error code:', err.code);
    console.error('   Error command:', err.command);
    
    // Provide helpful error messages
    let errorMessage = 'Failed to send email';
    if (err.code === 'EAUTH') {
      errorMessage = 'Gmail authentication failed. Please check your App Password in .env file';
      console.error('   💡 Solution: Verify your Gmail App Password is correct');
      console.error('   💡 Make sure 2-Step Verification is enabled');
      console.error('   💡 Generate a new App Password at: https://myaccount.google.com/apppasswords');
    } else if (err.code === 'ECONNECTION' || err.code === 'ETIMEDOUT') {
      errorMessage = 'Connection to Gmail failed. Check your internet connection';
      console.error('   💡 Solution: Check your internet connection and try again');
    } else if (err.response) {
      console.error('   SMTP Response:', err.response);
      errorMessage = `SMTP error: ${err.response}`;
    }
    
    res.status(500).json({ 
      message: errorMessage,
      error: err.message,
      code: err.code
    });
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
