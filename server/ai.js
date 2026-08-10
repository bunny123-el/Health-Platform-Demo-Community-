 'use strict';
 
 const https = require('https');
 
 function redactPII(input) {
   if (!input) return '';
   let text = String(input);
 
   // Basic redactions for demo safety (not perfect).
   text = text.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[REDACTED_EMAIL]');
   text = text.replace(/\b(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{4}\b/g, '[REDACTED_PHONE]');
   text = text.replace(/\b\d{1,4}\s+[A-Z0-9][A-Z0-9\s.,'-]{2,}\b/gi, '[REDACTED_ADDRESS]');
 
   return text;
 }
 
 function postJson(url, headers, body) {
   return new Promise((resolve, reject) => {
     const req = https.request(
       url,
       {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
           ...headers,
         },
       },
       (res) => {
         let data = '';
         res.on('data', (chunk) => (data += chunk));
         res.on('end', () => {
           let parsed = null;
           try {
             parsed = JSON.parse(data);
           } catch {
             // ignore
           }
           resolve({ status: res.statusCode || 0, raw: data, json: parsed });
         });
       }
     );
 
     req.on('error', reject);
     req.write(JSON.stringify(body));
     req.end();
   });
 }
 
 async function callOpenAIChat({ apiKey, model, messages, temperature = 0.2, max_tokens = 700 }) {
   const url = 'https://api.openai.com/v1/chat/completions';
   const body = {
     model,
     messages,
     temperature,
     max_tokens,
   };
 
   const resp = await postJson(url, { Authorization: `Bearer ${apiKey}` }, body);
   if (resp.status < 200 || resp.status >= 300) {
     const errMsg =
       resp?.json?.error?.message ||
       `OpenAI request failed (${resp.status})`;
     const error = new Error(errMsg);
     error.status = resp.status;
     error.details = resp.json || resp.raw;
     throw error;
   }
 
   const content = resp?.json?.choices?.[0]?.message?.content ?? '';
   return { content, raw: resp.json };
 }
 
 function safeJsonParse(text) {
   try {
     return JSON.parse(text);
   } catch {
     return null;
   }
 }

function inferRedFlags(symptoms) {
  const normalized = String(symptoms || '').toLowerCase();
  const matched = new Set();

  if (/(chest pain|heart|angina|tightness)/.test(normalized)) {
    matched.add('Chest pain or pressure, especially if radiating to jaw/arm.');
    matched.add('Sudden sweating, nausea, or dizziness with chest discomfort.');
  }
  if (/(shortness of breath|breathless|dyspnea|wheezing)/.test(normalized)) {
    matched.add('Difficulty breathing or fast, shallow breathing.');
    matched.add('Blue lips, confusion, or inability to finish sentences.');
  }
  if (/(stroke|paralysis|weakness|numbness|slurred|face droop)/.test(normalized)) {
    matched.add('Sudden weakness or numbness on one side of the body.');
    matched.add('Slurred speech or facial droop.');
  }
  if (/(headache|migraine|vision change|blurred vision|confusion)/.test(normalized)) {
    matched.add('Severe headache with vision changes or confusion.');
    matched.add('New sudden intense headache.');
  }
  if (/(fever|temperature)/.test(normalized)) {
    matched.add('High fever with chills or altered mental status.');
    matched.add('Fever lasting > 72 hours and worsening.');
  }
  if (/(vomit|blood in stool|bleeding|hematemesis)/.test(normalized)) {
    matched.add('Vomiting blood or passing black/tarry stool.');
  }
  if (/abdominal pain|stomach pain/.test(normalized)) {
    matched.add('Severe abdominal pain with rigidity or vomiting.');
  }

  if (matched.size === 0) {
    matched.add('Symptoms that suddenly worsen or do not improve with home care.');
    matched.add('New confusion, fainting, or inability to stay awake.');
    matched.add('Persistent or uncontrolled pain despite self-care.');
  }

  return Array.from(matched).slice(0, 5);
}

async function triage({ symptoms, age, sex, duration, medicalHistory }) {
  const apiKey = process.env.OPENAI_API_KEY;
  const normalizedKey = apiKey ? String(apiKey).trim() : '';
  const isPlaceholder =
    !normalizedKey ||
    normalizedKey.toLowerCase() === 'your_real_key_here' ||
    normalizedKey.toLowerCase().includes('your_') ||
    normalizedKey.toLowerCase().includes('your ') ||
    normalizedKey.toLowerCase().includes('api key');

  if (isPlaceholder) {
    return {
      urgency: 'clinic',
      summary:
        'AI key is not configured, so this is a safe demo fallback. Based on provided symptoms, consult a general physician if symptoms persist or worsen.',
      follow_up_questions: [
        'Did the fever stay above 101F for more than 3 days?',
        'Any shortness of breath, chest pain, confusion, or severe dehydration?',
        'Any known exposure to contagious illness recently?',
      ],
      recommended_specialty: 'General physician',
      red_flags: inferRedFlags(symptoms),
      home_care: [
        'Hydration and adequate rest',
        'Monitor temperature and symptom progression',
        'Use clinician-approved OTC symptom relief',
      ],
      disclaimer:
        'Demo fallback (no OPENAI_API_KEY configured). Not medical advice. Seek urgent care if symptoms are severe or worsening.',
    };
  }
 
   const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
 
   const userPayload = {
     symptoms: redactPII(symptoms),
     age: age ?? null,
     sex: sex ?? null,
     duration: redactPII(duration),
     medicalHistory: redactPII(medicalHistory),
   };
 
   const system = [
     'You are a careful health triage assistant for a demo app.',
     'You do NOT provide a diagnosis. You provide safe next-step guidance and urgency.',
     'If the user input is missing key detail (severity, onset, risk factors), generate focused follow_up_questions to collect more info.',
     'Always include red-flag symptoms and advise emergency care when appropriate.',
     'For each urgency tier, provide lurning-safe advice and a clear rationale in summary.',
     'Output MUST be valid JSON only (no markdown).',
     'Schema:',
     '{ "urgency":"self_care"|"clinic"|"urgent_care"|"emergency", "summary":string, "follow_up_questions":string[], "recommended_specialty":string, "red_flags":string[], "home_care":string[], "disclaimer":string }',
   ].join('\n');
 
   const { content } = await callOpenAIChat({
     apiKey,
     model,
     temperature: 0.2,
     max_tokens: 650,
     messages: [
       { role: 'system', content: system },
       { role: 'user', content: JSON.stringify(userPayload) },
     ],
   });
 
   const parsed = safeJsonParse(content);
   if (parsed) return parsed;
 
   // Fallback: wrap as text if JSON fails.
   return {
     urgency: 'clinic',
     summary: String(content || '').slice(0, 4000),
     follow_up_questions: [],
     recommended_specialty: 'General physician',
     red_flags: [],
     home_care: [],
     disclaimer:
       'Demo only. Not medical advice. If symptoms are severe or worsening, seek urgent care.',
   };
 }
 
 async function summarizeVisit({ notes, patientContext }) {
  const apiKey = process.env.OPENAI_API_KEY;
  const normalizedKey = apiKey ? String(apiKey).trim() : '';
  const isPlaceholder =
    !normalizedKey ||
    normalizedKey.toLowerCase() === 'your_real_key_here' ||
    normalizedKey.toLowerCase().includes('your_') ||
    normalizedKey.toLowerCase().includes('your ') ||
    normalizedKey.toLowerCase().includes('api key');

  if (isPlaceholder) {
    const safeNotes = redactPII(notes);
    return {
      summary:
        `AI key is not configured, so this is a demo fallback summary. Visit notes received: ${String(safeNotes).slice(0, 600)}`,
      key_points: [
        'Clinical details should be reviewed by a licensed clinician',
        'This fallback avoids external AI calls',
      ],
      medications: ['Not extracted in fallback mode'],
      tests_or_followups: ['Follow-up based on clinician instruction'],
      red_flags: ['Any worsening symptoms should trigger urgent review'],
      disclaimer:
        'Demo fallback (no OPENAI_API_KEY configured). Not medical advice.',
    };
  }
 
   const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
   const payload = {
     notes: redactPII(notes),
     patientContext: redactPII(patientContext),
   };
 
   const system = [
     'You convert clinician notes into a clear patient-friendly summary for a demo health platform.',
     'Do NOT add facts that are not in the notes. If uncertain, say "not specified".',
     'Output MUST be valid JSON only (no markdown).',
     'Schema:',
     '{ "summary":string, "key_points":string[], "medications":string[], "tests_or_followups":string[], "red_flags":string[], "disclaimer":string }',
   ].join('\n');
 
   const { content } = await callOpenAIChat({
     apiKey,
     model,
     temperature: 0.2,
     max_tokens: 800,
     messages: [
       { role: 'system', content: system },
       { role: 'user', content: JSON.stringify(payload) },
     ],
   });
 
   const parsed = safeJsonParse(content);
   if (parsed) return parsed;
 
   return {
     summary: String(content || '').slice(0, 4000),
     key_points: [],
     medications: [],
     tests_or_followups: [],
     red_flags: [],
     disclaimer:
       'Demo only. Not medical advice. Confirm details with your clinician.',
   };
 }
 
 module.exports = { triage, summarizeVisit, redactPII };
