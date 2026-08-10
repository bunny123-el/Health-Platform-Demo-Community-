import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Send, Plus } from 'lucide-react';
import { useState } from 'react';

interface TeleconsultStubProps {
  onNavigate: (page: PageId) => void;
  formData?: any;
}

export function TeleconsultStub({ onNavigate, formData }: TeleconsultStubProps) {
  const [message, setMessage] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const chatMessages = [
    { from: 'patient', text: 'My child has been squinting for 2 weeks.', time: '10:01' },
    { from: 'doctor', text: 'Please upload a close-up photo of the eyes.', time: '10:02' },
    { from: 'patient', text: 'I will upload the photo now.', time: '10:03' }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <PageHeader
        title="Teleconsult — Demo"
        subtitle="Front-end video/chat demo (no real video backend)"
        onBack={() => onNavigate('doctor_appointments')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Window */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg overflow-hidden">
              {/* Main Video */}
              <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative">
                <Video className="w-24 h-24 text-gray-600" />
                <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg text-sm">
                  Patient: Mr. Kumar
                </div>
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-lg text-sm animate-pulse">
                  ● LIVE
                </div>
              </div>

              {/* Self Video (Picture-in-Picture) */}
              <div className="absolute bottom-24 right-8 w-48 h-36 bg-gray-700 rounded-lg flex items-center justify-center border-2 border-gray-600">
                <Video className="w-12 h-12 text-gray-500" />
                <div className="absolute bottom-2 left-2 text-white text-xs">
                  You (Dr. Demo)
                </div>
              </div>

              {/* Video Controls */}
              <div className="bg-gray-800 p-4 flex justify-center gap-4">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`${isMuted ? 'bg-red-600' : 'bg-gray-700'} text-white p-4 rounded-full hover:bg-opacity-80 transition-colors`}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => setIsVideoOff(!isVideoOff)}
                  className={`${isVideoOff ? 'bg-red-600' : 'bg-gray-700'} text-white p-4 rounded-full hover:bg-opacity-80 transition-colors`}
                >
                  {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => {
                    if (confirm('End teleconsultation?')) {
                      onNavigate('doctor_appointments');
                    }
                  }}
                  className="bg-red-600 text-white p-4 rounded-full hover:bg-red-700 transition-colors"
                >
                  <PhoneOff className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => onNavigate('add_prescription_modal')}
                className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Prescription
              </button>
              <button
                onClick={() => onNavigate('doctor_appointments')}
                className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                End Consultation
              </button>
            </div>
          </div>

          {/* Chat Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border h-full flex flex-col">
              <div className="p-4 border-b">
                <h3 className="text-gray-900">Chat</h3>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.from === 'doctor' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs rounded-lg p-3 ${
                        msg.from === 'doctor'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.from === 'doctor' ? 'text-blue-200' : 'text-gray-500'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
