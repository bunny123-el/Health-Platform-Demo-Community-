import React, { useState, useEffect } from 'react';
import { ArrowLeft, FileText, AlertOctagon, Camera, Send } from 'lucide-react';
import { API_BASE } from '../utils/api';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function IncidentReportForm({ onNavigate }) {
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        incidentType: 'injury',
        severity: 'minor',
        description: '',
        location: '',
        witnessedBy: '',
        treatmentGiven: '',
        followUpRequired: false,
        parentNotified: false
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        try {
            const res = await fetch(`${API_BASE}/api/students?limit=500`);
            const data = await res.json();
            setStudents(data.items || []);
        } catch (err) {
            console.error('Error loading students:', err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const selectedStudent = students.find(s => s._id === formData.studentId);
            const incidentData = {
                ...formData,
                studentName: selectedStudent ? `${selectedStudent.firstName} ${selectedStudent.lastName}` : '',
                dateTime: new Date(),
                reportedBy: 'School Nurse', // Could be from auth context
                parentNotifiedAt: formData.parentNotified ? new Date() : null,
                notificationMethod: formData.parentNotified ? 'phone' : ''
            };

            const res = await fetch(`${API_BASE}/api/incidents`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(incidentData)
            });

            if (res.ok) {
                alert('Incident reported successfully!');
                onNavigate('incident_timeline');
            } else {
                alert('Failed to submit incident report');
            }
        } catch (err) {
            console.error('Error submitting:', err);
            alert('Error submitting incident report');
        }
        setSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button onClick={() => onNavigate('school_home')} className="mb-4 flex items-center text-red-600 hover:text-red-700">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-red-100 rounded-lg">
                            <AlertOctagon className="w-8 h-8 text-red-600" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Report Incident</h1>
                            <p className="text-gray-500">Document health incidents and injuries</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <Card>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Student Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Student *
                                </label>
                                <select
                                    required
                                    value={formData.studentId}
                                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                >
                                    <option value="">Select a student</option>
                                    {students.map(student => (
                                        <option key={student._id} value={student._id}>
                                            {student.firstName} {student.lastName} - Grade {student.grade}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Incident Type */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Incident Type *
                                    </label>
                                    <select
                                        required
                                        value={formData.incidentType}
                                        onChange={(e) => setFormData({ ...formData, incidentType: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                    >
                                        <option value="injury">Injury</option>
                                        <option value="illness">Illness</option>
                                        <option value="accident">Accident</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Severity *
                                    </label>
                                    <select
                                        required
                                        value={formData.severity}
                                        onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                    >
                                        <option value="minor">Minor</option>
                                        <option value="moderate">Moderate</option>
                                        <option value="severe">Severe</option>
                                    </select>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Description *
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                    placeholder="Describe what happened..."
                                />
                            </div>

                            {/* Location & Witness */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                        placeholder="e.g., Playground, Classroom"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Witnessed By
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.witnessedBy}
                                        onChange={(e) => setFormData({ ...formData, witnessedBy: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                        placeholder="Teacher/Staff name"
                                    />
                                </div>
                            </div>

                            {/* Treatment Given */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Treatment Given
                                </label>
                                <textarea
                                    rows={3}
                                    value={formData.treatmentGiven}
                                    onChange={(e) => setFormData({ ...formData, treatmentGiven: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                                    placeholder="First aid administered, medication given, etc."
                                />
                            </div>

                            {/* Checkboxes */}
                            <div className="space-y-3">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.parentNotified}
                                        onChange={(e) => setFormData({ ...formData, parentNotified: e.target.checked })}
                                        className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                                    />
                                    <span className="text-sm text-gray-700">Parent/Guardian has been notified</span>
                                </label>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.followUpRequired}
                                        onChange={(e) => setFormData({ ...formData, followUpRequired: e.target.checked })}
                                        className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                                    />
                                    <span className="text-sm text-gray-700">Follow-up required</span>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 flex items-center justify-center gap-2 font-medium"
                                >
                                    <Send className="w-5 h-5" />
                                    {submitting ? 'Submitting...' : 'Submit Incident Report'}
                                </button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
