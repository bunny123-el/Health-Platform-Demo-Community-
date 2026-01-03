import { PageHeader } from './PageHeader';
import { Eye, Send, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export function ScreeningResults({ onNavigate }) {
  const [screenings, setScreenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchScreenings = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/screenings`);
        if (response.ok) {
          const data = await response.json();
          // For now, we'll show screenings with basic info
          // In a real app, you'd populate student details
          setScreenings(data.items || []);
        } else {
          setError('Failed to fetch screenings');
        }
      } catch (err) {
        console.error('Error fetching screenings:', err);
        setError('Error loading screenings');
      } finally {
        setLoading(false);
      }
    };

    fetchScreenings();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Screening Results"
        subtitle="View and manage screening entries"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
          <div className="flex flex-wrap gap-3">
            <select className="border rounded-lg px-3 py-2">
              <option>All Classes</option>
              <option>Class 3</option>
              <option>Class 4</option>
              <option>Class 5</option>
            </select>
            <select className="border rounded-lg px-3 py-2">
              <option>All Risk Levels</option>
              <option>High Risk</option>
              <option>Normal</option>
            </select>
            <select className="border rounded-lg px-3 py-2">
              <option>All Dates</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Date</th>
                  <th className="px-6 py-3 text-left text-gray-700">Student</th>
                  <th className="px-6 py-3 text-left text-gray-700">Class</th>
                  <th className="px-6 py-3 text-left text-gray-700">Result Summary</th>
                  <th className="px-6 py-3 text-left text-gray-700">Risk</th>
                  <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      Loading screenings...
                    </td>
                  </tr>
                ) : screenings.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      No screenings found. <button onClick={() => onNavigate('screening_form')} className="text-blue-600 hover:underline">Add your first screening</button>
                    </td>
                  </tr>
                ) : (
                  screenings.map((screening, index) => (
                    <tr key={screening._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(screening.screeningDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        Student ID: {screening.studentId}
                      </td>
                      <td className="px-6 py-4 text-gray-600">-</td>
                      <td className="px-6 py-4 text-gray-700">
                        BMI: {screening.bmi || 'N/A'}, Vision: {screening.visionLeft || 'N/A'}/{screening.visionRight || 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          screening.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                          screening.riskLevel === 'low' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {screening.riskLevel || 'normal'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => alert('View details functionality coming soon')}
                            className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
