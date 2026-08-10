'use strict';

const express = require('express');
const mongoose = require('mongoose');
const { triage, summarizeVisit } = require('./ai');

// Student schema & model
const studentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' },
    dob: { type: Date },
    grade: { type: String, trim: true },
    rollNumber: { type: String, trim: true },
    bloodGroup: { type: String, trim: true },
    schoolId: { type: String, trim: true },
    schoolName: { type: String, trim: true },
    parentName: { type: String, trim: true },
    parentPhone: { type: String, trim: true },
    address: { type: String, trim: true },
    emergencyContact: {
      name: { type: String, trim: true },
      phone: { type: String, trim: true },
    },
    medicalNotes: { type: String, trim: true },
    tags: [{ type: String, trim: true }],
    // Medical Records Fields
    bloodType: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', ''], default: '' },
    allergies: [{ type: String, trim: true }],
    chronicConditions: [{ type: String, trim: true }],
    currentMedications: [{
      name: { type: String, trim: true },
      dosage: { type: String, trim: true },
      frequency: { type: String, trim: true },
      prescribedBy: { type: String, trim: true },
      startDate: { type: Date }
    }],
    emergencyContacts: [{
      name: { type: String, trim: true },
      relationship: { type: String, trim: true },
      phone: { type: String, trim: true },
      isPrimary: { type: Boolean, default: false }
    }],
    familyMedicalHistory: { type: String, trim: true },
    growthRecords: [{
      date: { type: Date, required: true },
      heightCm: { type: Number },
      weightKg: { type: Number },
      bmi: { type: Number },
      recordedBy: { type: String, trim: true }
    }],
    insuranceInfo: {
      provider: { type: String, trim: true },
      policyNumber: { type: String, trim: true },
      validUntil: { type: Date }
    },
  },
  { timestamps: true }
);
studentSchema.index({ lastName: 1, firstName: 1 });

// Patient schema & model
const patientSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' },
    dob: { type: Date },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    address: { type: String, trim: true },
    conditions: [{ type: String, trim: true }],
    medications: [{ type: String, trim: true }],
    allergies: [{ type: String, trim: true }],
    doctorId: { type: String, trim: true },
    notes: { type: String, trim: true },
    lastVisitDate: { type: Date },
  },
  { timestamps: true }
);
patientSchema.index({ lastName: 1, firstName: 1 });
patientSchema.index({ doctorId: 1 });

const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);
const Patient = mongoose.models.Patient || mongoose.model('Patient', patientSchema);

// Screening schema & model
const screeningSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    screeningDate: { type: Date, required: true },
    heightCm: { type: Number },
    weightKg: { type: Number },
    bmi: { type: Number },
    visionLeft: { type: String },
    visionRight: { type: String },
    dentalFindings: { type: String },
    hearingTest: { type: String },
    skinCheck: { type: String },
    notes: { type: String },
    campId: { type: mongoose.Schema.Types.ObjectId, ref: 'ScreeningCamp' },
    conductedBy: { type: String },
    riskLevel: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
  },
  { timestamps: true }
);

// Screening Camp schema & model
const screeningCampSchema = new mongoose.Schema(
  {
    campName: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    classTarget: { type: String, trim: true },
    assignedStaff: [{ type: String, trim: true }],
    notes: { type: String, trim: true },
    status: { type: String, enum: ['planned', 'active', 'completed'], default: 'planned' },
    schoolId: { type: String, trim: true },
  },
  { timestamps: true }
);

const Screening = mongoose.models.Screening || mongoose.model('Screening', screeningSchema);
const ScreeningCamp = mongoose.models.ScreeningCamp || mongoose.model('ScreeningCamp', screeningCampSchema);

// Appointment schema & model
const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    doctorId: { type: String, required: true, trim: true },
    consultType: { type: String, required: true, trim: true },
    appointmentDate: { type: Date, required: true },
    appointmentTime: { type: String, required: true, trim: true },
    reason: { type: String, trim: true },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
    notes: { type: String, trim: true },
    patientName: { type: String, trim: true }, // For quick display
    patientAge: { type: String, trim: true }, // For quick display
    patientEmail: { type: String, trim: true }, // For prescription email
    patientPhone: { type: String, trim: true }, // For WhatsApp calls
    studentGrade: { type: String, trim: true }, // For school filtering
    studentRollNumber: { type: String, trim: true }, // For student identification
    // Hospital approval fields
    hospitalApprovalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    hospitalReviewedBy: { type: String, trim: true },
    hospitalReviewedAt: { type: Date },
    hospitalNotes: { type: String, trim: true },
    rejectionReason: { type: String, trim: true }
  },
  { timestamps: true }
);

const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);

// Prescription schema & model
const prescriptionSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctorId: { type: String, required: true, trim: true },
    diagnosis: { type: String, trim: true },
    medicines: [{
      name: { type: String, required: true, trim: true },
      dose: { type: String, trim: true },
      frequency: { type: String, trim: true },
      duration: { type: String, trim: true },
      notes: { type: String, trim: true }
    }],
    dietAdvice: { type: String, trim: true },
    followupDays: { type: Number },
    status: { type: String, enum: ['active', 'completed'], default: 'active' },
  },
  { timestamps: true }
);

const Prescription = mongoose.models.Prescription || mongoose.model('Prescription', prescriptionSchema);

// Vaccination schema & model
const vaccinationSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    vaccineName: { type: String, required: true, trim: true },
    doseNumber: { type: Number, required: true },
    dateAdministered: { type: Date, required: true },
    dueDate: { type: Date },
    nextDueDate: { type: Date },
    status: { type: String, enum: ['complete', 'due', 'overdue'], default: 'complete' },
    administeredBy: { type: String, trim: true },
    batchNumber: { type: String, trim: true },
    location: { type: String, trim: true },
    notes: { type: String, trim: true },
    sideEffects: { type: String, trim: true }
  },
  { timestamps: true }
);
vaccinationSchema.index({ studentId: 1, vaccineName: 1 });

const Vaccination = mongoose.models.Vaccination || mongoose.model('Vaccination', vaccinationSchema);

// Incident schema & model
const incidentSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    studentName: { type: String, trim: true }, // For quick display
    incidentType: { type: String, required: true, enum: ['injury', 'illness', 'accident', 'other'], trim: true },
    severity: { type: String, required: true, enum: ['minor', 'moderate', 'severe'], default: 'minor' },
    description: { type: String, required: true, trim: true },
    dateTime: { type: Date, required: true },
    location: { type: String, trim: true },
    witnessedBy: { type: String, trim: true },
    treatmentGiven: { type: String, trim: true },
    photoUrl: { type: String, trim: true },
    parentNotified: { type: Boolean, default: false },
    notificationMethod: { type: String, trim: true },
    parentNotifiedAt: { type: Date },
    followUpRequired: { type: Boolean, default: false },
    followUpNotes: { type: String, trim: true },
    status: { type: String, enum: ['reported', 'under_review', 'resolved'], default: 'reported' },
    reportedBy: { type: String, trim: true },
    resolvedAt: { type: Date }
  },
  { timestamps: true }
);
incidentSchema.index({ studentId: 1, dateTime: -1 });

const Incident = mongoose.models.Incident || mongoose.model('Incident', incidentSchema);

function buildCrudRouter(Model, options = {}) {
  const router = express.Router();

  // List with optional filters: q (name), grade, schoolId, doctorId
  router.get('/', async (req, res) => {
    try {
      const { q, grade, schoolId, doctorId, limit = 100, page = 1 } = req.query;
      const filter = {};
      if (q) {
        const regex = new RegExp(String(q), 'i');
        filter.$or = [{ firstName: regex }, { lastName: regex }];
      }
      if (grade) filter.grade = grade;
      if (schoolId) filter.schoolId = schoolId;
      if (doctorId) filter.doctorId = doctorId;

      const lim = Math.min(Number(limit) || 100, 500);
      const skip = (Math.max(Number(page) || 1, 1) - 1) * lim;

      const [items, total] = await Promise.all([
        Model.find(filter).sort({ createdAt: -1 }).skip(skip).limit(lim).lean(),
        Model.countDocuments(filter),
      ]);

      res.json({ items, total, page: Number(page) || 1, limit: lim });
    } catch (err) {
      console.error('List error', err);
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Get by id
  router.get('/:id', async (req, res) => {
    try {
      const item = await Model.findById(req.params.id).lean();
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    } catch (err) {
      console.error('Get error', err);
      res.status(400).json({ message: 'Invalid id' });
    }
  });

  // Create
  router.post('/', async (req, res) => {
    try {
      const created = await Model.create(req.body);
      res.status(201).json(created);
    } catch (err) {
      console.error('Create error', err);
      if (err.name === 'ValidationError') {
        return res.status(400).json({ message: 'Validation error', details: err.errors });
      }
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Update
  router.patch('/:id', async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) return res.status(404).json({ message: 'Not found' });
      res.json(updated);
    } catch (err) {
      console.error('Update error', err);
      if (err.name === 'ValidationError') {
        return res.status(400).json({ message: 'Validation error', details: err.errors });
      }
      res.status(400).json({ message: 'Invalid request' });
    }
  });

  // Delete
  router.delete('/:id', async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ message: 'Not found' });
      res.json({ success: true });
    } catch (err) {
      console.error('Delete error', err);
      res.status(400).json({ message: 'Invalid id' });
    }
  });

  return router;
}

function registerApi(app) {
  const api = express.Router();
  api.use('/students', buildCrudRouter(Student));
  api.use('/patients', buildCrudRouter(Patient));
  api.use('/screenings', buildCrudRouter(Screening));
  api.use('/screening-camps', buildCrudRouter(ScreeningCamp));
  api.use('/appointments', buildCrudRouter(Appointment));
  api.use('/prescriptions', buildCrudRouter(Prescription));
  api.use('/vaccinations', buildCrudRouter(Vaccination));
  api.use('/incidents', buildCrudRouter(Incident));

  // ---- AI endpoints (demo) ----
  const aiRate = new Map(); // ip -> { count, resetAt }
  function aiRateLimit(req, res, next) {
    const ip = req.headers['x-forwarded-for']?.toString().split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const windowMs = 60_000;
    const max = Number(process.env.AI_RATE_LIMIT_PER_MINUTE || 20);
    const entry = aiRate.get(ip);
    if (!entry || entry.resetAt <= now) {
      aiRate.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (entry.count >= max) {
      return res.status(429).json({ message: 'Too many AI requests. Try again in a minute.' });
    }
    entry.count += 1;
    return next();
  }

  api.post('/ai/triage', aiRateLimit, async (req, res) => {
    try {
      const { symptoms, age, sex, duration, medicalHistory } = req.body || {};
      if (!symptoms || String(symptoms).trim().length < 3) {
        return res.status(400).json({ message: 'symptoms is required' });
      }
      const result = await triage({ symptoms, age, sex, duration, medicalHistory });
      res.json(result);
    } catch (err) {
      console.error('AI triage error', err);
      res.status(err.status || 500).json({ message: err.message || 'AI error' });
    }
  });

  api.post('/ai/summarize', aiRateLimit, async (req, res) => {
    try {
      const { notes, patientContext } = req.body || {};
      if (!notes || String(notes).trim().length < 3) {
        return res.status(400).json({ message: 'notes is required' });
      }
      const result = await summarizeVisit({ notes, patientContext });
      res.json(result);
    } catch (err) {
      console.error('AI summarize error', err);
      res.status(err.status || 500).json({ message: err.message || 'AI error' });
    }
  });

  // Simple stats endpoint (optional)
  api.get('/stats/summary', async (req, res) => {
    try {
      const [studentCount, patientCount] = await Promise.all([
        Student.countDocuments(),
        Patient.countDocuments(),
      ]);
      res.json({ studentCount, patientCount });
    } catch (err) {
      console.error('Stats error', err);
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Hospital approval endpoints
  api.post('/appointments/:id/hospital-approve', async (req, res) => {
    try {
      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        {
          hospitalApprovalStatus: 'approved',
          hospitalReviewedBy: req.body.reviewedBy,
          hospitalReviewedAt: new Date(),
          hospitalNotes: req.body.notes
        },
        { new: true }
      );

      if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

      res.json({ message: 'Appointment approved', appointment });
    } catch (err) {
      console.error('Approval error', err);
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  });

  api.post('/appointments/:id/hospital-reject', async (req, res) => {
    try {
      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        {
          hospitalApprovalStatus: 'rejected',
          hospitalReviewedBy: req.body.reviewedBy,
          hospitalReviewedAt: new Date(),
          rejectionReason: req.body.reason,
          hospitalNotes: req.body.notes
        },
        { new: true }
      );

      if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

      res.json({ message: 'Appointment rejected', appointment });
    } catch (err) {
      console.error('Rejection error', err);
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  });

  // Analytics endpoints
  api.get('/analytics/overview', async (req, res) => {
    try {
      const [studentCount, appointmentCount, vaccinationCount, incidentCount] = await Promise.all([
        Student.countDocuments(),
        Appointment.countDocuments(),
        Vaccination.countDocuments(),
        Incident.countDocuments(),
      ]);

      // Appointments this month
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);
      const appointmentsThisMonth = await Appointment.countDocuments({
        appointmentDate: { $gte: startOfMonth }
      });

      res.json({
        studentCount,
        appointmentCount,
        appointmentsThisMonth,
        vaccinationCount,
        incidentCount
      });
    } catch (err) {
      console.error('Analytics error', err);
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Vaccination compliance stats
  api.get('/analytics/vaccinations', async (req, res) => {
    try {
      const vaccinationStats = await Vaccination.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]);
      res.json(vaccinationStats);
    } catch (err) {
      console.error('Vaccination stats error', err);
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Incident stats
  api.get('/analytics/incidents', async (req, res) => {
    try {
      const incidentStats = await Incident.aggregate([
        {
          $group: {
            _id: '$incidentType',
            count: { $sum: 1 }
          }
        }
      ]);
      res.json(incidentStats);
    } catch (err) {
      console.error('Incident stats error', err);
      res.status(500).json({ message: 'Server error' });
    }
  });

  app.use('/api', api);
}

module.exports = { registerApi, Student, Patient, Screening, ScreeningCamp, Appointment, Prescription, Vaccination, Incident };
