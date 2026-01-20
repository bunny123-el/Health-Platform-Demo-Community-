import { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { Calendar, Check, MapPin, Search, Filter } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export function BookAppointment({ onNavigate }) {
  const [formData, setFormData] = useState({
    consult_type: '',
    select_hospital: '',
    select_doctor: '',
    select_date: '',
    select_time: '',
    reason: '',
    patient_type: 'existing', // 'existing' or 'student'
    selected_student: '',
    patient_email: ''
  });
  const [students, setStudents] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [hospitalSearch, setHospitalSearch] = useState('');
  const [selectedHospitalSpecialty, setSelectedHospitalSpecialty] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  const hospitalSpecialties = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Oncology',
    'Emergency Care',
    'Pediatrics',
    'Dermatology',
    'General Medicine'
  ];

  // Doctors mapped to hospitals
  const hospitalDoctors = {
    // This will be populated dynamically based on fetched hospitals
  };

  // Get doctors for a specific hospital
  const getDoctorsForHospital = (hospitalId) => {
    if (!hospitalId) return [];

    const hospital = hospitals.find(h => h.id.toString() === hospitalId);
    if (!hospital) return [];

    // Create doctors based on hospital specialty
    const doctors = [];
    const hospitalName = hospital.name;

    // Always add at least one general physician
    doctors.push({
      id: `dr_${hospitalId}_general`,
      name: `Dr. ${hospitalName.split(' ')[0]} - General Physician`,
      specialty: 'General Medicine',
      hospitalId: hospitalId
    });

    // Add specialty-specific doctors based on hospital type
    if (hospital.specialty === 'Cardiology') {
      doctors.push({
        id: `dr_${hospitalId}_cardio`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Cardiologist`,
        specialty: 'Cardiology',
        hospitalId: hospitalId
      });
    } else if (hospital.specialty === 'Pediatrics') {
      doctors.push({
        id: `dr_${hospitalId}_pedia`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Pediatrician`,
        specialty: 'Pediatrics',
        hospitalId: hospitalId
      });
    } else if (hospital.specialty === 'Emergency Care') {
      doctors.push({
        id: `dr_${hospitalId}_emergency`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Emergency Physician`,
        specialty: 'Emergency Care',
        hospitalId: hospitalId
      });
    } else if (hospital.specialty === 'Neurology') {
      doctors.push({
        id: `dr_${hospitalId}_neuro`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Neurologist`,
        specialty: 'Neurology',
        hospitalId: hospitalId
      });
    } else if (hospital.specialty === 'Orthopedics') {
      doctors.push({
        id: `dr_${hospitalId}_ortho`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Orthopedic Surgeon`,
        specialty: 'Orthopedics',
        hospitalId: hospitalId
      });
    } else if (hospital.specialty === 'Oncology') {
      doctors.push({
        id: `dr_${hospitalId}_onco`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Oncologist`,
        specialty: 'Oncology',
        hospitalId: hospitalId
      });
    } else if (hospital.specialty === 'Dermatology') {
      doctors.push({
        id: `dr_${hospitalId}_derma`,
        name: `Dr. ${hospitalName.split(' ')[0]} - Dermatologist`,
        specialty: 'Dermatology',
        hospitalId: hospitalId
      });
    }

    // Add one more random doctor for variety
    const randomSpecialties = ['General Medicine', 'Internal Medicine', 'Family Medicine'];
    const randomSpecialty = randomSpecialties[Math.floor(Math.random() * randomSpecialties.length)];
    doctors.push({
      id: `dr_${hospitalId}_random`,
      name: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones'][Math.floor(Math.random() * 5)]} - ${randomSpecialty}`,
      specialty: randomSpecialty,
      hospitalId: hospitalId
    });

    return doctors;
  };

  // Calculate distance between two coordinates
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Fetch students for selection
  useEffect(() => {
    async function fetchStudents() {
      try {
        const res = await fetch(`${API_BASE}/api/students`);
        if (res.ok) {
          const data = await res.json();
          setStudents(data.items || []);
        }
      } catch (err) {
        console.log('Could not fetch students');
      }
    }
    fetchStudents();
  }, []);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  // Fetch hospitals using OpenStreetMap API
  const fetchHospitals = async (location = null, specialty = '') => {
    if (!location) return;

    try {
      // First, get location details (country, city) using reverse geocoding
      const reverseResponse = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}`);
      const locationData = await reverseResponse.json();

      const country = locationData.address?.country || '';
      const city = locationData.address?.city || locationData.address?.town || locationData.address?.village || '';

      // Use Overpass API to get detailed hospital data
      const overpassQuery = `
        [out:json][timeout:25];
        (
          node["amenity"="hospital"](around:50000,${location.lat},${location.lng});
          way["amenity"="hospital"](around:50000,${location.lat},${location.lng});
          relation["amenity"="hospital"](around:50000,${location.lat},${location.lng});
        );
        out center meta;
      `;

      const overpassResponse = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: overpassQuery
      });

      const overpassData = await overpassResponse.json();

      // Also try Nominatim as backup
      const nominatimResponse = await fetch(`https://nominatim.openstreetmap.org/search?q=hospital&format=json&lat=${location.lat}&lon=${location.lng}&limit=50`);
      const nominatimData = await nominatimResponse.json();

      // Combine and deduplicate results
      const allHospitals = [...overpassData.elements, ...nominatimData];

      // Remove duplicates based on coordinates
      const uniqueHospitals = allHospitals.filter((hospital, index, self) =>
        index === self.findIndex(h => {
          const lat1 = hospital.lat || hospital.center?.lat || parseFloat(h.lat);
          const lon1 = hospital.lon || hospital.center?.lon || parseFloat(h.lon);
          const lat2 = h.lat || h.center?.lat || parseFloat(hospital.lat);
          const lon2 = h.lon || h.center?.lon || parseFloat(hospital.lon);
          return Math.abs(lat1 - lat2) < 0.001 && Math.abs(lon1 - lon2) < 0.001;
        })
      );

      // Filter and process hospitals
      let processedHospitals = uniqueHospitals
        .filter(item => {
          const lat = item.lat || item.center?.lat;
          const lon = item.lon || item.center?.lon;
          if (!lat || !lon) return false;

          const dist = calculateDistance(location.lat, location.lng, parseFloat(lat), parseFloat(lon));
          return dist <= 50; // Within 50km
        })
        .slice(0, 40) // Limit results
        .map((item, index) => {
          const lat = item.lat || item.center?.lat;
          const lon = item.lon || item.center?.lon;
          const dist = calculateDistance(location.lat, location.lng, parseFloat(lat), parseFloat(lon));

          // Extract hospital name from tags or display_name
          const name = item.tags?.name ||
                      item.tags?.operator ||
                      item.display_name?.split(',')[0] ||
                      `Hospital ${index + 1}`;

          // Determine specialty based on available tags
          let specialty = 'General Medicine';
          if (item.tags) {
            if (item.tags.emergency === 'yes' || item.tags.healthcare === 'emergency') {
              specialty = 'Emergency Care';
            } else if (item.tags.healthcare === 'clinic' || item.tags.amenity === 'clinic') {
              specialty = hospitalSpecialties[Math.floor(Math.random() * hospitalSpecialties.length)];
            } else {
              // Assign specialty based on hospital characteristics
              const specialties = ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 'Pediatrics', 'Dermatology'];
              specialty = specialties[index % specialties.length];
            }
          } else {
            specialty = hospitalSpecialties[index % hospitalSpecialties.length];
          }

          return {
            id: index + 1,
            name: name,
            specialty: specialty,
            distance: `${dist.toFixed(1)} km`,
            rating: (4.0 + Math.random() * 1.0).toFixed(1),
            phone: item.tags?.phone || 'N/A',
            address: item.display_name || `${city}, ${country}`,
            hours: item.tags?.opening_hours || (specialty === 'Emergency Care' ? '24/7' : '8 AM - 8 PM'),
            coordinates: { lat: parseFloat(lat), lng: parseFloat(lon) },
            reviews: Math.floor(Math.random() * 500) + 50,
            emergency: specialty === 'Emergency Care' || item.tags?.emergency === 'yes'
          };
        });

      // Filter by specialty if selected
      if (specialty && specialty !== 'General Medicine') {
        processedHospitals = processedHospitals.filter(h => h.specialty === specialty);
      }

      // Sort by distance
      processedHospitals.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

      setHospitals(processedHospitals);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
      setHospitals([]);
    }
  };

  // Fetch hospitals when location or specialty changes
  useEffect(() => {
    if (userLocation) {
      fetchHospitals(userLocation, selectedHospitalSpecialty);
    }
  }, [userLocation, selectedHospitalSpecialty]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let patientId = '507f1f77bcf86cd799439011'; // fallback
      let patientName = 'Demo Patient';
      let patientAge = '25';

      if (formData.patient_type === 'student' && formData.selected_student) {
        // Create patient record from student data
        const selectedStudent = students.find(s => s._id === formData.selected_student);
        if (selectedStudent) {
          const patientData = {
            firstName: selectedStudent.firstName,
            lastName: selectedStudent.lastName,
            gender: selectedStudent.gender,
            dob: selectedStudent.dob,
            phone: selectedStudent.parentPhone,
            email: formData.patient_email, // Use email from form
            address: selectedStudent.address,
            conditions: [],
            medications: [],
            allergies: [],
            doctorId: formData.select_doctor,
            notes: `Student: ${selectedStudent.grade} - ${selectedStudent.rollNumber}. Parent: ${selectedStudent.parentName}`,
            lastVisitDate: null
          };

          const patientRes = await fetch(`${API_BASE}/api/patients`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patientData),
          });

          if (patientRes.ok) {
            const newPatient = await patientRes.json();
            patientId = newPatient._id;
            patientName = `${selectedStudent.firstName} ${selectedStudent.lastName}`;
            patientAge = selectedStudent.dob ? new Date().getFullYear() - new Date(selectedStudent.dob).getFullYear() : 'N/A';
          } else {
            throw new Error('Failed to create patient record from student data');
          }
        }
      } else {
        // Use existing patient logic
        try {
          const patientsRes = await fetch(`${API_BASE}/api/patients?limit=1`);
          if (patientsRes.ok) {
            const patientsData = await patientsRes.json();
            if (patientsData.items && patientsData.items.length > 0) {
              const patient = patientsData.items[0];
              patientId = patient._id;
              patientName = `${patient.firstName} ${patient.lastName}`;
              patientAge = patient.dob ? new Date().getFullYear() - new Date(patient.dob).getFullYear() : 'N/A';
            }
          }
        } catch (err) {
          console.log('Could not fetch patients, using demo data');
        }
      }

      const selectedHospital = hospitals.find(h => h.id.toString() === formData.select_hospital);

      // Get patient phone number
      let patientPhone = '';
      if (formData.patient_type === 'student' && formData.selected_student) {
        const selectedStudent = students.find(s => s._id === formData.selected_student);
        if (selectedStudent && selectedStudent.parentPhone) {
          patientPhone = selectedStudent.parentPhone;
        }
      } else {
        // Try to get phone from patient record
        try {
          const patientsRes = await fetch(`${API_BASE}/api/patients?limit=1`);
          if (patientsRes.ok) {
            const patientsData = await patientsRes.json();
            if (patientsData.items && patientsData.items.length > 0) {
              patientPhone = patientsData.items[0].phone || '';
            }
          }
        } catch (err) {
          console.log('Could not fetch patient phone');
        }
      }

      const appointmentData = {
        patientId: patientId,
        doctorId: formData.select_doctor,
        hospitalId: formData.select_hospital,
        hospitalName: selectedHospital ? selectedHospital.name : 'N/A',
        hospitalAddress: selectedHospital ? selectedHospital.address : 'N/A',
        consultType: formData.consult_type,
        appointmentDate: new Date(formData.select_date + 'T' + formData.select_time + ':00').toISOString(), // Create proper ISO date string
        appointmentTime: formData.select_time,
        reason: formData.reason,
        status: 'confirmed', // Change to confirmed so it shows in doctor appointments
        patientName: patientName,
        patientAge: patientAge,
        patientEmail: formData.patient_email,
        patientPhone: patientPhone
      };

      const res = await fetch(`${API_BASE}/api/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });

      if (!res.ok) throw new Error(`Failed to book appointment: ${res.status}`);

      onNavigate('booking_confirmed');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Book Appointment"
        subtitle="Schedule a consultation with a doctor"
        onBack={() => onNavigate('patient_dashboard')}
      />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Patient Type</label>
              <select
                value={formData.patient_type}
                onChange={(e) => setFormData({ ...formData, patient_type: e.target.value, selected_student: '' })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="existing">Existing Patient</option>
                <option value="student">Student</option>
              </select>
            </div>

            {formData.patient_type === 'student' && (
              <div>
                <label className="block text-gray-700 mb-2">Select Student</label>
                <select
                  required={formData.patient_type === 'student'}
                  value={formData.selected_student}
                  onChange={(e) => setFormData({ ...formData, selected_student: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a student</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.firstName} {student.lastName} - {student.grade} ({student.rollNumber})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-gray-700 mb-2">Consultation Type</label>
              <select
                required
                value={formData.consult_type}
                onChange={(e) => setFormData({ ...formData, consult_type: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select type</option>
                <option value="General">General Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Nutrition">Nutrition Counseling</option>
              </select>
            </div>

            {/* Hospital Search Section */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                Select Hospital
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Filter by Specialty
                  </label>
                  <div className="relative">
                    <Filter className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <select
                      value={selectedHospitalSpecialty}
                      onChange={(e) => setSelectedHospitalSpecialty(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">All Specialties</option>
                      {hospitalSpecialties.map((specialty) => (
                        <option key={specialty} value={specialty}>{specialty}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search Hospitals
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search hospitals by name..."
                      value={hospitalSearch}
                      onChange={(e) => setHospitalSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Hospital
                </label>
                <select
                  required
                  value={formData.select_hospital}
                  onChange={(e) => setFormData({ ...formData, select_hospital: e.target.value, select_doctor: '' })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose a hospital</option>
                  {hospitals
                    .filter(hospital =>
                      hospital.name.toLowerCase().includes(hospitalSearch.toLowerCase())
                    )
                    .map((hospital) => (
                      <option key={hospital.id} value={hospital.id}>
                        {hospital.name} - {hospital.specialty} ({hospital.distance})
                      </option>
                    ))}
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  Found {hospitals.filter(h => h.name.toLowerCase().includes(hospitalSearch.toLowerCase())).length} hospitals
                  {userLocation ? ` near ${userLocation.lat.toFixed(2)}, ${userLocation.lng.toFixed(2)}` : ''}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Select Doctor</label>
              <select
                required
                value={formData.select_doctor}
                onChange={(e) => setFormData({ ...formData, select_doctor: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={!formData.select_hospital}
              >
                <option value="">
                  {formData.select_hospital ? 'Choose a doctor' : 'Please select a hospital first'}
                </option>
                {formData.select_hospital && getDoctorsForHospital(formData.select_hospital).map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name}
                  </option>
                ))}
              </select>
              {formData.select_hospital && (
                <p className="text-sm text-gray-500 mt-1">
                  {getDoctorsForHospital(formData.select_hospital).length} doctors available at this hospital
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Select Date</label>
                <input
                  type="date"
                  required
                  value={formData.select_date}
                  onChange={(e) => setFormData({ ...formData, select_date: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Select Time</label>
                <select
                  required
                  value={formData.select_time}
                  onChange={(e) => setFormData({ ...formData, select_time: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose time slot</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Reason for Visit</label>
              <textarea
                required
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Briefly describe your symptoms or reason for consultation"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Patient Email (for prescription delivery)</label>
              <input
                type="email"
                required
                value={formData.patient_email}
                onChange={(e) => setFormData({ ...formData, patient_email: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="patient@example.com"
              />
              <p className="text-gray-500 text-sm mt-1">Prescription will be sent to this email address</p>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Upload Reports (optional)</label>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-gray-500 text-sm mt-1">Upload any relevant medical reports or test results</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            {error && (
              <div className="flex-1 bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Booking...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Confirm Appointment
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('patient_dashboard')}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
