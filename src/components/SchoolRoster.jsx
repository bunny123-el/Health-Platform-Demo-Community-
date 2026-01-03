import React, { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { Plus, Upload, Search, Eye } from 'lucide-react';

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

  const riskColor = (risk) =>
    risk === 'High' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700';

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="School Roster"
        subtitle="View and manage student records"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => onNavigate('student_registration')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </button>
          <button className="bg-white text-gray-700 px-4 py-2 rounded-lg border hover:bg-gray-50 transition-colors flex items-center">
            <Upload className="w-4 h-4 mr-2" />
            Bulk Upload CSV
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 text-sm mb-1">Search Students</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border rounded-lg pl-10 pr-4 py-2"
                  placeholder="Search by name..."
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">Filter by Grade</label>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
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
                onClick={fetchStudents}
                disabled={loading}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
              >
                {loading ? 'Loading...' : 'Refresh'}
              </button>
            </div>
          </div>
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg">
              Error: {error}
            </div>
          )}
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Name</th>
                  <th className="px-6 py-3 text-left text-gray-700">Grade</th>
                  <th className="px-6 py-3 text-left text-gray-700">Roll Number</th>
                  <th className="px-6 py-3 text-left text-gray-700">Parent</th>
                  <th className="px-6 py-3 text-left text-gray-700">Blood Group</th>
                  <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      Loading students...
                    </td>
                  </tr>
                ) : students.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      No students found. <button onClick={() => onNavigate('student_registration')} className="text-blue-600 hover:underline">Add your first student</button>
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">
                        {student.firstName} {student.lastName}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{student.grade || 'N/A'}</td>
                      <td className="px-6 py-4 text-gray-600">{student.rollNumber || 'N/A'}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {student.parentName || 'N/A'}
                        {student.parentPhone && <br />}
                        <span className="text-sm text-gray-500">{student.parentPhone}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{student.bloodGroup || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => onNavigate('student_profile', { studentId: student._id })}
                          className="text-blue-600 hover:text-blue-800 flex items-center mr-3"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
                {students.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      No students found. <button onClick={() => onNavigate('student_registration')} className="text-blue-600 hover:underline">Add your first student</button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
