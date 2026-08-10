import React, { useMemo, useState } from 'react';
import { PageHeader } from './PageHeader';
import { Activity, FileText, Sparkles } from 'lucide-react';

async function postJson(path, body) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.message || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700 border">
      {children}
    </span>
  );
}

function List({ items }) {
  if (!items?.length) return <div className="text-sm text-gray-500">None.</div>;
  return (
    <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
      {items.map((x, i) => (
        <li key={`${i}-${String(x).slice(0, 20)}`}>{x}</li>
      ))}
    </ul>
  );
}

export function HealthAssistantAI({ onNavigate }) {
  const [tab, setTab] = useState('triage');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Triage form
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('unspecified');
  const [duration, setDuration] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [triageResult, setTriageResult] = useState(null);

  // Summary form
  const [notes, setNotes] = useState('');
  const [patientContext, setPatientContext] = useState('');
  const [summaryResult, setSummaryResult] = useState(null);

  const disclaimer = useMemo(
    () =>
      'Demo only. Not medical advice/diagnosis. If symptoms are severe, sudden, or worsening, seek urgent medical care.',
    []
  );

  const urgencyColor = (u) => {
    switch (u) {
      case 'self_care':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'clinic':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'urgent_care':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'emergency':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const runTriage = async () => {
    setError('');
    setBusy(true);
    setTriageResult(null);
    try {
      const result = await postJson('/api/ai/triage', {
        symptoms,
        age: age ? Number(age) : undefined,
        sex,
        duration,
        medicalHistory,
      });
      setTriageResult(result);
    } catch (e) {
      setError(e.message || 'AI request failed');
    } finally {
      setBusy(false);
    }
  };

  const runSummary = async () => {
    setError('');
    setBusy(true);
    setSummaryResult(null);
    try {
      const result = await postJson('/api/ai/summarize', { notes, patientContext });
      setSummaryResult(result);
    } catch (e) {
      setError(e.message || 'AI request failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Health Assistant (AI)"
        subtitle="Real AI endpoints for triage + visit summaries (demo)"
        onBack={() => onNavigate('bots_hub')}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-yellow-700 mt-0.5" />
            <div className="text-sm text-yellow-900">
              <div className="font-semibold">Safety disclaimer</div>
              <div className="mt-1">{disclaimer}</div>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg shadow-sm">
          <div className="flex border-b">
            <button
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                tab === 'triage' ? 'bg-gray-50' : 'hover:bg-gray-50'
              }`}
              onClick={() => setTab('triage')}
            >
              <span className="inline-flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Symptom triage
              </span>
            </button>
            <button
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                tab === 'summary' ? 'bg-gray-50' : 'hover:bg-gray-50'
              }`}
              onClick={() => setTab('summary')}
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Visit summary
              </span>
            </button>
          </div>

          <div className="p-5 space-y-4">
            {error ? (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 text-sm">
                {error}
              </div>
            ) : null}

            {tab === 'triage' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-3">
                    <label className="text-sm font-medium text-gray-700">Symptoms</label>
                    <textarea
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      rows={4}
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="Describe symptoms, severity, and any red flags you notice..."
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Age</label>
                    <input
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 22"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Sex</label>
                    <select
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      value={sex}
                      onChange={(e) => setSex(e.target.value)}
                    >
                      <option value="unspecified">Unspecified</option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Duration</label>
                    <input
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="e.g. 2 days"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="text-sm font-medium text-gray-700">Medical history (optional)</label>
                    <textarea
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      rows={3}
                      value={medicalHistory}
                      onChange={(e) => setMedicalHistory(e.target.value)}
                      placeholder="Conditions, allergies, meds (avoid personal identifiers)"
                    />
                    <div className="mt-2 text-xs text-gray-500">
                      Tip: avoid names/phone/email/address. The server will redact obvious PII, but it’s not perfect.
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    className="px-4 py-2 rounded-md border text-sm hover:bg-gray-50"
                    onClick={() => {
                      setSymptoms('');
                      setAge('');
                      setSex('unspecified');
                      setDuration('');
                      setMedicalHistory('');
                      setTriageResult(null);
                      setError('');
                    }}
                    disabled={busy}
                  >
                    Clear
                  </button>
                  <button
                    className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 disabled:opacity-60"
                    onClick={runTriage}
                    disabled={busy || !symptoms.trim()}
                  >
                    {busy ? 'Running…' : 'Run AI triage'}
                  </button>
                </div>

                {triageResult ? (
                  <div className="mt-2 space-y-4">
                    <div className={`border rounded-lg p-4 ${urgencyColor(triageResult.urgency)}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-semibold">Urgency</div>
                        <Pill>{triageResult.urgency || 'unknown'}</Pill>
                      </div>
                      <div className="mt-2 text-sm whitespace-pre-wrap">{triageResult.summary}</div>
                      {triageResult.recommended_specialty ? (
                        <div className="mt-3 text-sm">
                          <span className="font-medium">Recommended specialty:</span>{' '}
                          {triageResult.recommended_specialty}
                        </div>
                      ) : null}
                      {triageResult.follow_up_questions?.length ? (
                        <div className="mt-3 border-l-4 border-yellow-400 bg-yellow-50 p-3 text-sm text-yellow-900">
                          <div className="font-semibold">More details needed</div>
                          <div>Please answer these follow-up questions to refine your triage result:</div>
                          <ul className="list-disc pl-5 mt-1">
                            {triageResult.follow_up_questions.map((q, i) => (
                              <li key={`followup-${i}`}>{q}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border rounded-lg p-4 bg-white">
                        <div className="font-semibold text-gray-900 mb-2">Red flags</div>
                        <List items={triageResult.red_flags} />
                      </div>
                      <div className="border rounded-lg p-4 bg-white">
                        <div className="font-semibold text-gray-900 mb-2">Home care</div>
                        <List items={triageResult.home_care} />
                      </div>
                      <div className="border rounded-lg p-4 bg-white md:col-span-2">
                        <div className="font-semibold text-gray-900 mb-2">Follow-up questions</div>
                        <List items={triageResult.follow_up_questions} />
                      </div>
                    </div>
                  </div>
                ) : null}
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Clinician notes / transcript</label>
                    <textarea
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      rows={6}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Paste visit notes or teleconsult transcript..."
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Patient context (optional)</label>
                    <textarea
                      className="mt-1 w-full border rounded-md p-2 text-sm"
                      rows={3}
                      value={patientContext}
                      onChange={(e) => setPatientContext(e.target.value)}
                      placeholder="Age, conditions, meds, allergies (avoid personal identifiers)"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    className="px-4 py-2 rounded-md border text-sm hover:bg-gray-50"
                    onClick={() => {
                      setNotes('');
                      setPatientContext('');
                      setSummaryResult(null);
                      setError('');
                    }}
                    disabled={busy}
                  >
                    Clear
                  </button>
                  <button
                    className="px-4 py-2 rounded-md bg-purple-600 text-white text-sm hover:bg-purple-700 disabled:opacity-60"
                    onClick={runSummary}
                    disabled={busy || !notes.trim()}
                  >
                    {busy ? 'Running…' : 'Generate summary'}
                  </button>
                </div>

                {summaryResult ? (
                  <div className="mt-2 space-y-4">
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <div className="font-semibold text-gray-900">Patient-friendly summary</div>
                      <div className="mt-2 text-sm text-gray-800 whitespace-pre-wrap">{summaryResult.summary}</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border rounded-lg p-4 bg-white">
                        <div className="font-semibold text-gray-900 mb-2">Key points</div>
                        <List items={summaryResult.key_points} />
                      </div>
                      <div className="border rounded-lg p-4 bg-white">
                        <div className="font-semibold text-gray-900 mb-2">Medications</div>
                        <List items={summaryResult.medications} />
                      </div>
                      <div className="border rounded-lg p-4 bg-white">
                        <div className="font-semibold text-gray-900 mb-2">Tests / follow-ups</div>
                        <List items={summaryResult.tests_or_followups} />
                      </div>
                      <div className="border rounded-lg p-4 bg-white">
                        <div className="font-semibold text-gray-900 mb-2">Red flags</div>
                        <List items={summaryResult.red_flags} />
                      </div>
                    </div>
                  </div>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

