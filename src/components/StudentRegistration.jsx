import { useState } from 'react';
import { API_BASE } from '../utils/api';
import { PageHeader } from './PageHeader';
import { Save, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';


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

      await response.json();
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <PageHeader
        title="Student Registration"
        subtitle="Add a new student to the school roster"
        onBack={() => onNavigate('school_roster')}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="shadow-xl border-0 bg-gradient-to-r from-white to-indigo-50">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle>Registration Form</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <Label className="text-gray-700 font-medium">First Name <span className="text-red-500">*</span></Label>
                  <Input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Enter first name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 font-medium">Last Name <span className="text-red-500">*</span></Label>
                  <Input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Enter last name"
                    className="mt-1"
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <Label className="text-gray-700 font-medium">Date of Birth</Label>
                  <Input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="mt-1"
                  />
                </div>

                {/* Gender */}
                {/* Gender */}
                <div>
                  <Label className="text-gray-700 font-medium">Gender</Label>

                  <div
                    className="
      mt-2
      flex
      h-11
      rounded-md
      border
      border-gray-300
      bg-gray-50
      shadow-sm
      overflow-hidden
    "
                  >
                    {['male', 'female', 'other'].map((g, index) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: g })}
                        className={`
          flex-1
          text-sm
          font-semibold
          capitalize
          transition-colors
          ${formData.gender === g
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                          }
          ${index !== 0 ? 'border-l border-gray-300' : ''}
        `}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>


                {/* Class/Grade */}
                <div>
                  <Label className="text-gray-700 font-medium">Class / Grade</Label>
                  <Input
                    type="text"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    placeholder="e.g., 3, 4A"
                    className="mt-1"
                  />
                </div>

                {/* Roll Number */}
                <div>
                  <Label className="text-gray-700 font-medium">Roll Number</Label>
                  <Input
                    type="text"
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    placeholder="Enter roll number"
                    className="mt-1"
                  />
                </div>

                {/* Parent/Guardian Name */}
                <div>
                  <Label className="text-gray-700 font-medium">Parent / Guardian Name</Label>
                  <Input
                    type="text"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="Enter parent's name"
                    className="mt-1"
                  />
                </div>

                {/* Parent Phone */}
                <div>
                  <Label className="text-gray-700 font-medium">Parent Phone</Label>
                  <Input
                    type="tel"
                    value={formData.parentPhone}
                    onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                    placeholder="+91 XXXXXXXXXX"
                    className="mt-1"
                  />
                </div>

                {/* Blood Group */}
                <div>
                  <Label className="text-gray-700 font-medium">Blood Group</Label>

                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                      <button
                        key={bg}
                        type="button"
                        onClick={() => setNewStudent({ ...newStudent, bloodGroup: bg })}
                        className={`py-2 rounded-md text-sm font-bold border transition-all shadow-sm
          ${newStudent.bloodGroup === bg
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-red-50'
                          }`}
                      >
                        {bg}
                      </button>
                    ))}
                  </div>
                </div>


                {/* Address */}
                <div className="md:col-span-2">
                  <Label className="text-gray-700 font-medium">Address</Label>
                  <Input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Enter full address"
                    className="mt-1"
                  />
                </div>

                {/* Medical Notes */}
                <div className="md:col-span-2">
                  <Label className="text-gray-700 font-medium">Medical Notes</Label>
                  <textarea
                    value={formData.medicalNotes}
                    onChange={(e) => setFormData({ ...formData, medicalNotes: e.target.value })}
                    rows={3}
                    placeholder="Any allergies, chronic conditions, or special health needs"
                    className="w-full mt-1 border rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
                </div>

                {/* Emergency Contact */}
                <div>
                  <Label className="text-gray-700 font-medium">Emergency Contact Name</Label>
                  <Input
                    type="text"
                    value={formData.emergencyContact.name}
                    onChange={(e) => setFormData({
                      ...formData,
                      emergencyContact: { ...formData.emergencyContact, name: e.target.value }
                    })}
                    placeholder="Emergency contact name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 font-medium">Emergency Contact Phone</Label>
                  <Input
                    type="tel"
                    value={formData.emergencyContact.phone}
                    onChange={(e) => setFormData({
                      ...formData,
                      emergencyContact: { ...formData.emergencyContact, phone: e.target.value }
                    })}
                    placeholder="Emergency contact phone"
                    className="mt-1"
                  />
                </div>

                {/* Immunization Upload */}
                <div className="md:col-span-2">
                  <Label className="text-gray-700 font-medium">Immunization Records</Label>
                  <Input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1" />
                  <p className="text-gray-500 text-sm mt-1">Upload PDF or image file</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-3 mt-8">
                {error && (
                  <div className="flex-1 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg">
                    Error: {error}
                  </div>
                )}
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Saving...' : 'Save Student'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  disabled={loading}
                  className="border-2"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
