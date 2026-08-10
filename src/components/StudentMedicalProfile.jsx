import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Pill, AlertCircle, Users, TrendingUp, QrCode, Phone } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function StudentMedicalProfile({ onNavigate, formData }) {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStudentData();
    }, [formData]);

    const loadStudentData = async () => {
        if (formData?.studentId) {
            try {
                const res = await fetch(`/api/students/${formData.studentId}`);
                const data = await res.json();
                setStudent(data);
            } catch (err) {
                console.error('Error loading student:', err);
            }
        }
        setLoading(false);
    };

    if (loading) {
        return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    }

    if (!student) {
        return (
            <div className="p-8">
                <button onClick={() => onNavigate('school_roster')} className="mb-4 flex items-center text-purple-600 hover:text-purple-700">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Roster
                </button>
                <div className="text-center py-12 text-gray-500">No student data found</div>
            </div>
        );
    }

    // Prepare growth chart data
    const growthData = (student.growthRecords || []).map(record => ({
        date: new Date(record.date).toLocaleDateString(),
        height: record.heightCm || 0,
        weight: record.weightKg || 0,
        bmi: record.bmi || 0
    }));

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            {/* Header */}
            <div className="mb-6">
                <button onClick={() => onNavigate('school_roster')} className="mb-4 flex items-center text-purple-600 hover:text-purple-700">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Roster
                </button>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Medical Profile</h1>
                        <p className="text-gray-500 mt-1">{student.firstName} {student.lastName}</p>
                    </div>
                    <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2">
                        <QrCode className="w-4 h-4" />
                        Health Card
                    </button>
                </div>
            </div>

            {/* Basic Info Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-sm text-gray-500">Blood Type</div>
                        <div className="text-2xl font-bold text-red-600">{student.bloodType || 'Not Set'}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-sm text-gray-500">Grade</div>
                        <div className="text-2xl font-bold text-purple-600">{student.grade || 'N/A'}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-sm text-gray-500">Roll Number</div>
                        <div className="text-2xl font-bold text-gray-900">{student.rollNumber || 'N/A'}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Allergies */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                            Allergies
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {student.allergies && student.allergies.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {student.allergies.map((allergy, idx) => (
                                    <Badge key={idx} className="bg-red-100 text-red-700 border-red-200">
                                        {allergy}
                                    </Badge>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">No allergies recorded</p>
                        )}
                    </CardContent>
                </Card>

                {/* Chronic Conditions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Heart className="w-5 h-5 text-orange-500" />
                            Chronic Conditions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {student.chronicConditions && student.chronicConditions.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {student.chronicConditions.map((condition, idx) => (
                                    <Badge key={idx} className="bg-orange-100 text-orange-700 border-orange-200">
                                        {condition}
                                    </Badge>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">No chronic conditions recorded</p>
                        )}
                    </CardContent>
                </Card>

                {/* Current Medications */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Pill className="w-5 h-5 text-blue-500" />
                            Current Medications
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {student.currentMedications && student.currentMedications.length > 0 ? (
                            <div className="space-y-3">
                                {student.currentMedications.map((med, idx) => (
                                    <div key={idx} className="border rounded-lg p-4 bg-blue-50 border-blue-200">
                                        <div className="font-semibold text-blue-900">{med.name}</div>
                                        <div className="text-sm text-blue-700 mt-1">
                                            <span className="font-medium">Dosage:</span> {med.dosage} |
                                            <span className="font-medium ml-2">Frequency:</span> {med.frequency}
                                        </div>
                                        {med.prescribedBy && (
                                            <div className="text-xs text-blue-600 mt-1">Prescribed by: {med.prescribedBy}</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">No current medications</p>
                        )}
                    </CardContent>
                </Card>

                {/* Emergency Contacts */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-green-500" />
                            Emergency Contacts
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {student.emergencyContacts && student.emergencyContacts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {student.emergencyContacts.map((contact, idx) => (
                                    <div key={idx} className="border rounded-lg p-4 bg-green-50 border-green-200">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="font-semibold text-green-900">{contact.name}</div>
                                                <div className="text-sm text-green-700">{contact.relationship}</div>
                                                <div className="flex items-center gap-2 mt-2 text-sm text-green-800">
                                                    <Phone className="w-4 h-4" />
                                                    {contact.phone}
                                                </div>
                                            </div>
                                            {contact.isPrimary && (
                                                <Badge className="bg-green-600 text-white">Primary</Badge>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">No emergency contacts recorded</p>
                        )}
                    </CardContent>
                </Card>

                {/* Growth Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-purple-500" />
                            Growth Tracking
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {growthData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={growthData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="height" stroke="#8b5cf6" name="Height (cm)" />
                                    <Line type="monotone" dataKey="weight" stroke="#3b82f6" name="Weight (kg)" />
                                    <Line type="monotone" dataKey="bmi" stroke="#f59e0b" name="BMI" />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <p className="text-gray-500 text-sm text-center py-12">No growth records available</p>
                        )}
                    </CardContent>
                </Card>

                {/* Family Medical History */}
                {student.familyMedicalHistory && (
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Family Medical History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 whitespace-pre-wrap">{student.familyMedicalHistory}</p>
                        </CardContent>
                    </Card>
                )}

                {/* Medical Notes */}
                {student.medicalNotes && (
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Medical Notes</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-700 whitespace-pre-wrap">{student.medicalNotes}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
