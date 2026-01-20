'use strict';

const express = require('express');
const mongoose = require('mongoose');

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

  app.use('/api', api);
}

module.exports = { registerApi, Student, Patient, Screening, ScreeningCamp, Appointment, Prescription };
