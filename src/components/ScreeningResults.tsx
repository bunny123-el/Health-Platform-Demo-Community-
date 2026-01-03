import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Eye, Send, AlertCircle } from 'lucide-react';

interface ScreeningResultsProps {
  onNavigate: (page: PageId) => void;
}

export function ScreeningResults({ onNavigate }: ScreeningResultsProps) {
  const results = [
    {
      date: '2025-10-20',
      student: 'Ravi Kumar',
      class: '3',
      summary: 'Vision L abnormal, BMI 12th percentile',
      risk: 'High',
      riskColor: 'bg-red-100 text-red-700'
    },
    {
      date: '2025-10-22',
      student: 'Priya Singh',
      class: '3',
      summary: 'Dental cavities detected, hearing normal',
      risk: 'High',
      riskColor: 'bg-red-100 text-red-700'
    },
    {
      date: '2025-10-18',
      student: 'Arjun Patel',
      class: '4',
      summary: 'All parameters normal',
      risk: 'Normal',
      riskColor: 'bg-green-100 text-green-700'
    },
    {
      date: '2025-09-15',
      student: 'Ananya Sharma',
      class: '5',
      summary: 'BMI 50th percentile, vision 6/6',
      risk: 'Normal',
      riskColor: 'bg-green-100 text-green-700'
    }
  ];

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
                {results.map((result, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-600">{result.date}</td>
                    <td className="px-6 py-4 text-gray-900">{result.student}</td>
                    <td className="px-6 py-4 text-gray-600">{result.class}</td>
                    <td className="px-6 py-4 text-gray-700">{result.summary}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${result.riskColor}`}>
                        {result.risk}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => onNavigate('screening_details_ravi')}
                          className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </button>
                        {result.risk === 'High' && (
                          <button className="text-orange-600 hover:text-orange-800 flex items-center text-sm">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            Refer
                          </button>
                        )}
                        <button className="text-green-600 hover:text-green-800 flex items-center text-sm">
                          <Send className="w-4 h-4 mr-1" />
                          Send
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
