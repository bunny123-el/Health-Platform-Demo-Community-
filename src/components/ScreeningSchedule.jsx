import { useState } from 'react';
import { PageHeader } from './PageHeader';
import { Calendar, Save, X } from 'lucide-react';

export function ScreeningSchedule({ onNavigate }) {
  const [formData, setFormData] = useState({
    camp_name: '',
    date: '',
    class_target: '',
    notes: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const campData = {
      campName: formData.camp_name,
      date: formData.date,
      classTarget: formData.class_target,
      assignedStaff: [], // Will be populated from the select
      notes: formData.notes,
      status: 'planned'
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/screening-camps`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(campData),
      });

      if (response.ok) {
        alert('Screening camp scheduled successfully!');
        onNavigate('school_home');
      } else {
        alert('Failed to schedule screening camp. Please try again.');
      }
    } catch (error) {
      console.error('Error scheduling camp:', error);
      alert('Error scheduling screening camp. Please check your connection.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Schedule Screening Camp"
        subtitle="Create and assign a new screening camp"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Screening Camp Name</label>
              <input
                type="text"
                required
                value={formData.camp_name}
                onChange={(e) => setFormData({ ...formData, camp_name: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Annual Health Screening 2025"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Target Class/Grades</label>
              <input
                type="text"
                value={formData.class_target}
                onChange={(e) => setFormData({ ...formData, class_target: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 3, 4, 5 or All"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Assigned Staff</label>
              <select
                multiple
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>School Nurse - Mrs. Reddy</option>
                <option>Dr. Kumar</option>
                <option>Health Volunteer - Amit</option>
                <option>Admin Staff - Priya</option>
              </select>
              <p className="text-gray-500 text-sm mt-1">Hold Ctrl/Cmd to select multiple</p>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Any special instructions or requirements"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Create Schedule
            </button>
            <button
              type="button"
              onClick={() => onNavigate('school_home')}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors flex items-center"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
