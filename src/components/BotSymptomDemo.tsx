import { useState } from 'react';
import { PageId } from '../App';
import { X, Calendar } from 'lucide-react';

interface BotSymptomDemoProps {
  onNavigate: (page: PageId) => void;
}

export function BotSymptomDemo({ onNavigate }: BotSymptomDemoProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    symptom: '',
    duration: ''
  });

  const handleNext = () => {
    setStep(step + 1);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">Symptom Checker Bot</h2>
            <p className="text-gray-600 text-sm mt-1">Answer a few questions about your symptoms</p>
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
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Step {step} of 3</span>
              <span className="text-gray-600 text-sm">{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Flow */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-gray-900">What is the main symptom?</h3>
              <div className="space-y-2">
                {['Fever and sore throat', 'Cough and cold', 'Headache', 'Stomach pain'].map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => {
                      setAnswers({ ...answers, symptom });
                      handleNext();
                    }}
                    className="w-full bg-gray-50 border rounded-lg p-4 hover:bg-blue-50 hover:border-blue-500 transition-colors text-left"
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-gray-900">How long have you had these symptoms?</h3>
              <div className="space-y-2">
                {['Less than 24 hours', '1-3 days', '4-7 days', 'More than a week'].map((duration) => (
                  <button
                    key={duration}
                    onClick={() => {
                      setAnswers({ ...answers, duration });
                      handleNext();
                    }}
                    className="w-full bg-gray-50 border rounded-lg p-4 hover:bg-blue-50 hover:border-blue-500 transition-colors text-left"
                  >
                    {duration}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-green-900 mb-3">Recommendation</h3>
                <p className="text-green-800 mb-4">
                  Based on your symptoms (<strong>{answers.symptom}</strong>) for <strong>{answers.duration}</strong>, 
                  here's what we recommend:
                </p>
                <div className="space-y-2 text-green-800 text-sm">
                  <p>✓ Book a teleconsult or visit clinic if symptoms persist</p>
                  <p>✓ Stay hydrated and get adequate rest</p>
                  <p>✓ Monitor temperature regularly</p>
                  <p className="text-red-700 mt-3">
                    ⚠ <strong>Seek immediate care if:</strong> Breathing difficulty, high fever &gt; 39°C, 
                    severe pain, or symptoms worsen rapidly
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 text-sm">
                  <strong>Disclaimer:</strong> This is educational guidance only. Always consult a healthcare 
                  professional for proper diagnosis and treatment.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex gap-3">
          {step === 3 && (
            <button
              onClick={() => onNavigate('book_appointment')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Appointment
            </button>
          )}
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