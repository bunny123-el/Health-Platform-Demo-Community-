import React, { useState, useEffect } from 'react';
import { ArrowLeft, Syringe, Plus, Calendar, User, Check } from 'lucide-react';
import { API_BASE } from '../utils/api';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function VaccinationManagement({ onNavigate }) {
    const [students, setStudents] = useState([]);
    const [vaccinations, setVaccinations] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState('');
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        vaccineName: '',
        doseNumber: 1,
        dateAdministered: new Date().toISOString().split('T')[0],
        status: 'complete',
        administeredBy: 'School Nurse',
        batchNumber: '',
        notes: ''
    });

    const commonVaccines = [
        'BCG', 'Hepatitis B', 'DTP', 'Polio (OPV)', 'MMR',
        'Typhoid', 'HPV', 'Varicella', 'Influenza', 'COVID-19'
    ];

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [studentsRes, vaccRes] = await Promise.all([
                fetch(`${API_BASE}/api/students?limit=500`),
                fetch(`${API_BASE}/api/vaccinations?limit=500`)
            ]);

            const studentsData = await studentsRes.json();
            const vaccData = await vaccRes.json();

            console.log('Loaded students:', studentsData.items?.length || 0, 'students');
            console.log('Loaded vaccinations:', vaccData.items?.length || 0, 'vaccinations');

            setStudents(studentsData.items || []);
            setVaccinations(vaccData.items || []);
        } catch (err) {
            console.error('Error loading data:', err);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${API_BASE}/api/vaccinations`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    studentId: selectedStudent
                })
            });

            if (res.ok) {
                alert('Vaccination record added successfully!');
                setShowAddForm(false);
                setSelectedStudent('');
                setFormData({
                    vaccineName: '',
                    doseNumber: 1,
                    dateAdministered: new Date().toISOString().split('T')[0],
                    status: 'complete',
                    administeredBy: 'School Nurse',
                    batchNumber: '',
                    notes: ''
                });
                loadData();
            } else {
                alert('Failed to add vaccination record');
            }
        } catch (err) {
            console.error('Error adding vaccination:', err);
            alert('Error adding vaccination record');
        }
    };

    const getStudentVaccinations = (studentId) => {
        return vaccinations.filter(v => v.studentId === studentId);
    };

    const getStudentName = (studentId) => {
        const student = students.find(s => s._id === studentId);
        return student ? `${student.firstName} ${student.lastName}` : 'Unknown';
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button onClick={() => onNavigate('vaccination_dashboard')} className="mb-4 flex items-center text-green-600 hover:text-green-700">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Dashboard
                    </button>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Vaccination Management</h1>
                            <p className="text-gray-500 mt-1">Add and manage student vaccination records</p>
                        </div>
                        <button
                            onClick={() => {
                                setShowAddForm(!showAddForm);
                                if (!showAddForm) {
                                    // Reload data when opening form to get latest students
                                    loadData();
                                }
                            }}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Add Vaccination Record
                        </button>
                    </div>
                </div>

                {/* Add Form */}
                {showAddForm && (
                    <Card className="mb-6 border-green-200">
                        <CardHeader>
                            <CardTitle className="text-green-700">Add Vaccination Record</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Student Selection */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Select Student *
                                        </label>
                                        <select
                                            required
                                            value={selectedStudent}
                                            onChange={(e) => setSelectedStudent(e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        >
                                            <option value="">
                                                {students.length === 0
                                                    ? 'No students found - Please add students first'
                                                    : 'Choose a student'}
                                            </option>
                                            {students.map(student => (
                                                <option key={student._id} value={student._id}>
                                                    {student.firstName} {student.lastName} - Grade {student.grade}
                                                </option>
                                            ))}
                                        </select>
                                        {students.length === 0 && (
                                            <p className="text-sm text-amber-600 mt-2">
                                                ⚠️ No students in database. Go to Student Management to add students first.
                                            </p>
                                        )}
                                    </div>

                                    {/* Vaccine Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Vaccine Name *
                                        </label>
                                        <select
                                            required
                                            value={formData.vaccineName}
                                            onChange={(e) => setFormData({ ...formData, vaccineName: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        >
                                            <option value="">Select vaccine</option>
                                            {commonVaccines.map(vaccine => (
                                                <option key={vaccine} value={vaccine}>{vaccine}</option>
                                            ))}
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    {/* Dose Number */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Dose Number *
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            min="1"
                                            max="5"
                                            value={formData.doseNumber}
                                            onChange={(e) => setFormData({ ...formData, doseNumber: parseInt(e.target.value) })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>

                                    {/* Date Administered */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Date Administered *
                                        </label>
                                        <input
                                            type="date"
                                            required
                                            value={formData.dateAdministered}
                                            onChange={(e) => setFormData({ ...formData, dateAdministered: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>

                                    {/* Administered By */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Administered By
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.administeredBy}
                                            onChange={(e) => setFormData({ ...formData, administeredBy: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>

                                    {/* Batch Number */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Batch Number
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.batchNumber}
                                            onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                            placeholder="e.g., BAT12345"
                                        />
                                    </div>
                                </div>

                                {/* Notes */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Notes
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                        placeholder="Any additional notes or observations..."
                                    />
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                    >
                                        Save Vaccination Record
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowAddForm(false)}
                                        className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Student Vaccination List */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="w-5 h-5 text-green-500" />
                            Student Vaccination Records
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-gray-500">Loading...</div>
                        ) : students.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">No students found</div>
                        ) : (
                            <div className="space-y-4">
                                {students.map(student => {
                                    const studentVaccs = getStudentVaccinations(student._id);
                                    return (
                                        <div key={student._id} className="border rounded-lg p-4 bg-gray-50">
                                            <div className="flex items-center justify-between mb-3">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">
                                                        {student.firstName} {student.lastName}
                                                    </h3>
                                                    <p className="text-sm text-gray-600">
                                                        Grade {student.grade} • Roll No: {student.rollNumber}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge className="bg-green-100 text-green-700">
                                                        {studentVaccs.length} Vaccinations
                                                    </Badge>
                                                </div>
                                            </div>

                                            {studentVaccs.length > 0 ? (
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                                    {studentVaccs.map(vacc => (
                                                        <div key={vacc._id} className="bg-white border border-green-200 rounded p-3">
                                                            <div className="flex items-start justify-between">
                                                                <div className="flex items-center gap-2">
                                                                    <Syringe className="w-4 h-4 text-green-600" />
                                                                    <div>
                                                                        <div className="font-medium text-gray-900">{vacc.vaccineName}</div>
                                                                        <div className="text-xs text-gray-600">Dose {vacc.doseNumber}</div>
                                                                    </div>
                                                                </div>
                                                                <Check className="w-4 h-4 text-green-600" />
                                                            </div>
                                                            <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                                                                <Calendar className="w-3 h-3" />
                                                                {new Date(vacc.dateAdministered).toLocaleDateString()}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-sm text-gray-500 italic">No vaccination records yet</div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
