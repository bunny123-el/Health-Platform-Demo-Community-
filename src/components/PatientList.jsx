import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [screenings, setScreenings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    firstName: '',
    lastName: '',
    gender: 'other',
    phone: '',
    email: ''
  });

  // FETCH - Get all patients
  async function fetchPatients(q) {
    setLoading(true);
    setError(null);
    try {
      const url = q ? `${API_BASE}/api/patients?q=${encodeURIComponent(q)}` : `${API_BASE}/api/patients`;
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      setPatients(data.items || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // FETCH - Get all appointments
  async function fetchAppointments() {
    try {
      const res = await fetch(`${API_BASE}/api/appointments`);
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.items || []);
      }
    } catch (e) {
      console.log('Could not fetch appointments');
    }
  }

  // FETCH - Get all prescriptions
  async function fetchPrescriptions() {
    try {
      const res = await fetch(`${API_BASE}/api/prescriptions`);
      if (res.ok) {
        const data = await res.json();
        setPrescriptions(data.items || []);
      }
    } catch (e) {
      console.log('Could not fetch prescriptions');
    }
  }

  // FETCH - Get all screenings
  async function fetchScreenings() {
    try {
      const res = await fetch(`${API_BASE}/api/screenings`);
      if (res.ok) {
        const data = await res.json();
        setScreenings(data.items || []);
      }
    } catch (e) {
      console.log('Could not fetch screenings');
    }
  }

  // CREATE - Add new patient
  async function createPatient(e) {
    e.preventDefault();
    if (!newPatient.firstName.trim() || !newPatient.lastName.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPatient),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setNewPatient({ firstName: '', lastName: '', gender: 'other', phone: '', email: '' });
      await fetchPatients(); // Refresh list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // UPDATE - Edit patient (simplified - just updating phone)
  async function updatePatient(id, phone) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/patients/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      await fetchPatients(query); // Refresh list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function updatePatientFields(id, fields) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/patients/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      await fetchPatients(query);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function openRecords(patient) {
    setSelectedPatient(patient);
    setShowModal(true);
  }

  function addCondition(patient) {
    const c = prompt('Add condition:');
    if (!c) return;
    const next = [...(patient.conditions || []), c];
    updatePatientFields(patient._id, { conditions: next });
  }

  function removeCondition(patient, condition) {
    const next = (patient.conditions || []).filter((x) => x !== condition);
    updatePatientFields(patient._id, { conditions: next });
  }

  function addMedication(patient) {
    const m = prompt('Add medication:');
    if (!m) return;
    const next = [...(patient.medications || []), m];
    updatePatientFields(patient._id, { medications: next });
  }

  function removeMedication(patient, med) {
    const next = (patient.medications || []).filter((x) => x !== med);
    updatePatientFields(patient._id, { medications: next });
  }

  function addAllergy(patient) {
    const a = prompt('Add allergy:');
    if (!a) return;
    const next = [...(patient.allergies || []), a];
    updatePatientFields(patient._id, { allergies: next });
  }

  function removeAllergy(patient, a) {
    const next = (patient.allergies || []).filter((x) => x !== a);
    updatePatientFields(patient._id, { allergies: next });
  }

  function updateEmail(patient) {
    const email = prompt('Update email:', patient.email || '');
    if (email === null) return;
    updatePatientFields(patient._id, { email });
  }

  function updateAddress(patient) {
    const address = prompt('Update address:', patient.address || '');
    if (address === null) return;
    updatePatientFields(patient._id, { address });
  }

  function updateNotes(patient) {
    const notes = prompt('Update clinical notes:', patient.notes || '');
    if (notes === null) return;
    updatePatientFields(patient._id, { notes });
  }

  function setLastVisitToday(patient) {
    updatePatientFields(patient._id, { lastVisitDate: new Date().toISOString() });
  }

  // DELETE - Remove patient
  async function deletePatient(id) {
    if (!confirm('Are you sure you want to delete this patient?')) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/patients/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      await fetchPatients(); // Refresh list
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPatients();
    fetchAppointments();
    fetchPrescriptions();
    fetchScreenings();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Patient Management</h2>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '10px 0 20px' }}>
        <input
          type="text"
          placeholder="Search by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }}
        />
        <button onClick={() => fetchPatients(query)} disabled={loading} style={{ padding: '8px 12px' }}>
          Search
        </button>
        <button onClick={() => { setQuery(''); fetchPatients(); }} disabled={loading} style={{ padding: '8px 12px' }}>
          Reset
        </button>
      </div>

      {/* Create Form */}
      <form onSubmit={createPatient} style={{ marginBottom: 20, padding: 15, border: '1px solid #ddd', borderRadius: 8 }}>
        <h3>Add New Patient</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
          <input
            type="text"
            placeholder="First Name"
            value={newPatient.firstName}
            onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Last Name"
            value={newPatient.lastName}
            onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})}
            required
          />
          <select
            value={newPatient.gender}
            onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <input
            type="tel"
            placeholder="Phone"
            value={newPatient.phone}
            onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
          />
          <input
            type="email"
            placeholder="Email"
            value={newPatient.email}
            onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
          />
          <button type="submit" disabled={loading}>Add Patient</button>
        </div>
      </form>

      {/* Status */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {/* Patient List */}
      <div>
        <h3>Patients ({patients.length})</h3>
        {patients.length === 0 ? (
          <p>No patients found.</p>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {patients.map((patient) => {
              const patientAppointments = appointments.filter(apt => apt.patientId === patient._id);
              const patientPrescriptions = prescriptions.filter(p => p.patientId === patient._id);
              const patientScreenings = screenings.filter(s => String(s.studentId) === String(patient._id));
              return (
                <div key={patient._id} style={{ padding: 15, border: '1px solid #ddd', borderRadius: 8 }}>
                  <h4>{patient.firstName} {patient.lastName}</h4>
                  <p>Gender: {patient.gender}</p>
                  {patient.phone && <p>Phone: {patient.phone}</p>}
                  {patient.email && <p>Email: {patient.email}</p>}
                  {patient.conditions && patient.conditions.length > 0 && (
                    <p>Conditions: {patient.conditions.join(', ')}</p>
                  )}
                  {patient.medications && patient.medications.length > 0 && (
                    <p>Medications: {patient.medications.join(', ')}</p>
                  )}
                  {patient.allergies && patient.allergies.length > 0 && (
                    <p>Allergies: {patient.allergies.join(', ')}</p>
                  )}
                  {patient.address && <p>Address: {patient.address}</p>}
                  {patient.lastVisitDate && <p>Last Visit: {new Date(patient.lastVisitDate).toLocaleDateString()}</p>}
                  <p>Created: {new Date(patient.createdAt).toLocaleDateString()}</p>
                  
                  {/* Appointments Section */}
                  <div style={{ marginTop: 15, padding: 10, backgroundColor: '#f9f9f9', borderRadius: 5 }}>
                    <h5>Appointments ({patientAppointments.length})</h5>
                    {patientAppointments.length === 0 ? (
                      <p>No appointments found.</p>
                    ) : (
                      <div style={{ display: 'grid', gap: 5 }}>
                        {patientAppointments.map((apt) => (
                          <div key={apt._id} style={{ padding: 8, border: '1px solid #eee', borderRadius: 4, backgroundColor: 'white' }}>
                            <p><strong>{apt.consultType}</strong> - {new Date(apt.appointmentDate).toLocaleDateString()} at {apt.appointmentTime}</p>
                            <p>Status: {apt.status} | Doctor: {apt.doctorId}</p>
                            {apt.reason && <p>Reason: {apt.reason}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Prescriptions Section */}
                  <div style={{ marginTop: 10, padding: 10, backgroundColor: '#f9f9f9', borderRadius: 5 }}>
                    <h5>Prescriptions ({patientPrescriptions.length})</h5>
                    {patientPrescriptions.length === 0 ? (
                      <p>No prescriptions found.</p>
                    ) : (
                      <div style={{ display: 'grid', gap: 5 }}>
                        {patientPrescriptions.map((rx) => (
                          <div key={rx._id} style={{ padding: 8, border: '1px solid #eee', borderRadius: 4, backgroundColor: 'white' }}>
                            <p><strong>{rx.diagnosis || 'Diagnosis'}</strong></p>
                            <p>{(rx.medicines || []).map(m => m.name).join(', ')}</p>
                            <p>Date: {new Date(rx.createdAt).toLocaleDateString()} | Status: {rx.status}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div style={{ marginTop: 10 }}>
                    <button
                      onClick={() => {
                        const newPhone = prompt('Update phone:', patient.phone || '');
                        if (newPhone !== null) updatePatient(patient._id, newPhone);
                      }}
                      disabled={loading}
                    >
                      Update Phone
                    </button>
                    <button
                      onClick={() => updateEmail(patient)}
                      disabled={loading}
                      style={{ marginLeft: 10 }}
                    >
                      Update Email
                    </button>
                    <button
                      onClick={() => updateAddress(patient)}
                      disabled={loading}
                      style={{ marginLeft: 10 }}
                    >
                      Update Address
                    </button>
                    <button
                      onClick={() => updateNotes(patient)}
                      disabled={loading}
                      style={{ marginLeft: 10 }}
                    >
                      Update Notes
                    </button>
                    <button
                      onClick={() => setLastVisitToday(patient)}
                      disabled={loading}
                      style={{ marginLeft: 10 }}
                    >
                      Mark Last Visit Today
                    </button>
                    <button
                      onClick={() => deletePatient(patient._id)}
                      disabled={loading}
                      style={{ marginLeft: 10, backgroundColor: '#ff4444', color: 'white' }}
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => openRecords(patient)}
                      disabled={loading}
                      style={{ marginLeft: 10, backgroundColor: '#3B82F6', color: 'white' }}
                    >
                      View Records
                    </button>
                  </div>
                  
                  <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button onClick={() => addCondition(patient)} disabled={loading} style={{ padding: '6px 10px', backgroundColor: '#eee', borderRadius: 6 }}>
                      Add Condition
                    </button>
                    {(patient.conditions || []).map((c) => (
                      <span key={c} style={{ backgroundColor: '#fde68a', padding: '4px 8px', borderRadius: 12 }}>
                        {c} <button onClick={() => removeCondition(patient, c)} style={{ marginLeft: 6 }}>×</button>
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button onClick={() => addMedication(patient)} disabled={loading} style={{ padding: '6px 10px', backgroundColor: '#eee', borderRadius: 6 }}>
                      Add Medication
                    </button>
                    {(patient.medications || []).map((m) => (
                      <span key={m} style={{ backgroundColor: '#dcfce7', padding: '4px 8px', borderRadius: 12 }}>
                        {m} <button onClick={() => removeMedication(patient, m)} style={{ marginLeft: 6 }}>×</button>
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button onClick={() => addAllergy(patient)} disabled={loading} style={{ padding: '6px 10px', backgroundColor: '#eee', borderRadius: 6 }}>
                      Add Allergy
                    </button>
                    {(patient.allergies || []).map((a) => (
                      <span key={a} style={{ backgroundColor: '#fee2e2', padding: '4px 8px', borderRadius: 12 }}>
                        {a} <button onClick={() => removeAllergy(patient, a)} style={{ marginLeft: 6 }}>×</button>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      {showModal && selectedPatient && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ backgroundColor: 'white', borderRadius: 12, width: '90%', maxWidth: 800, maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ padding: 16, borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>{selectedPatient.firstName} {selectedPatient.lastName} — Records</h3>
              <button onClick={() => setShowModal(false)} style={{ padding: '6px 10px' }}>Close</button>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
                  <h4>Contact</h4>
                  <p>Phone: {selectedPatient.phone || '—'}</p>
                  <p>Email: {selectedPatient.email || '—'}</p>
                  <p>Address: {selectedPatient.address || '—'}</p>
                </div>
                <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
                  <h4>Clinical</h4>
                  <p>Conditions: {(selectedPatient.conditions || []).join(', ') || '—'}</p>
                  <p>Medications: {(selectedPatient.medications || []).join(', ') || '—'}</p>
                  <p>Allergies: {(selectedPatient.allergies || []).join(', ') || '—'}</p>
                  <p>Notes: {selectedPatient.notes || '—'}</p>
                </div>
              </div>
              
              <div style={{ marginTop: 16, border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
                <h4>Appointments</h4>
                {appointments.filter(a => a.patientId === selectedPatient._id).length === 0 ? (
                  <p>No appointments.</p>
                ) : (
                  <div style={{ display: 'grid', gap: 8 }}>
                    {appointments.filter(a => a.patientId === selectedPatient._id).map(a => (
                      <div key={a._id} style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
                        <div><strong>{a.consultType}</strong> — {new Date(a.appointmentDate).toLocaleDateString()} {a.appointmentTime}</div>
                        <div>Status: {a.status} | Doctor: {a.doctorId}</div>
                        {a.reason && <div>Reason: {a.reason}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div style={{ marginTop: 16, border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
                <h4>Prescriptions</h4>
                {prescriptions.filter(p => p.patientId === selectedPatient._id).length === 0 ? (
                  <p>No prescriptions.</p>
                ) : (
                  <div style={{ display: 'grid', gap: 8 }}>
                    {prescriptions.filter(p => p.patientId === selectedPatient._id).map(p => (
                      <div key={p._id} style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
                        <div><strong>{p.diagnosis || 'Diagnosis'}</strong></div>
                        <div>{(p.medicines || []).map(m => `${m.name} ${m.dose || ''}`).join(', ')}</div>
                        <div>Date: {new Date(p.createdAt).toLocaleDateString()} | Status: {p.status}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div style={{ marginTop: 16, border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
                <h4>Screenings</h4>
                {screenings.filter(s => String(s.studentId) === String(selectedPatient._id)).length === 0 ? (
                  <p>No screenings.</p>
                ) : (
                  <div style={{ display: 'grid', gap: 8 }}>
                    {screenings.filter(s => String(s.studentId) === String(selectedPatient._id)).map(s => (
                      <div key={s._id} style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
                        <div>Date: {new Date(s.screeningDate).toLocaleDateString()}</div>
                        <div>BMI: {s.bmi || '—'} | Vision L/R: {s.visionLeft || '—'}/{s.visionRight || '—'}</div>
                        {s.dentalFindings && <div>Dental: {s.dentalFindings}</div>}
                        {s.notes && <div>Notes: {s.notes}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
