import React, { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { Plus, Upload, Search, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export function SchoolRoster({ onNavigate }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');

  // Fetch students from API
  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('q', searchTerm);
      if (selectedGrade) params.append('grade', selectedGrade);

      const response = await fetch(`${API_BASE}/api/students?${params}`);
      if (!response.ok) throw new Error(`Failed to fetch students: ${response.status}`);
      
      const data = await response.json();
      setStudents(data.items || []);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [searchTerm, selectedGrade]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <PageHeader
        title="School Roster"
        subtitle="View and manage student records"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Actions */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button
            onClick={() => onNavigate('student_registration')}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
          <Button
            variant="outline"
            className="border-2 border-dashed"
          >
            <Upload className="w-4 h-4 mr-2" />
            Bulk Upload CSV
          </Button>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8 shadow-lg border-0 bg-gradient-to-r from-white to-blue-50">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search & Filter Students
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="search" className="text-gray-700 font-medium">Search Students</Label>
                <div className="relative mt-1">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <Input
                    id="search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    placeholder="Search by name..."
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="grade" className="text-gray-700 font-medium">Filter by Grade</Label>
                <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                  <SelectTrigger id="grade" className="mt-1">
                    <SelectValue placeholder="All Grades" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Grades</SelectItem>
                    <SelectItem value="1">Grade 1</SelectItem>
                    <SelectItem value="2">Grade 2</SelectItem>
                    <SelectItem value="3">Grade 3</SelectItem>
                    <SelectItem value="4">Grade 4</SelectItem>
                    <SelectItem value="5">Grade 5</SelectItem>
                    <SelectItem value="6">Grade 6</SelectItem>
                    <SelectItem value="7">Grade 7</SelectItem>
                    <SelectItem value="8">Grade 8</SelectItem>
                    <SelectItem value="9">Grade 9</SelectItem>
                    <SelectItem value="10">Grade 10</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={fetchStudents}
                  disabled={loading}
                  className="w-full bg-gray-900 hover:bg-black"
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </Button>
              </div>
            </div>
            {error && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg">
                Error: {error}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card className="shadow-xl border-0 bg-gradient-to-r from-white to-indigo-50">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center justify-between">
              <span>Student Roster</span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
                {students.length} Students
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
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
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-500">Loading students...</TableCell>
                    </TableRow>
                  ) : students.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-10">
                        <div className="text-gray-500 mb-2">No students found.</div>
                        <Button variant="link" className="text-blue-600 p-0" onClick={() => onNavigate('student_registration')}>
                          Add your first student
                        </Button>
                      </TableCell>
                    </TableRow>
                  ) : (
                    students.map((student, index) => (
                      <TableRow key={student._id} className={`hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                        <TableCell className="font-medium text-gray-900">
                          {student.firstName} {student.lastName}
                        </TableCell>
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
                          <Button 
                            variant="ghost"
                            className="text-blue-700 hover:text-blue-800 hover:bg-blue-50"
                            onClick={() => onNavigate('student_profile', { studentId: student._id })}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
