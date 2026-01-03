import { useState } from 'react';
import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Save, RotateCcw, User, Calendar, GraduationCap, Phone, MapPin, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';

interface StudentRegistrationProps {
  onNavigate: (page: PageId) => void;
}

export function StudentRegistration({ onNavigate }: StudentRegistrationProps) {
  const [formData, setFormData] = useState({
    student_name: '',
    dob: '',
    gender: '',
    class_grade: '',
    roll_number: '',
    parent_name: '',
    parent_phone: '',
    address: '',
    blood_group: '',
    medical_conditions: '',
  });

  const API_BASE = 'http://localhost:3000';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        firstName: formData.student_name.split(' ').slice(0, -1).join(' ') || formData.student_name,
        lastName: formData.student_name.split(' ').slice(-1).join(' '),
        dob: formData.dob ? new Date(formData.dob).toISOString() : undefined,
        gender: String(formData.gender || '').toLowerCase(),
        grade: formData.class_grade,
        rollNumber: formData.roll_number,
        parentName: formData.parent_name,
        parentPhone: formData.parent_phone,
        address: formData.address,
        bloodGroup: formData.blood_group,
        medicalNotes: formData.medical_conditions,
      };
      
      const res = await fetch(`${API_BASE}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      
      onNavigate('school_roster');
    } catch (err: any) {
      alert(err.message || 'Failed to register student');
    }
  };

  const handleReset = () => {
    setFormData({
      student_name: '',
      dob: '',
      gender: '',
      class_grade: '',
      roll_number: '',
      parent_name: '',
      parent_phone: '',
      address: '',
      blood_group: '',
      medical_conditions: '',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <PageHeader
        title="Student Registration"
        subtitle="Add a new student to the school roster"
        onBack={() => onNavigate('school_roster')}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl font-bold flex items-center">
              <User className="w-6 h-6 mr-3" />
              New Student Registration
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <User className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="student_name" className="text-sm font-medium text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="student_name"
                      type="text"
                      required
                      value={formData.student_name}
                      onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
                      placeholder="Enter student's full name"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dob" className="text-sm font-medium text-gray-700">
                      Date of Birth <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="dob"
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-sm font-medium text-gray-700">
                      Gender <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData({ ...formData, gender: value })}
                      required
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="blood_group" className="text-sm font-medium text-gray-700">
                      Blood Group
                    </Label>
                    <Select
                      value={formData.blood_group}
                      onValueChange={(value) => setFormData({ ...formData, blood_group: value })}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select Blood Group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <GraduationCap className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Academic Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="class_grade" className="text-sm font-medium text-gray-700">
                      Class / Grade
                    </Label>
                    <Input
                      id="class_grade"
                      type="text"
                      value={formData.class_grade}
                      onChange={(e) => setFormData({ ...formData, class_grade: e.target.value })}
                      placeholder="e.g., 3, 4A"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="roll_number" className="text-sm font-medium text-gray-700">
                      Roll Number
                    </Label>
                    <Input
                      id="roll_number"
                      type="text"
                      value={formData.roll_number}
                      onChange={(e) => setFormData({ ...formData, roll_number: e.target.value })}
                      placeholder="Enter roll number"
                      className="h-11"
                    />
                  </div>
                </div>
              </div>

              {/* Guardian Information */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Phone className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Guardian Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="parent_name" className="text-sm font-medium text-gray-700">
                      Parent / Guardian Name
                    </Label>
                    <Input
                      id="parent_name"
                      type="text"
                      value={formData.parent_name}
                      onChange={(e) => setFormData({ ...formData, parent_name: e.target.value })}
                      placeholder="Enter parent's name"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="parent_phone" className="text-sm font-medium text-gray-700">
                      Parent Phone
                    </Label>
                    <Input
                      id="parent_phone"
                      type="tel"
                      value={formData.parent_phone}
                      onChange={(e) => setFormData({ ...formData, parent_phone: e.target.value })}
                      placeholder="+91 XXXXXXXXXX"
                      className="h-11"
                    />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Address</h3>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-sm font-medium text-gray-700">
                    Full Address
                  </Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Enter full address"
                    rows={3}
                    className="resize-none"
                  />
                </div>
              </div>

              {/* Medical Information */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Heart className="w-5 h-5 text-red-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Medical Information</h3>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="medical_conditions" className="text-sm font-medium text-gray-700">
                    Existing Medical Conditions
                  </Label>
                  <Textarea
                    id="medical_conditions"
                    value={formData.medical_conditions}
                    onChange={(e) => setFormData({ ...formData, medical_conditions: e.target.value })}
                    placeholder="Any allergies, chronic conditions, or special health needs"
                    rows={3}
                    className="resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="immunization" className="text-sm font-medium text-gray-700">
                    Immunization Records
                  </Label>
                  <Input
                    id="immunization"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="h-11"
                  />
                  <p className="text-sm text-gray-500">Upload PDF or image file</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 shadow-lg"
                >
                  <Save className="w-5 h-5 mr-2" />
                  Save Student
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="h-12 px-8 shadow-lg"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Reset Form
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
