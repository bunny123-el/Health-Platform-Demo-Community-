import { PageHeader } from './PageHeader';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Send, Plus, Clock, Paperclip, Image as ImageIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const MOCK_PATIENT = {
  name: 'Ravi Kumar',
  age: '8 years',
  email: 'ravi.parent@example.com'
};

const MOCK_APPOINTMENT = {
  id: 'APT-101',
  patientName: MOCK_PATIENT.name,
  patientEmail: MOCK_PATIENT.email,
  doctorId: 'DR-DEMO',
  doctorName: 'Dr. Sarah Wilson'
};

export function TeleconsultStub({ onNavigate, formData }) {
  // Get patient data from formData (passed from navigation) or use mock data
  const patient = formData?.patient || formData?.appointment || {
    name: formData?.patientName || MOCK_PATIENT.name,
    age: formData?.patientAge || formData?.age || MOCK_PATIENT.age,
    email: formData?.patientEmail || formData?.email || MOCK_PATIENT.email,
    _id: formData?.patientId || formData?._id
  };

  const appointment = formData?.appointment || {
    id: formData?.appointmentId || MOCK_APPOINTMENT.id,
    patientName: patient.name || patient.patientName,
    patientEmail: patient.email || patient.patientEmail,
    doctorId: formData?.doctorId || 'DR-DEMO',
    doctorName: formData?.doctorName || 'Dr. Sarah Wilson'
  };
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { from: 'patient', text: 'My child has been squinting for 2 weeks.', time: '10:01' },
    { from: 'doctor', text: 'Please upload a close-up photo of the eyes.', time: '10:02' },
    { from: 'patient', text: 'I will upload the photo now.', time: '10:03' }
  ]);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [duration, setDuration] = useState(0);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  
  const localVideoRef = useRef(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);

    // Simulate patient sending photo after 5 seconds if not already present
    const photoTimer = setTimeout(() => {
      const hasPhoto = messages.some(m => m.type === 'image');
      if (!hasPhoto) {
        const newMsg = {
          from: 'patient',
          type: 'image',
          text: 'Shared a photo',
          imageUrl: 'https://images.unsplash.com/photo-1597248374161-426f0d6d2fc9?auto=format&fit=crop&w=300&q=80', // Eye closeup placeholder
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newMsg]);
      }
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(photoTimer);
    };
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Camera handling
  useEffect(() => {
    let stream = null;

    async function enableStream() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing media devices:", err);
      }
    }

    if (!isVideoOff) {
      enableStream();
    } else {
      if (localVideoRef.current) {
        const tracks = localVideoRef.current.srcObject?.getTracks();
        tracks?.forEach(track => track.stop());
        localVideoRef.current.srcObject = null;
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isVideoOff]);

  // Toggle Mute
  useEffect(() => {
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      const audioTracks = localVideoRef.current.srcObject.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = !isMuted;
      });
    }
  }, [isMuted]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { from: 'doctor', text: message, time: currentTime };
    
    setMessages(prev => [...prev, newMsg]);
    setMessage('');

    // Simulate patient reply
    setTimeout(() => {
      const replies = [
        "Okay, I understand.",
        "Can you repeat that?",
        "The connection is a bit unstable.",
        "Yes, we have been using the drops.",
        "Thank you, doctor."
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const replyMsg = { 
        from: 'patient', 
        text: randomReply, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 2000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newMsg = { 
        from: 'doctor', 
        type: 'image',
        text: 'Shared a file',
        imageUrl: URL.createObjectURL(file),
        time: currentTime 
      };
      setMessages(prev => [...prev, newMsg]);
      setShowAttachMenu(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <PageHeader
        title="Teleconsult — Video Call"
        subtitle={`Live Session with ${patient.name || patient.patientName || 'Patient'} (${patient.age || patient.patientAge || 'N/A'})`}
        onBack={() => onNavigate(formData?.returnTo || 'doctor_appointments')}
        className="text-white"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Window */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg overflow-hidden relative shadow-2xl">
              {/* Main Video (Patient - Simulated) */}
              <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative">
                <Video className="w-32 h-32 text-gray-600 animate-pulse" />
                <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg text-sm flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Patient: {patient.name || patient.patientName || 'Patient'}
                </div>
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-lg text-sm flex items-center animate-pulse">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatTime(duration)}
                </div>
                <div className="absolute bottom-4 left-4 text-white bg-black bg-opacity-40 px-2 py-1 rounded text-xs">
                  Network: Excellent
                </div>
              </div>

              {/* Self Video (Picture-in-Picture) */}
              <div className="absolute bottom-24 right-8 w-48 h-36 bg-black rounded-lg overflow-hidden border-2 border-gray-600 shadow-lg">
                {!isVideoOff ? (
                  <video 
                    ref={localVideoRef}
                    autoPlay 
                    muted 
                    playsInline
                    className="w-full h-full object-cover transform scale-x-[-1]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-800">
                     <div className="text-center">
                       <VideoOff className="w-8 h-8 text-gray-500 mx-auto mb-1" />
                       <span className="text-gray-500 text-xs">Camera Off</span>
                     </div>
                  </div>
                )}
                <div className="absolute bottom-2 left-2 text-white text-xs bg-black bg-opacity-50 px-1 rounded">
                  You {isMuted && '(Muted)'}
                </div>
              </div>

              {/* Video Controls */}
              <div className="bg-gray-800 p-6 flex justify-center gap-6 border-t border-gray-700">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`${isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-500'} text-white p-4 rounded-full transition-all transform hover:scale-105 shadow-lg`}
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => setIsVideoOff(!isVideoOff)}
                  className={`${isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-500'} text-white p-4 rounded-full transition-all transform hover:scale-105 shadow-lg`}
                  title={isVideoOff ? "Turn Video On" : "Turn Video Off"}
                >
                  {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </button>
                <button
                  onClick={() => {
                    if (confirm('End teleconsultation?')) {
                      onNavigate('doctor_appointments');
                    }
                  }}
                  className="bg-red-600 text-white p-4 rounded-full hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg"
                  title="End Call"
                >
                  <PhoneOff className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <button
                onClick={() => onNavigate('add_prescription_modal', { 
                  appointment: appointment,
                  patient: patient,
                  patientId: patient._id || patient.patientId,
                  returnTo: 'teleconsult_stub',
                  formData: formData
                })}
                className="bg-blue-600 text-white px-6 py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center shadow-lg font-medium"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Prescription
              </button>
              <button
                onClick={() => onNavigate('doctor_appointments')}
                className="bg-gray-700 text-white px-6 py-4 rounded-xl hover:bg-gray-600 transition-colors shadow-lg font-medium"
              >
                Return to Dashboard
              </button>
            </div>
          </div>

          {/* Chat Panel */}
          <div className="lg:col-span-1 h-[600px]">
            <div className="bg-white rounded-xl shadow-lg border h-full flex flex-col overflow-hidden">
              <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                <h3 className="text-gray-900 font-semibold">Live Chat</h3>
                <span className="text-xs text-green-600 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                  Online
                </span>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.from === 'doctor' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                        msg.from === 'doctor'
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                      }`}
                    >
                      {msg.type === 'image' ? (
                        <div className="mb-1">
                          <img src={msg.imageUrl} alt="Shared" className="rounded-lg max-h-48 object-cover cursor-pointer hover:opacity-90" onClick={() => window.open(msg.imageUrl, '_blank')} />
                        </div>
                      ) : null}
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-[10px] mt-1 text-right ${msg.from === 'doctor' ? 'text-blue-100' : 'text-gray-400'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 border-t bg-white">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                   <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                    title="Attach file"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileUpload}
                  />
                  
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                  />
                  <button 
                    type="submit"
                    disabled={!message.trim()}
                    className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
