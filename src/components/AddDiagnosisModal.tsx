import { useState } from 'react';
import { PageId } from '../App';
import { X, Save } from 'lucide-react';

interface AddDiagnosisModalProps {
  onNavigate: (page: PageId, data?: any) => void;
  formData?: any;
}

export function AddDiagnosisModal({ onNavigate, formData }: AddDiagnosisModalProps) {
  const [diagnosis, setDiagnosis] = useState({
    primary_diagnosis: formData?.primary_diagnosis || '',
    icd_code: formData?.icd_code || '',
    clinical_notes: formData?.clinical_notes || '',
    recommended_tests: []
  });

  const handleSaveAndNext = () => {
    onNavigate('add_prescription_modal', diagnosis);
  };

  const handleSaveAndClose = () => {
    alert('Diagnosis saved successfully!');
    onNavigate('screening_details_ravi');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-gray-900">Add Diagnosis</h2>
          <button
            onClick={() => onNavigate('screening_details_ravi')}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2">Primary Diagnosis</label>
              <input
                type="text"
                value={diagnosis.primary_diagnosis}
                onChange={(e) => setDiagnosis({ ...diagnosis, primary_diagnosis: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Refractive error - Myopia"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">ICD-10 Code (optional)</label>
              <input
                type="text"
                value={diagnosis.icd_code}
                onChange={(e) => setDiagnosis({ ...diagnosis, icd_code: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., H52.1"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Clinical Notes</label>
              <textarea
                value={diagnosis.clinical_notes}
                onChange={(e) => setDiagnosis({ ...diagnosis, clinical_notes: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Detailed clinical observations and assessment"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Recommended Tests</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-gray-700">Eye examination</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-gray-700">Dental check</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-gray-700">Complete blood count</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-gray-700">Nutritional assessment</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex gap-3">
          <button
            onClick={handleSaveAndNext}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Save className="w-4 h-4 mr-2" />
            Save & Next (Add Prescription)
          </button>
          <button
            onClick={handleSaveAndClose}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
