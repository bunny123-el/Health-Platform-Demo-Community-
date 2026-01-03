import { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { Save, FileText } from 'lucide-react';

export function ScreeningForm({ onNavigate }) {
  const [formData, setFormData] = useState({
    student_select: '',
    screening_date: '',
    height_cm: '',
    weight_kg: '',
    bmi: '',
    vision_left: '',
    vision_right: '',
    dental_findings: '',
    hearing_test: '',
    skin_check: '',
    notes: ''
  });
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Auto-calculate BMI
  useEffect(() => {
    if (formData.height_cm && formData.weight_kg) {
      const heightM = parseFloat(formData.height_cm) / 100;
      const weight = parseFloat(formData.weight_kg);
      const bmi = (weight / (heightM * heightM)).toFixed(1);
      setFormData(prev => ({ ...prev, bmi }));
    }
  }, [formData.height_cm, formData.weight_kg]);

  // Fetch students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/students`);
        if (response.ok) {
          const data = await response.json();
          setStudents(data.items || []);
        }
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const screeningData = {
      studentId: formData.student_select,
      screeningDate: formData.screening_date,
      heightCm: parseFloat(formData.height_cm) || null,
      weightKg: parseFloat(formData.weight_kg) || null,
      bmi: parseFloat(formData.bmi) || null,
      visionLeft: formData.vision_left,
      visionRight: formData.vision_right,
      dentalFindings: formData.dental_findings,
      hearingTest: formData.hearing_test,
      skinCheck: formData.skin_check,
      notes: formData.notes,
      riskLevel: 'normal' // This could be calculated based on the data
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/screenings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(screeningData),
      });

      if (response.ok) {
        alert('Screening saved successfully!');
        onNavigate('screening_results');
      } else {
        alert('Failed to save screening. Please try again.');
      }
    } catch (error) {
      console.error('Error saving screening:', error);
      alert('Error saving screening. Please check your connection.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Screening Form"
        subtitle="Record student health screening"
        onBack={() => onNavigate('school_home')}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student Select */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Select Student</label>
              <select
                required
                value={formData.student_select}
                onChange={(e) => setFormData({ ...formData, student_select: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={loading}
              >
                <option value="">
                  {loading ? 'Loading students...' : 'Choose a student'}
                </option>
                {students.map((student) => (
                  <option key={student._id} value={student._id}>
                    {student.firstName} {student.lastName} - Grade {student.grade || 'N/A'}
                  </option>
                ))}
              </select>
            </div>

            {/* Screening Date */}
            <div>
              <label className="block text-gray-700 mb-2">Screening Date</label>
              <input
                type="date"
                required
                value={formData.screening_date}
                onChange={(e) => setFormData({ ...formData, screening_date: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div></div>

            {/* Vitals */}
            <div>
              <label className="block text-gray-700 mb-2">Height (cm)</label>
              <input
                type="number"
                step="0.1"
                value={formData.height_cm}
                onChange={(e) => setFormData({ ...formData, height_cm: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="125.5"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={formData.weight_kg}
                onChange={(e) => setFormData({ ...formData, weight_kg: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="23.0"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">BMI (auto-calculated)</label>
              <input
                type="text"
                value={formData.bmi}
                readOnly
                className="w-full border rounded-lg px-4 py-2 bg-gray-50 text-gray-600"
                placeholder="Calculated automatically"
              />
            </div>

            {/* Vision */}
            <div></div>
            <div>
              <label className="block text-gray-700 mb-2">Vision Left (Snellen)</label>
              <input
                type="text"
                value={formData.vision_left}
                onChange={(e) => setFormData({ ...formData, vision_left: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 6/6, 6/9"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Vision Right (Snellen)</label>
              <input
                type="text"
                value={formData.vision_right}
                onChange={(e) => setFormData({ ...formData, vision_right: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 6/6, 6/9"
              />
            </div>

            {/* Hearing Test */}
            <div>
              <label className="block text-gray-700 mb-2">Hearing Test Result</label>
              <select
                value={formData.hearing_test}
                onChange={(e) => setFormData({ ...formData, hearing_test: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select result</option>
                <option value="Normal">Normal</option>
                <option value="Refer">Refer</option>
                <option value="Not done">Not done</option>
              </select>
            </div>

            {/* Dental Findings */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Dental Findings</label>
              <textarea
                value={formData.dental_findings}
                onChange={(e) => setFormData({ ...formData, dental_findings: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
                placeholder="Cavities, gum health, etc."
              />
            </div>

            {/* Skin Check */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Skin Check</label>
              <textarea
                value={formData.skin_check}
                onChange={(e) => setFormData({ ...formData, skin_check: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
                placeholder="Any rashes, infections, or abnormalities"
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">School Staff Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Additional observations or concerns"
              />
            </div>

            {/* Photos Upload */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Upload Photos (optional)</label>
              <input
                type="file"
                multiple
                accept="image/*"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Save className="w-4 h-4 mr-2" />
              Save & Submit Screening
            </button>
            <button
              type="button"
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors flex items-center"
            >
              <FileText className="w-4 h-4 mr-2" />
              Save Draft
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
