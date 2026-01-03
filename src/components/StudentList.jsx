import React, { useEffect, useState } from 'react';
import { PageHeader } from './PageHeader';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { AlertTriangle, Plus, Edit, Trash2, Search } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export default function StudentList({ onNavigate }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newStudent, setNewStudent] = useState({
    firstName: '',
    lastName: '',
    gender: 'other',
    grade: '',
    rollNumber: '',
    parentName: '',
    parentPhone: '',
    bloodGroup: '',
    address: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');

  // FETCH - Get all students
  async function fetchStudents() {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('q', searchTerm);
      if (selectedGrade) params.append('grade', selectedGrade);

      const res = await fetch(`${API_BASE}/api/students?${params}`);
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      setStudents(data.items || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // CREATE - Add new student
  async function createStudent(e) {
    e.preventDefault();
    if (!newStudent.firstName.trim() || !newStudent.lastName.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setNewStudent({ firstName: '', lastName: '', gender: 'other', grade: '', rollNumber: '', parentName: '', parentPhone: '', bloodGroup: '', address: '' });
      await fetchStudents(); // Refresh list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // UPDATE - Edit student (simplified - just updating grade)
  async function updateStudent(id, grade) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/students/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      await fetchStudents(); // Refresh list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // DELETE - Remove student
  async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/students/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      await fetchStudents(); // Refresh list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, [searchTerm, selectedGrade]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <PageHeader
        title="Student Management"
        subtitle="Add, view, and manage student records"
        onBack={() => onNavigate('school_home')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Student Form */}
        <Card className="mb-8 shadow-xl border-0 bg-gradient-to-r from-white to-blue-50">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Student
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={createStudent} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="firstName" className="text-gray-700 font-medium">First Name</Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="First Name"
                  value={newStudent.firstName}
                  onChange={(e) => setNewStudent({...newStudent, firstName: e.target.value})}
                  required
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="lastName" className="text-gray-700 font-medium">Last Name</Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Last Name"
                  value={newStudent.lastName}
                  onChange={(e) => setNewStudent({...newStudent, lastName: e.target.value})}
                  required
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="gender" className="text-gray-700 font-medium">Gender</Label>
                <Select value={newStudent.gender} onValueChange={(value) => setNewStudent({...newStudent, gender: value})}>
                  <SelectTrigger className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="grade" className="text-gray-700 font-medium">Grade</Label>
                <Input
                  id="grade"
                  type="text"
                  placeholder="Grade"
                  value={newStudent.grade}
                  onChange={(e) => setNewStudent({...newStudent, grade: e.target.value})}
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="rollNumber" className="text-gray-700 font-medium">Roll Number</Label>
                <Input
                  id="rollNumber"
                  type="text"
                  placeholder="Roll Number"
                  value={newStudent.rollNumber}
                  onChange={(e) => setNewStudent({...newStudent, rollNumber: e.target.value})}
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="parentName" className="text-gray-700 font-medium">Parent Name</Label>
                <Input
                  id="parentName"
                  type="text"
                  placeholder="Parent Name"
                  value={newStudent.parentName}
                  onChange={(e) => setNewStudent({...newStudent, parentName: e.target.value})}
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="parentPhone" className="text-gray-700 font-medium">Parent Phone</Label>
                <Input
                  id="parentPhone"
                  type="tel"
                  placeholder="Parent Phone"
                  value={newStudent.parentPhone}
                  onChange={(e) => setNewStudent({...newStudent, parentPhone: e.target.value})}
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="bloodGroup" className="text-gray-700 font-medium">Blood Group</Label>
                <Select value={newStudent.bloodGroup} onValueChange={(value) => setNewStudent({...newStudent, bloodGroup: value})}>
                  <SelectTrigger className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Blood Group" />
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
              <div className="md:col-span-2 lg:col-span-3">
                <Label htmlFor="address" className="text-gray-700 font-medium">Address</Label>
                <Input
                  id="address"
                  type="text"
                  placeholder="Address"
                  value={newStudent.address}
                  onChange={(e) => setNewStudent({...newStudent, address: e.target.value})}
                  className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-2 lg:col-span-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white border-2 border-black text-black font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  {loading ? 'Adding...' : 'Add Student'}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Status */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600 font-medium">Loading...</span>
          </div>
        )}
        {error && (
          <Card className="mb-8 border-red-300 bg-gradient-to-r from-red-50 to-pink-50 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-red-700">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                <div>
                  <p className="font-semibold">Error</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filter */}
        <Card className="mb-8 shadow-lg border-0 bg-gradient-to-r from-white to-blue-50">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search & Filter Students
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search" className="text-gray-700 font-medium">Search Students</Label>
                <div className="relative mt-1">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <input
                    id="search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Search by name..."
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="gradeFilter" className="text-gray-700 font-medium">Filter by Grade</Label>
                <select
                  id="gradeFilter"
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Grades</option>
                  <option value="1">Grade 1</option>
                  <option value="2">Grade 2</option>
                  <option value="3">Grade 3</option>
                  <option value="4">Grade 4</option>
                  <option value="5">Grade 5</option>
                  <option value="6">Grade 6</option>
                  <option value="7">Grade 7</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedGrade('');
                  }}
                  className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student List */}
        <Card className="shadow-xl border-0 bg-gradient-to-r from-white to-indigo-50">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Student Records
              </span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
                {students.length} Students
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {students.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                  <Plus className="w-12 h-12 text-gray-500" />
                </div>
                <p className="text-gray-500 text-lg font-medium">No students found</p>
                <p className="text-gray-400">Add your first student using the form above.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <TableHead className="font-semibold text-gray-700">Name</TableHead>
                      <TableHead className="font-semibold text-gray-700">Grade</TableHead>
                      <TableHead className="font-semibold text-gray-700">Roll Number</TableHead>
                      <TableHead className="font-semibold text-gray-700">Parent</TableHead>
                      <TableHead className="font-semibold text-gray-700">Blood Group</TableHead>
                      <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student, index) => (
                      <TableRow key={student._id} className={`hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                        <TableCell className="font-medium text-gray-900">{student.firstName} {student.lastName}</TableCell>
                        <TableCell className="text-gray-700">{student.grade || 'N/A'}</TableCell>
                        <TableCell className="text-gray-700">{student.rollNumber || 'N/A'}</TableCell>
                        <TableCell className="text-gray-700">
                          <div>
                            <p className="font-medium">{student.parentName || 'N/A'}</p>
                            {student.parentPhone && <p className="text-sm text-gray-500">{student.parentPhone}</p>}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-red-100 to-pink-100 text-red-800">
                            {student.bloodGroup || 'N/A'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                const newGrade = prompt('Update grade:', student.grade || '');
                                if (newGrade !== null) updateStudent(student._id, newGrade);
                              }}
                              disabled={loading}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-blue-300 text-blue-700 bg-blue-50 hover:bg-blue-100 hover:border-blue-400 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Edit className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => deleteStudent(student._id)}
                              disabled={loading}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 rounded-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}