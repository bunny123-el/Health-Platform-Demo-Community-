import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SchoolReportsProps {
  onNavigate: (page: PageId) => void;
}

export function SchoolReports({ onNavigate }: SchoolReportsProps) {
  const bmiData = [
    { category: 'Underweight', count: 12 },
    { category: 'Healthy', count: 45 },
    { category: 'Overweight', count: 8 },
    { category: 'Obese', count: 3 }
  ];

  const visionData = [
    { class: 'Class 3', flags: 5 },
    { class: 'Class 4', flags: 3 },
    { class: 'Class 5', flags: 7 },
    { class: 'Class 6', flags: 2 }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  const referralData = [
    { student: 'Ravi Kumar', issue: 'Vision impairment', action: 'Ophthalmologist referral' },
    { student: 'Priya Singh', issue: 'Dental cavities', action: 'Dentist referral' },
    { student: 'Dev Mehta', issue: 'Hearing concern', action: 'ENT specialist referral' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="School Reports & Analytics"
        subtitle="Health screening insights and trends"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* BMI Distribution */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-gray-900 mb-4">BMI Distribution</h3>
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
          </div>

          {/* Vision Flags by Class */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-gray-900 mb-4">Vision Flags by Class</h3>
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
          </div>
        </div>

        {/* Referral Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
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
                {referralData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{item.student}</td>
                    <td className="px-6 py-4 text-gray-700">{item.issue}</td>
                    <td className="px-6 py-4 text-gray-700">{item.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-600 text-sm">Total Screened</p>
            <p className="text-blue-900 text-2xl mt-1">68</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600 text-sm">High Risk</p>
            <p className="text-red-900 text-2xl mt-1">5</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-600 text-sm">Pending Review</p>
            <p className="text-yellow-900 text-2xl mt-1">3</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-600 text-sm">Completed</p>
            <p className="text-green-900 text-2xl mt-1">60</p>
          </div>
        </div>
      </div>
    </div>
  );
}
