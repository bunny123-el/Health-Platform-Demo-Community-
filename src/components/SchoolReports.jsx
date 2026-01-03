import { PageHeader } from './PageHeader';
import React, { useState, useEffect } from 'react';

import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function SchoolReports({ onNavigate }) {
  const [screenings, setScreenings] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch screenings and students data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch screenings
        const screeningsResponse = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/screenings`);
        const screeningsData = screeningsResponse.ok ? await screeningsResponse.json() : { items: [] };
        
        // Fetch students
        const studentsResponse = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/students`);
        const studentsData = studentsResponse.ok ? await studentsResponse.json() : { items: [] };
        
        setScreenings(screeningsData.items || []);
        setStudents(studentsData.items || []);
        
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Process BMI data
  const getBMIData = () => {
    const bmiCategories = { 'Underweight': 0, 'Healthy': 0, 'Overweight': 0, 'Obese': 0 };
    
    screenings.forEach(screening => {
      if (screening.bmi) {
        const bmi = parseFloat(screening.bmi);
        if (bmi < 18.5) bmiCategories['Underweight']++;
        else if (bmi < 25) bmiCategories['Healthy']++;
        else if (bmi < 30) bmiCategories['Overweight']++;
        else bmiCategories['Obese']++;
      }
    });
    
    return Object.entries(bmiCategories).map(([category, count]) => ({ category, count }));
  };

  // Process vision data by grade
  const getVisionData = () => {
    const visionByGrade = {};
    
    screenings.forEach(screening => {
      // Find student to get grade
      const student = students.find(s => s._id === screening.studentId);
      const grade = student?.grade || 'Unknown';
      
      if (!visionByGrade[grade]) visionByGrade[grade] = 0;
      
      // Count vision issues (if vision is not 6/6 or similar)
      if (screening.visionLeft && screening.visionLeft !== '6/6' && screening.visionLeft !== 'normal') {
        visionByGrade[grade]++;
      }
      if (screening.visionRight && screening.visionRight !== '6/6' && screening.visionRight !== 'normal') {
        visionByGrade[grade]++;
      }
    });
    
    return Object.entries(visionByGrade)
      .map(([grade, flags]) => ({ class: `Grade ${grade}`, flags }))
      .sort((a, b) => a.class.localeCompare(b.class));
  };

  // Process referral data
  const getReferralData = () => {
    const referrals = [];
    
    screenings.forEach(screening => {
      const student = students.find(s => s._id === screening.studentId);
      const studentName = student ? `${student.firstName} ${student.lastName}` : 'Unknown Student';
      
      const issues = [];
      if (screening.visionLeft !== '6/6' && screening.visionLeft !== 'normal') issues.push('Vision impairment');
      if (screening.visionRight !== '6/6' && screening.visionRight !== 'normal') issues.push('Vision impairment');
      if (screening.dentalFindings && screening.dentalFindings.toLowerCase().includes('cavity')) issues.push('Dental cavities');
      if (screening.hearingTest && screening.hearingTest.toLowerCase().includes('concern')) issues.push('Hearing concern');
      
      issues.forEach(issue => {
        let action = '';
        if (issue.includes('Vision')) action = 'Ophthalmologist referral';
        else if (issue.includes('Dental')) action = 'Dentist referral';
        else if (issue.includes('Hearing')) action = 'ENT specialist referral';
        
        if (action) {
          referrals.push({ student: studentName, issue, action });
        }
      });
    });
    
    return referrals.slice(0, 5); // Limit to 5 referrals
  };

  const bmiData = getBMIData();
  const visionData = getVisionData();
  const referralData = getReferralData();
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="School Reports & Analytics"
        subtitle="Health screening insights and trends"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500">Loading reports...</div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600">{error}</p>
          </div>
        ) : (
          <>
            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* BMI Distribution */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-gray-900 mb-4">BMI Distribution</h3>
                {bmiData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={bmiData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="count" fill="#3B82F6" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-64 text-gray-500">
                    No BMI data available
                  </div>
                )}
              </div>

              {/* Vision Flags by Class */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-gray-900 mb-4">Vision Flags by Class</h3>
                {visionData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={visionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ class: cls, flags }) => `${cls}: ${flags}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="flags"
                      >
                        {visionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-64 text-gray-500">
                    No vision data available
                  </div>
                )}
              </div>
            </div>

            {/* Referral Table */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden mb-6">
              <div className="p-6 border-b">
                <h3 className="text-gray-900">Students Needing Referral</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-gray-700">Student</th>
                      <th className="px-6 py-3 text-left text-gray-700">Issue</th>
                      <th className="px-6 py-3 text-left text-gray-700">Recommended Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {referralData.length > 0 ? (
                      referralData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-gray-900">{item.student}</td>
                          <td className="px-6 py-4 text-gray-700">{item.issue}</td>
                          <td className="px-6 py-4 text-gray-700">{item.action}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                          No referrals needed at this time
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-600 text-sm">Total Screened</p>
                <p className="text-blue-900 text-2xl mt-1">{screenings.length}</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-600 text-sm">High Risk</p>
                <p className="text-red-900 text-2xl mt-1">
                  {screenings.filter(s => parseFloat(s.bmi) >= 30 || 
                    (s.visionLeft !== '6/6' && s.visionLeft !== 'normal') || 
                    (s.visionRight !== '6/6' && s.visionRight !== 'normal')).length}
                </p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-600 text-sm">Pending Review</p>
                <p className="text-yellow-900 text-2xl mt-1">
                  {screenings.filter(s => !s.bmi || !s.visionLeft || !s.visionRight).length}
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-600 text-sm">Completed</p>
                <p className="text-green-900 text-2xl mt-1">
                  {screenings.filter(s => s.bmi && s.visionLeft && s.visionRight).length}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
