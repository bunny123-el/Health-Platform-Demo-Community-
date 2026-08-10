import React, { useState, useEffect } from 'react';
import { ArrowLeft, AlertOctagon, Clock, MapPin, User } from 'lucide-react';
import { API_BASE } from '../utils/api';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function IncidentTimeline({ onNavigate }) {
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadIncidents();
    }, []);

    const loadIncidents = async () => {
        try {
            const res = await fetch(`${API_BASE}/api/incidents?limit=100`);
            const data = await res.json();
            setIncidents(data.items || []);
        } catch (err) {
            console.error('Error loading incidents:', err);
        }
        setLoading(false);
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'minor': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'moderate': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'severe': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'injury': return 'bg-red-500';
            case 'illness': return 'bg-blue-500';
            case 'accident': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button onClick={() => onNavigate('school_home')} className="mb-4 flex items-center text-red-600 hover:text-red-700">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                    </button>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Incident Timeline</h1>
                            <p className="text-gray-500 mt-1">All reported health incidents</p>
                        </div>
                        <button
                            onClick={() => onNavigate('incident_report_form')}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                            Report New Incident
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-sm text-gray-500">Total Incidents</div>
                            <div className="text-2xl font-bold text-gray-900">{incidents.length}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-sm text-gray-500">This Month</div>
                            <div className="text-2xl font-bold text-orange-600">
                                {incidents.filter(i => {
                                    const date = new Date(i.dateTime);
                                    const now = new Date();
                                    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
                                }).length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-sm text-gray-500">Severe Cases</div>
                            <div className="text-2xl font-bold text-red-600">
                                {incidents.filter(i => i.severity === 'severe').length}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Timeline */}
                {loading ? (
                    <div className="text-center py-12 text-gray-500">Loading incidents...</div>
                ) : incidents.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center text-gray-500">
                            No incidents reported yet
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {incidents.map((incident) => (
                            <Card key={incident._id} className={`border-l-4 ${getSeverityColor(incident.severity)}`}>
                                <CardContent className="pt-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${getTypeColor(incident.incidentType)}`}>
                                                <AlertOctagon className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{incident.studentName}</h3>
                                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                                    <Clock className="w-4 h-4" />
                                                    {new Date(incident.dateTime).toLocaleString()}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Badge className={getSeverityColor(incident.severity)}>
                                                {incident.severity}
                                            </Badge>
                                            <Badge className="bg-gray-100 text-gray-700">
                                                {incident.incidentType}
                                            </Badge>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <div className="text-sm font-medium text-gray-700">Description</div>
                                            <p className="text-gray-600 mt-1">{incident.description}</p>
                                        </div>

                                        {incident.location && (
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <MapPin className="w-4 h-4" />
                                                {incident.location}
                                            </div>
                                        )}

                                        {incident.treatmentGiven && (
                                            <div>
                                                <div className="text-sm font-medium text-gray-700">Treatment Given</div>
                                                <p className="text-gray-600 mt-1">{incident.treatmentGiven}</p>
                                            </div>
                                        )}

                                        <div className="flex flex-wrap gap-3 pt-2">
                                            {incident.parentNotified && (
                                                <Badge className="bg-green-100 text-green-700">Parent Notified</Badge>
                                            )}
                                            {incident.followUpRequired && (
                                                <Badge className="bg-blue-100 text-blue-700">Follow-up Required</Badge>
                                            )}
                                            {incident.witnessedBy && (
                                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                                    <User className="w-4 h-4" />
                                                    Witnessed by: {incident.witnessedBy}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
