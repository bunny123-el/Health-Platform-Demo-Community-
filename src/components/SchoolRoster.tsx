import React from 'react';
import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Plus, Upload, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface SchoolRosterProps {
  onNavigate: (page: PageId) => void;
}

export function SchoolRoster({ onNavigate }: SchoolRosterProps) {
  const [students, setStudents] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedGrade, setSelectedGrade] = React.useState('');
  const [selectedBloodGroup, setSelectedBloodGroup] = React.useState('');

  const API_BASE = 'http://localhost:3000';

  // Mock demo data for initial display
  const getMockStudents = () => [
    {
      _id: 'demo-1',
      firstName: 'Ravi',
      lastName: 'Kumar',
      grade: 'Class 5',
      rollNumber: '501',
      bloodGroup: 'O+',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'demo-2',
      firstName: 'Priya',
      lastName: 'Sharma',
      grade: 'Class 4',
      rollNumber: '402',
      bloodGroup: 'A+',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'demo-3',
      firstName: 'Arjun',
      lastName: 'Patel',
      grade: 'Class 6',
      rollNumber: '603',
      bloodGroup: 'B+',
      createdAt: new Date().toISOString(),
    },
  ];

  function fetchStudents() {
    setLoading(true);
    setError(null);
    fetch(`${API_BASE}/api/students`)
      .then(res => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then(data => {
        const items = data.items || [];
        if (items.length === 0) {
          // If no data from API, use mock data
          setStudents(getMockStudents());
        } else {
          setStudents(items);
        }
      })
      .catch(e => {
        setError('Failed to load students from API, using demo data');
        // Fallback to mock data
        setStudents(getMockStudents());
      })
      .finally(() => {
        setLoading(false);
      });
  }

  React.useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(student => {
    const name = [student.firstName, student.lastName].filter(Boolean).join(' ').toLowerCase();
    const matchesSearch = !searchTerm || 
      name.includes(searchTerm.toLowerCase()) || 
      student.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = !selectedGrade || student.grade === selectedGrade;
    const matchesBloodGroup = !selectedBloodGroup || student.bloodGroup === selectedBloodGroup;
    return matchesSearch && matchesGrade && matchesBloodGroup;
  });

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
          <Button onClick={() => onNavigate('student_registration')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Bulk Upload CSV
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by name or roll number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedGrade} onValueChange={setSelectedGrade}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="All Classes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Classes</SelectItem>
                <SelectItem value="Class 3">Class 3</SelectItem>
                <SelectItem value="Class 4">Class 4</SelectItem>
                <SelectItem value="Class 5">Class 5</SelectItem>
                <SelectItem value="Class 6">Class 6</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedBloodGroup} onValueChange={setSelectedBloodGroup}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="All Blood Groups" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Blood Groups</SelectItem>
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

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Student Records ({filteredStudents.length})
            </h3>
          </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Registration Date</TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8">
                        Loading students...
                      </TableCell>
                    </TableRow>
                  )}
                  {error && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8">
                        <div className="text-red-600">{error}</div>
                      </TableCell>
                    </TableRow>
                  )}
                  {!loading && !error && filteredStudents.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8">
                        No students found matching your criteria.
                      </TableCell>
                    </TableRow>
                  )}
                  {!loading && !error && filteredStudents.map((s, index) => {
                    const name = [s.firstName, s.lastName].filter(Boolean).join(' ') || '—';
                    
                    return (
                      <TableRow key={s._id || index}>
                        <TableCell>{name}</TableCell>
                        <TableCell>{s.grade || '—'}</TableCell>
                        <TableCell>{s.rollNumber || '—'}</TableCell>
                        <TableCell>
                          {new Date(s.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>{s.bloodGroup || '—'}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
        </div>
      </div>
    </div>
  );
}
