import React, { useState, useEffect } from 'react';
import { ArrowLeft, Activity, Users, Calendar, TrendingUp, Syringe, AlertOctagon } from 'lucide-react';
import { API_BASE } from '../utils/api';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function HealthAnalytics({ onNavigate }) {
    const [analytics, setAnalytics] = useState(null);
    const [vaccinationStats, setVaccinationStats] = useState([]);
    const [incidentStats, setIncidentStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {
        try {
            const [overviewRes, vaccRes, incRes] = await Promise.all([
                fetch(`${API_BASE}/api/analytics/overview`),
                fetch(`${API_BASE}/api/analytics/vaccinations`),
                fetch(`${API_BASE}/api/analytics/incidents`)
            ]);

            const overview = await overviewRes.json();
            const vacc = await vaccRes.json();
            const inc = await incRes.json();

            setAnalytics(overview);
            setVaccinationStats(vacc);
            setIncidentStats(inc);
        } catch (err) {
            console.error('Error loading analytics:', err);
        }
        setLoading(false);
    };

    const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];

    if (loading) {
        return <div className="flex justify-center items-center min-h-screen">Loading Analytics...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button onClick={() => onNavigate('home')} className="mb-4 flex items-center text-purple-600 hover:text-purple-700">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Dashboard
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Health Analytics</h1>
                        <p className="text-gray-500 mt-1">School-wide health insights and statistics</p>
                    </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-500">Total Students</div>
                                    <div className="text-3xl font-bold text-purple-600">{analytics?.studentCount || 0}</div>
                                </div>
                                <Users className="w-10 h-10 text-purple-600 opacity-20" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-500">Appointments (Month)</div>
                                    <div className="text-3xl font-bold text-blue-600">{analytics?.appointmentsThisMonth || 0}</div>
                                </div>
                                <Calendar className="w-10 h-10 text-blue-600 opacity-20" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-500">Vaccinations</div>
                                    <div className="text-3xl font-bold text-green-600">{analytics?.vaccinationCount || 0}</div>
                                </div>
                                <Syringe className="w-10 h-10 text-green-600 opacity-20" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-500">Incidents</div>
                                    <div className="text-3xl font-bold text-red-600">{analytics?.incidentCount || 0}</div>
                                </div>
                                <AlertOctagon className="w-10 h-10 text-red-600 opacity-20" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Vaccination Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Syringe className="w-5 h-5 text-green-500" />
                                Vaccination Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {vaccinationStats.length > 0 ? (
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={vaccinationStats.map(v => ({ name: v._id, value: v.count }))}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={(entry) => `${entry.name}: ${entry.value}`}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {vaccinationStats.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="text-center py-12 text-gray-500">No vaccination data</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Incident Types */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <AlertOctagon className="w-5 h-5 text-red-500" />
                                Incident Distribution
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {incidentStats.length > 0 ? (
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={incidentStats.map(i => ({ type: i._id, count: i.count }))}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="type" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="count" fill="#ef4444" />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="text-center py-12 text-gray-500">No incident data</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Quick Stats */}
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="w-5 h-5 text-purple-500" />
                                Health Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center p-4 bg-purple-50 rounded-lg">
                                    <div className="text-2xl font-bold text-purple-600">{analytics?.appointmentCount || 0}</div>
                                    <div className="text-sm text-purple-700 mt-1">Total Appointments</div>
                                </div>
                                <div className="text-center p-4 bg-green-50 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">
                                        {analytics?.vaccinationCount && analytics?.studentCount
                                            ? Math.round((analytics.vaccinationCount / analytics.studentCount) * 100)
                                            : 0}%
                                    </div>
                                    <div className="text-sm text-green-700 mt-1">Vaccination Rate</div>
                                </div>
                                <div className="text-center p-4 bg-blue-50 rounded-lg">
                                    <div className="text-2xl font-bold text-blue-600">{analytics?.appointmentsThisMonth || 0}</div>
                                    <div className="text-sm text-blue-700 mt-1">This Month</div>
                                </div>
                                <div className="text-center p-4 bg-red-50 rounded-lg">
                                    <div className="text-2xl font-bold text-red-600">{analytics?.incidentCount || 0}</div>
                                    <div className="text-sm text-red-700 mt-1">Total Incidents</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
