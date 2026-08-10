import React from 'react';
import { User, MessageSquare, Edit, Download, Heart } from 'lucide-react';

interface Patient {
  name: string;
  id: string;
  age: string;
  klass: string;
  blood: string;
  contact: string;
}

export function PatientRecord({
  patient: initialPatient
}: { patient?: any }) {
  // Normalize patient data structure
  const patient = {
    name: initialPatient?.name || initialPatient?.patientName || 'Unknown Student',
    id: initialPatient?.id || initialPatient?._id || initialPatient?.patientId || 'N/A',
    age: initialPatient?.age || initialPatient?.patientAge || 'N/A',
    klass: initialPatient?.grade || initialPatient?.klass || 'N/A',
    blood: initialPatient?.bloodGroup || initialPatient?.blood || 'N/A',
    contact: initialPatient?.phone || initialPatient?.patientPhone || initialPatient?.email || initialPatient?.patientEmail || 'N/A'
  };
  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white mr-4 shadow-md">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{patient.name}</h2>
            <p className="text-sm text-gray-500">ID: {patient.id}</p>
            <div className="mt-2 flex space-x-2">
              <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">Class {patient.klass}</span>
              <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full">{patient.blood}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button className="inline-flex items-center px-3 py-2 bg-white border rounded-lg shadow-sm text-sm hover:bg-gray-50">
            <MessageSquare className="w-4 h-4 mr-2 text-gray-600" />
            Message
          </button>
          <button className="inline-flex items-center px-3 py-2 bg-indigo-600 text-white rounded-lg shadow-sm text-sm hover:brightness-95">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="p-3 bg-gradient-to-br from-white to-gray-50 rounded-lg border">
          <p className="text-xs text-gray-500">Age</p>
          <p className="text-sm font-medium text-gray-900">{patient.age}</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-white to-gray-50 rounded-lg border">
          <p className="text-xs text-gray-500">Contact</p>
          <p className="text-sm font-medium text-gray-900">{patient.contact}</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-white to-gray-50 rounded-lg border">
          <p className="text-xs text-gray-500">Latest Vitals</p>
          <p className="text-sm font-medium text-gray-900">BP: 100/60 • HR: 86</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-white to-gray-50 rounded-lg border">
          <p className="text-xs text-gray-500">Status</p>
          <p className="text-sm font-medium text-green-600 flex items-center"><Heart className="w-4 h-4 mr-2 text-red-500" /> Stable</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">No active medications • No known allergies</div>
        <div className="flex items-center space-x-2">
          <button className="text-sm px-3 py-2 bg-white border rounded-lg hover:bg-gray-50 inline-flex items-center">
            <Download className="w-4 h-4 mr-2" /> Export
          </button>
        </div>
      </div>
    </div>
  );
}

export default PatientRecord;
