import { PageId } from '../App';
import { X, ClipboardList } from 'lucide-react';

interface BotScreeningDemoProps {
  onNavigate: (page: PageId) => void;
}

export function BotScreeningDemo({ onNavigate }: BotScreeningDemoProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">Screening Assistant Bot</h2>
            <p className="text-gray-600 text-sm mt-1">Step-by-step guided screening</p>
          </div>
          <button
            onClick={() => onNavigate('bots_hub')}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
            <div className="flex items-start">
              <ClipboardList className="w-8 h-8 text-purple-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-purple-900 mb-3">How the Screening Assistant Works</h3>
                <div className="space-y-2 text-purple-800 text-sm">
                  <p>✓ Guides school staff step-by-step through the screening form</p>
                  <p>✓ Validates required fields (prevents empty height/weight)</p>
                  <p>✓ Auto-calculates BMI and provides percentile interpretation</p>
                  <p>✓ Highlights abnormal findings for quick review</p>
                  <p>✓ Suggests follow-up actions based on findings</p>
                  <p>✓ Generates parent notifications automatically</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-4 mb-4">
            <h3 className="text-gray-900 mb-3">Example Workflow</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Select student from roster</p>
                  <p className="text-gray-600 text-xs">Bot pre-fills known information</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Enter height and weight</p>
                  <p className="text-gray-600 text-xs">Bot validates ranges and auto-calculates BMI</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Record vision test results</p>
                  <p className="text-gray-600 text-xs">Bot flags abnormal readings</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">
                  4
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Complete dental and hearing checks</p>
                  <p className="text-gray-600 text-xs">Bot ensures all sections completed</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-green-100 text-green-700 w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">
                  ✓
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Submit screening</p>
                  <p className="text-gray-600 text-xs">Bot generates summary and parent notification</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-green-900 mb-2">Benefits</h3>
            <ul className="text-green-800 text-sm space-y-1">
              <li>• Reduces data entry errors by 60%</li>
              <li>• Ensures consistent screening quality</li>
              <li>• Speeds up screening process</li>
              <li>• Immediate flagging of high-risk cases</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex gap-3">
          <button
            onClick={() => onNavigate('screening_form')}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Start Guided Screening
          </button>
          <button
            onClick={() => onNavigate('bots_hub')}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
