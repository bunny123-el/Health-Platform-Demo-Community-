import { useState } from 'react';
import { PageHeader } from './PageHeader';
import { Save, RotateCcw } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export function StudentRegistration({ onNavigate }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: 'other',
    dob: '',
    grade: '',
    rollNumber: '',
    bloodGroup: '',
    schoolId: '',
    schoolName: '',
    parentName: '',
    parentPhone: '',
    address: '',
    emergencyContact: {
      name: '',
      phone: ''
    },
    medicalNotes: '',
    tags: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Convert form data to match API schema
      const studentData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        gender: formData.gender,
        dob: formData.dob ? new Date(formData.dob) : null,
        grade: formData.grade,
        rollNumber: formData.rollNumber,
        bloodGroup: formData.bloodGroup,
        schoolId: formData.schoolId,
        schoolName: formData.schoolName,
        parentName: formData.parentName,
        parentPhone: formData.parentPhone,
        address: formData.address,
        emergencyContact: {
          name: formData.emergencyContact.name,
          phone: formData.emergencyContact.phone
        },
        medicalNotes: formData.medicalNotes,
        tags: formData.tags.filter(tag => tag.trim())
      };

      const response = await fetch(`${API_BASE}/api/students`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData),
      });

      if (!response.ok) {
        throw new Error(`Failed to register student: ${response.status}`);
      }

      const result = await response.json();
      alert('Student registered successfully!');
      onNavigate('school_roster');
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      gender: 'other',
      dob: '',
      grade: '',
      rollNumber: '',
      bloodGroup: '',
      schoolId: '',
      schoolName: '',
      parentName: '',
      parentPhone: '',
      address: '',
      emergencyContact: {
        name: '',
        phone: ''
      },
      medicalNotes: '',
      tags: []
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Student Registration"
        subtitle="Add a new student to the school roster"
        onBack={() => onNavigate('school_roster')}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 mb-2">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter first name"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter last name"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-gray-700 mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-gray-700 mb-2">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="other">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Class/Grade */}
            <div>
              <label className="block text-gray-700 mb-2">Class / Grade</label>
              <input
                type="text"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 3, 4A"
              />
            </div>

            {/* Roll Number */}
            <div>
              <label className="block text-gray-700 mb-2">Roll Number</label>
              <input
                type="text"
                value={formData.rollNumber}
                onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter roll number"
              />
            </div>

            {/* Parent/Guardian Name */}
            <div>
              <label className="block text-gray-700 mb-2">Parent / Guardian Name</label>
              <input
                type="text"
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter parent's name"
              />
            </div>

            {/* Parent Phone */}
            <div>
              <label className="block text-gray-700 mb-2">Parent Phone</label>
              <input
                type="tel"
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+91 XXXXXXXXXX"
              />
            </div>

            {/* Blood Group */}
            <div>
              <label className="block text-gray-700 mb-2">Blood Group</label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Address</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Enter full address"
              />
            </div>

            {/* Medical Notes */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Medical Notes</label>
              <textarea
                value={formData.medicalNotes}
                onChange={(e) => setFormData({ ...formData, medicalNotes: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
                placeholder="Any allergies, chronic conditions, or special health needs"
              />
            </div>

            {/* Emergency Contact */}
            <div>
              <label className="block text-gray-700 mb-2">Emergency Contact Name</label>
              <input
                type="text"
                value={formData.emergencyContact.name}
                onChange={(e) => setFormData({
                  ...formData,
                  emergencyContact: { ...formData.emergencyContact, name: e.target.value }
                })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Emergency contact name"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Emergency Contact Phone</label>
              <input
                type="tel"
                value={formData.emergencyContact.phone}
                onChange={(e) => setFormData({
                  ...formData,
                  emergencyContact: { ...formData.emergencyContact, phone: e.target.value }
                })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Emergency contact phone"
              />
            </div>

            {/* Immunization Upload */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Immunization Records</label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-gray-500 text-sm mt-1">Upload PDF or image file</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            {error && (
              <div className="flex-1 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg">
                Error: {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors flex items-center"
            >
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Student'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 disabled:bg-gray-100 transition-colors flex items-center"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
