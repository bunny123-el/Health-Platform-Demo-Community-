import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, User, Phone, Mail, FileText, Building2, CheckCircle, XCircle } from 'lucide-react';

export function HospitalDashboard({ onNavigate }) {
    const [pendingAppointments, setPendingAppointments] = useState([]);
    const [approvedAppointments, setApprovedAppointments] = useState([]);
    const [rejectedAppointments, setRejectedAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pending');

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/appointments');
            const data = await response.json();

            // Separate appointments by hospital approval status
            const pending = data.items.filter(apt => apt.hospitalApprovalStatus === 'pending');
            const approved = data.items.filter(apt => apt.hospitalApprovalStatus === 'approved');
            const rejected = data.items.filter(apt => apt.hospitalApprovalStatus === 'rejected');

            setPendingAppointments(pending);
            setApprovedAppointments(approved);
            setRejectedAppointments(rejected);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching appointments:', err);
            setLoading(false);
        }
    };

    const handleApprove = async (appointmentId) => {
        const notes = prompt('Add approval notes (optional):');

        try {
            const response = await fetch(
                `http://localhost:3000/api/appointments/${appointmentId}/hospital-approve`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        reviewedBy: 'Health Office Coordinator',
                        notes: notes || 'Approved by hospital'
                    })
                }
            );

            if (response.ok) {
                alert('✅ Appointment approved! It will now appear in Doctor section.');
                fetchAppointments();
            } else {
                const error = await response.json();
                alert('Failed to approve: ' + error.message);
            }
        } catch (err) {
            console.error('Error approving:', err);
            alert('Failed to approve appointment');
        }
    };

    const handleReject = async (appointmentId) => {
        const reason = prompt('Enter rejection reason (required):');
        if (!reason || reason.trim() === '') {
            alert('Rejection reason is required');
            return;
        }

        const notes = prompt('Add additional notes (optional):');

        try {
            const response = await fetch(
                `http://localhost:3000/api/appointments/${appointmentId}/hospital-reject`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        reviewedBy: 'Health Office Coordinator',
                        reason: reason,
                        notes: notes || ''
                    })
                }
            );

            if (response.ok) {
                alert('❌ Appointment rejected');
                fetchAppointments();
            } else {
                const error = await response.json();
                alert('Failed to reject: ' + error.message);
            }
        } catch (err) {
            console.error('Error rejecting:', err);
            alert('Failed to reject appointment');
        }
    };

    const AppointmentCard = ({ apt, showActions = false }) => (
        <Card className={`mb-4 ${apt.hospitalApprovalStatus === 'pending' ? 'border-l-4 border-l-yellow-500' :
            apt.hospitalApprovalStatus === 'approved' ? 'border-l-4 border-l-green-500' :
                'border-l-4 border-l-red-500'
            }`}>
            <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                    <div className="flex-1 space-y-3">
                        {/* Patient Info */}
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5 text-blue-600" />
                            <h3 className="font-semibold text-lg">
                                {apt.patientName || 'Unknown Student'}
                            </h3>
                            {apt.patientAge && (
                                <Badge variant="outline">{apt.patientAge} years</Badge>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                            {apt.patientPhone && (
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    <span>{apt.patientPhone}</span>
                                </div>
                            )}
                            {apt.patientEmail && (
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    <span>{apt.patientEmail}</span>
                                </div>
                            )}
                        </div>

                        {/* Appointment Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center gap-2 text-gray-700">
                                <Calendar className="h-4 w-4 text-blue-600" />
                                <span><strong>Date:</strong> {new Date(apt.appointmentDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                                <Clock className="h-4 w-4 text-blue-600" />
                                <span><strong>Time:</strong> {apt.appointmentTime}</span>
                            </div>
                        </div>

                        <div className="text-sm text-gray-700">
                            <strong>Doctor:</strong> {apt.doctorId}
                        </div>

                        <div className="text-sm text-gray-700">
                            <strong>Consultation Type:</strong> {apt.consultType}
                        </div>

                        {apt.reason && (
                            <div className="flex items-start gap-2 text-sm text-gray-700">
                                <FileText className="h-4 w-4 mt-0.5 text-blue-600" />
                                <div>
                                    <strong>Reason:</strong> {apt.reason}
                                </div>
                            </div>
                        )}

                        {/* Review Info */}
                        {apt.hospitalReviewedBy && (
                            <div className="mt-3 pt-3 border-t text-sm text-gray-600">
                                <div><strong>Reviewed by:</strong> {apt.hospitalReviewedBy}</div>
                                {apt.hospitalReviewedAt && (
                                    <div><strong>Reviewed at:</strong> {new Date(apt.hospitalReviewedAt).toLocaleString()}</div>
                                )}
                                {apt.hospitalNotes && (
                                    <div><strong>Notes:</strong> {apt.hospitalNotes}</div>
                                )}
                                {apt.rejectionReason && (
                                    <div className="text-red-600"><strong>Rejection Reason:</strong> {apt.rejectionReason}</div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    {showActions && (
                        <div className="flex flex-col gap-2 ml-4">
                            <Button
                                onClick={() => handleApprove(apt._id)}
                                className="bg-green-600 hover:bg-green-700 text-white"
                                size="sm"
                            >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve
                            </Button>
                            <Button
                                onClick={() => handleReject(apt._id)}
                                variant="destructive"
                                size="sm"
                            >
                                <XCircle className="h-4 w-4 mr-1" />
                                Reject
                            </Button>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Building2 className="h-8 w-8 text-purple-600" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Health Office Review Hub</h1>
                                <p className="text-sm text-gray-600">Vetting student medical requests for campus care</p>
                            </div>
                        </div>
                        <Button onClick={() => onNavigate('home')} variant="outline">
                            Back to Home
                        </Button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="max-w-7xl mx-auto px-6 py-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Card className="bg-yellow-50 border-yellow-200">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-yellow-800">Pending Review</p>
                                    <p className="text-3xl font-bold text-yellow-900">{pendingAppointments.length}</p>
                                </div>
                                <Clock className="h-10 w-10 text-yellow-600" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-green-50 border-green-200">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-green-800">Approved</p>
                                    <p className="text-3xl font-bold text-green-900">{approvedAppointments.length}</p>
                                </div>
                                <CheckCircle className="h-10 w-10 text-green-600" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-red-50 border-red-200">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-red-800">Rejected</p>
                                    <p className="text-3xl font-bold text-red-900">{rejectedAppointments.length}</p>
                                </div>
                                <XCircle className="h-10 w-10 text-red-600" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-lg shadow">
                    <div className="border-b">
                        <div className="flex gap-4 px-6">
                            <button
                                onClick={() => setActiveTab('pending')}
                                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'pending'
                                    ? 'border-yellow-500 text-yellow-700'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Pending ({pendingAppointments.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('approved')}
                                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'approved'
                                    ? 'border-green-500 text-green-700'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Approved ({approvedAppointments.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('rejected')}
                                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'rejected'
                                    ? 'border-red-500 text-red-700'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                Rejected ({rejectedAppointments.length})
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {loading ? (
                            <div className="text-center py-12">
                                <p className="text-gray-500">Loading appointments...</p>
                            </div>
                        ) : (
                            <>
                                {activeTab === 'pending' && (
                                    <div>
                                        {pendingAppointments.length === 0 ? (
                                            <div className="text-center py-12">
                                                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                                <p className="text-gray-500">No pending student requests to review</p>
                                            </div>
                                        ) : (
                                            pendingAppointments.map((apt) => (
                                                <AppointmentCard key={apt._id} apt={apt} showActions={true} />
                                            ))
                                        )}
                                    </div>
                                )}

                                {activeTab === 'approved' && (
                                    <div>
                                        {approvedAppointments.length === 0 ? (
                                            <div className="text-center py-12">
                                                <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                                <p className="text-gray-500">No approved appointments yet</p>
                                            </div>
                                        ) : (
                                            approvedAppointments.map((apt) => (
                                                <AppointmentCard key={apt._id} apt={apt} showActions={false} />
                                            ))
                                        )}
                                    </div>
                                )}

                                {activeTab === 'rejected' && (
                                    <div>
                                        {rejectedAppointments.length === 0 ? (
                                            <div className="text-center py-12">
                                                <XCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                                <p className="text-gray-500">No rejected appointments</p>
                                            </div>
                                        ) : (
                                            rejectedAppointments.map((apt) => (
                                                <AppointmentCard key={apt._id} apt={apt} showActions={false} />
                                            ))
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
