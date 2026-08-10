import React, { useState, useEffect } from 'react';
import { ArrowLeft, Syringe, Calendar, AlertCircle } from 'lucide-react';
import { API_BASE } from '../utils/api';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function VaccinationDashboard({ onNavigate }) {
    const [vaccinations, setVaccinations] = useState([]);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [vaccRes, statsRes] = await Promise.all([
                fetch(`${API_BASE}/api/vaccinations?limit=100`),
                fetch(`${API_BASE}/api/analytics/vaccinations`)
            ]);

            const vaccData = await vaccRes.json();
            const statsData = await statsRes.json();

            setVaccinations(vaccData.items || []);
            setStats(statsData || []);
        } catch (err) {
            console.error('Error loading data:', err);
        }
        setLoading(false);
    };

    const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

    const getStatusColor = (status) => {
        switch (status) {
            case 'complete': return 'bg-green-100 text-green-700';
            case 'due': return 'bg-yellow-100 text-yellow-700';
            case 'overdue': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button onClick={() => onNavigate('school_home')} className="mb-4 flex items-center text-green-600 hover:text-green-700">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                    </button>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Vaccination Tracking</h1>
                            <p className="text-gray-500 mt-1">Monitor student vaccination records and compliance</p>
                        </div>
                        <button
                            onClick={() => onNavigate('vaccination_management')}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                            Manage Vaccinations
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mb-6">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-sm text-gray-500">Total Vaccinations</div>
                            <div className="text-3xl font-bold text-green-600">{vaccinations.length}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-sm text-gray-500">Complete</div>
                            <div className="text-3xl font-bold text-green-600">
                                {vaccinations.filter(v => v.status === 'complete').length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-sm text-gray-500">Overdue</div>
                            <div className="text-3xl font-bold text-red-600">
                                {vaccinations.filter(v => v.status === 'overdue').length}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Compliance Chart */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Syringe className="w-5 h-5 text-green-500" />
                                Compliance Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {stats.length > 0 ? (
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={stats.map(s => ({ name: s._id, value: s.count }))}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={(entry) => `${entry.name}: ${entry.value}`}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {stats.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="text-center py-12 text-gray-500">No data available</div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Vaccinations */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-green-500" />
                                Recent Vaccinations
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <div className="text-center py-12 text-gray-500">Loading...</div>
                            ) : vaccinations.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">No vaccinations recorded</div>
                            ) : (
                                <div className="space-y-3 max-h-80 overflow-y-auto">
                                    {vaccinations.slice(0, 10).map((vacc) => (
                                        <div key={vacc._id} className="border rounded-lg p-3 bg-gray-50">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <div className="font-semibold text-gray-900">{vacc.vaccineName}</div>
                                                    <div className="text-sm text-gray-600">Dose {vacc.doseNumber}</div>
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        {new Date(vacc.dateAdministered).toLocaleDateString()}
                                                    </div>
                                                </div>
                                                <Badge className={getStatusColor(vacc.status)}>
                                                    {vacc.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
