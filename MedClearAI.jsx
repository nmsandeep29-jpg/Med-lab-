import { useState, useEffect } from "react";

const EMERGENCY_KEYWORDS = [
  "chest pain","chest pressure","chest tightness","heart attack","trouble breathing",
  "can't breathe","cannot breathe","difficulty breathing","shortness of breath",
  "fainting","fainted","passed out","unconscious","stroke","facial drooping",
  "severe allergic reaction","anaphylaxis","throat closing","suicidal","suicide",
  "want to die","kill myself","severe bleeding","uncontrolled bleeding","seizure","overdose"
];

function hasEmergency(text) {
  const lower = text.toLowerCase();
  return EMERGENCY_KEYWORDS.some(kw => lower.includes(kw));
}

async function callClaude(systemPrompt, userMessage) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }]
      })
    });
    const data = await res.json();
    return data.content?.[0]?.text || "Unable to generate a response. Please try again.";
  } catch {
    return "Error connecting to AI. Please check your connection and try again.";
  }
}

function saveSummary(text, filename = "medclear-summary.txt") {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const C = {
  primary: "#0e7490",
  primaryHover: "#0c6580",
  primaryLight: "#ecfeff",
  primaryMid: "#a5f3fc",
  accent: "#059669",
  accentLight: "#ecfdf5",
  text: "#0f172a",
  muted: "#64748b",
  border: "#e2e8f0",
  bg: "#f8fafb",
  white: "#ffffff",
  warning: "#b45309",
  warningBg: "#fffbeb",
  warningBorder: "#fde68a",
  danger: "#b91c1c",
  dangerBg: "#fef2f2",
  dangerBorder: "#fca5a5",
};

function DisclaimerBanner() {
  return (
    <div style={{
      background: `linear-gradient(90deg, ${C.primary} 0%, ${C.accent} 100%)`,
      color: "#fff",
      padding: "7px 16px",
      textAlign: "center",
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: "0.015em",
    }}>
      Educational purposes only — Not medical advice. Always consult a licensed healthcare provider.
    </div>
  );
}

function EmergencyAlert() {
  return (
    <div style={{
      background: C.dangerBg,
      border: `1.5px solid ${C.dangerBorder}`,
      borderRadius: 12,
      padding: "14px 18px",
      marginBottom: 20,
      display: "flex",
      gap: 14,
      alignItems: "flex-start",
    }}>
      <span style={{ fontSize: 22, lineHeight: 1 }}>🚨</span>
      <div>
        <div style={{ fontWeight: 700, color: C.danger, fontSize: 15, marginBottom: 4 }}>Possible Emergency Detected</div>
        <div style={{ color: "#991b1b", fontSize: 13.5, lineHeight: 1.65 }}>
          You mentioned symptoms that may require immediate attention. If this could be an emergency,{" "}
          <strong>call 911 now</strong> or go to the nearest emergency room. Do not wait. Do not rely on this app.
        </div>
      </div>
    </div>
  );
}

function Navbar({ page, setPage }) {
  const items = [
    { id: "simplify", label: "Simplify Text" },
    { id: "appointment", label: "Appointment Prep" },
    { id: "medication", label: "Medications" },
    { id: "questions", label: "Questions" },
  ];
  return (
    <nav style={{
      background: C.white,
      borderBottom: `1px solid ${C.border}`,
      position: "sticky",
      top: 0,
      zIndex: 50,
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    }}>
      <div style={{
        maxWidth: 900, margin: "0 auto", padding: "0 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 54,
      }}>
        <button
          onClick={() => setPage("home")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8, padding: 0,
          }}
        >
          <span style={{ fontSize: 20 }}>🩺</span>
          <span style={{
            fontFamily: "'Crimson Pro', Georgia, serif",
            fontWeight: 700, fontSize: 20, color: C.primary,
          }}>MedClear AI</span>
        </button>
        <div style={{ display: "flex", gap: 2, overflowX: "auto" }}>
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              style={{
                background: page === item.id ? C.primaryLight : "transparent",
                color: page === item.id ? C.primary : C.muted,
                border: "none",
                borderRadius: 8,
                padding: "5px 11px",
                fontSize: 13,
                fontWeight: page === item.id ? 600 : 400,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function FeatureCard({ icon, title, description, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? `linear-gradient(135deg, ${C.primaryLight}, ${C.accentLight})` : C.white,
        border: `1.5px solid ${hover ? C.primary : C.border}`,
        borderRadius: 16,
        padding: "24px 20px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s",
        transform: hover ? "translateY(-2px)" : "none",
        boxShadow: hover ? `0 6px 20px rgba(14,116,144,0.13)` : "0 1px 3px rgba(0,0,0,0.05)",
        width: "100%",
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
      <div style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        fontWeight: 700, fontSize: 17, color: C.text, marginBottom: 6,
      }}>{title}</div>
      <div style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.65 }}>{description}</div>
    </button>
  );
}

function OutputCard({ text, onSave }) {
  if (!text) return null;
  const lines = text.split("\n");
  return (
    <div style={{
      background: C.white,
      border: `1px solid ${C.border}`,
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    }}>
      <div style={{
        background: `linear-gradient(90deg, ${C.primaryLight}, ${C.accentLight})`,
        borderBottom: `1px solid ${C.border}`,
        padding: "12px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontWeight: 600, color: C.primary, fontSize: 14 }}>
          ✦ AI Summary
        </span>
        <button
          onClick={onSave}
          style={{
            background: C.primary, color: "#fff", border: "none",
            borderRadius: 8, padding: "6px 14px", fontSize: 12.5,
            fontWeight: 600, cursor: "pointer",
          }}
        >
          💾 Save Summary
        </button>
      </div>
      <div style={{ padding: "20px 24px" }}>
        {lines.map((line, i) => {
          if (!line.trim()) return <div key={i} style={{ height: 8 }} />;
          if (line.startsWith("## ")) {
            return (
              <div key={i} style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontWeight: 700, fontSize: 16, color: C.primary,
                marginTop: i > 0 ? 20 : 0, marginBottom: 8,
                paddingBottom: 6,
                borderBottom: `1px solid ${C.primaryMid}`,
              }}>
                {line.slice(3)}
              </div>
            );
          }
          if (line.match(/^[-•*]\s/)) {
            return (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 5, paddingLeft: 2 }}>
                <span style={{ color: C.accent, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>›</span>
                <span style={{ fontSize: 13.5, color: C.text, lineHeight: 1.7 }}>
                  {line.replace(/^[-•*]\s+/, "").replace(/\*\*(.*?)\*\*/g, "$1")}
                </span>
              </div>
            );
          }
          if (line.match(/^\d+\.\s/)) {
            const [num, ...rest] = line.split(". ");
            return (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 5, paddingLeft: 2 }}>
                <span style={{
                  color: C.white, background: C.primary, fontSize: 11, fontWeight: 700,
                  width: 20, height: 20, borderRadius: "50%", display: "flex",
                  alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2,
                }}>{num}</span>
                <span style={{ fontSize: 13.5, color: C.text, lineHeight: 1.7 }}>
                  {rest.join(". ").replace(/\*\*(.*?)\*\*/g, "$1")}
                </span>
              </div>
            );
          }
          return (
            <p key={i} style={{ fontSize: 13.5, color: C.text, lineHeight: 1.75, margin: "0 0 4px" }}>
              {line.replace(/\*\*(.*?)\*\*/g, "$1")}
            </p>
          );
        })}
        <div style={{
          marginTop: 20, padding: "10px 14px",
          background: C.warningBg, border: `1px solid ${C.warningBorder}`,
          borderRadius: 8, fontSize: 12.5, color: C.warning, lineHeight: 1.5,
        }}>
          ⚠️ Educational information only. This is not medical advice and does not replace consultation with a licensed healthcare provider.
        </div>
      </div>
    </div>
  );
}

function InputCard({ children }) {
  return (
    <div style={{
      background: C.white,
      border: `1px solid ${C.border}`,
      borderRadius: 16,
      padding: "24px",
      marginBottom: 20,
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
    }}>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  border: `1px solid ${C.border}`,
  borderRadius: 10,
  padding: "10px 14px",
  fontSize: 14,
  fontFamily: "inherit",
  color: C.text,
  resize: "vertical",
  outline: "none",
  boxSizing: "border-box",
  lineHeight: 1.65,
  background: "#fcfcfd",
  transition: "border-color 0.15s",
};

function ActionButton({ onClick, disabled, loading, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        background: disabled || loading
          ? C.muted
          : `linear-gradient(135deg, ${C.primary} 0%, ${C.accent} 100%)`,
        color: "#fff",
        border: "none",
        borderRadius: 10,
        padding: "12px 28px",
        fontSize: 15,
        fontWeight: 600,
        cursor: disabled || loading ? "not-allowed" : "pointer",
        width: "100%",
        marginTop: 12,
        transition: "opacity 0.2s",
        opacity: disabled ? 0.7 : 1,
      }}
    >
      {children}
    </button>
  );
}

function Label({ children }) {
  return (
    <label style={{
      display: "block",
      fontSize: 13.5,
      fontWeight: 600,
      color: C.text,
      marginBottom: 6,
    }}>{children}</label>
  );
}

const SYSTEM_SIMPLIFY = `You are MedClear AI, a health literacy assistant. Your only role is to help people understand medical text.
ABSOLUTE RULES:
- NEVER say "you have [condition]" or diagnose in any way
- NEVER tell users to start, stop, or change any medication
- NEVER provide treatment recommendations
- NEVER claim to replace a doctor
- If the text mentions symptoms that could be emergencies (chest pain, stroke signs, severe breathing difficulty), note that emergency services should be contacted immediately
Always end your response with: "Educational only. Not medical advice."
Respond using ONLY these sections with ## headers:
## Simple Summary
## Key Medical Terms Explained
## Important Questions to Ask Your Doctor`;

const SYSTEM_APPOINTMENT = `You are MedClear AI, a health literacy assistant helping patients prepare for doctor appointments.
ABSOLUTE RULES:
- NEVER diagnose or say "you have [condition]"
- NEVER tell users to start, stop, or change medications
- NEVER give treatment advice
- Help organize their thoughts and generate useful questions only
Always end with: "Educational only. Not medical advice."
Respond using ONLY these sections with ## headers:
## Visit Summary
## Organized Symptom List
## Top 5 Questions to Ask Your Doctor
## Things to Bring to the Appointment`;

const SYSTEM_MEDICATION = `You are MedClear AI, a health literacy assistant providing general medication education.
ABSOLUTE RULES:
- NEVER tell a user to take, stop, or change this medication
- NEVER diagnose or say "you should take this for [condition]"
- Provide only general educational information
- ALWAYS end with: "Do not start, stop, or change medication without a licensed clinician."
Respond using ONLY these sections with ## headers:
## What It Is Commonly Used For
## Common Side Effects
## Important Safety Reminders
## Questions to Ask Your Pharmacist or Doctor`;

const SYSTEM_QUESTIONS = `You are MedClear AI, helping patients ask better questions at their doctor appointments.
ABSOLUTE RULES:
- NEVER diagnose or say "you have [condition]"
- NEVER provide treatment advice
- Generate empowering educational questions only
Always end with: "Educational only. Not medical advice."
Respond using ONLY these sections with ## headers (include 8-10 questions total spread across categories):
## Causes & Understanding
## Tests & Diagnosis
## Treatment Options
## Risks & Concerns
## Lifestyle & Self-Care
## Follow-Up & Next Steps`;

function PageHeader({ icon, title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        fontSize: 28, fontWeight: 700, color: C.text,
        marginBottom: 6, display: "flex", alignItems: "center", gap: 10,
      }}>
        <span style={{ fontSize: 26 }}>{icon}</span> {title}
      </h2>
      <p style={{ color: C.muted, fontSize: 14.5, lineHeight: 1.6 }}>{subtitle}</p>
    </div>
  );
}

function SimplifyPage() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [emergency, setEmergency] = useState(false);

  const handle = async () => {
    setEmergency(hasEmergency(text));
    setLoading(true);
    const result = await callClaude(SYSTEM_SIMPLIFY, `Please simplify this medical text:\n\n${text}`);
    setOutput(result);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader icon="📄" title="Simplify Medical Text" subtitle="Paste medical notes, lab results, discharge instructions, or any medical document to get a plain-language explanation." />
      {emergency && <EmergencyAlert />}
      <InputCard>
        <Label>Paste your medical text below</Label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="e.g. 'Patient presents with bilateral lower extremity edema... BNP 840 pg/mL... echocardiogram reveals EF of 35%...'"
          style={{ ...inputStyle, minHeight: 180 }}
        />
        <ActionButton onClick={handle} loading={loading} disabled={!text.trim()}>
          {loading ? "✨ Simplifying..." : "✨ Simplify This Text"}
        </ActionButton>
      </InputCard>
      {output && <OutputCard text={output} onSave={() => saveSummary(output, "simplified-medical-text.txt")} />}
    </div>
  );
}

function AppointmentPage() {
  const [form, setForm] = useState({ concern: "", symptoms: "", duration: "", medications: "", understanding: "" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [emergency, setEmergency] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handle = async () => {
    const all = Object.values(form).join(" ");
    setEmergency(hasEmergency(all));
    setLoading(true);
    const msg = `Help me prepare for my doctor appointment:
Main concern: ${form.concern}
Symptoms or questions: ${form.symptoms}
How long: ${form.duration}
Current medications: ${form.medications}
What I want to understand: ${form.understanding}`;
    const result = await callClaude(SYSTEM_APPOINTMENT, msg);
    setOutput(result);
    setLoading(false);
  };

  const fields = [
    { k: "concern", label: "Main Concern", ph: "What is the primary reason for your visit?", rows: 2 },
    { k: "symptoms", label: "Symptoms or Questions", ph: "Describe your symptoms or list what's bothering you...", rows: 3 },
    { k: "duration", label: "How Long Has This Been Happening?", ph: "e.g. 3 days, about 2 weeks, on and off for months...", rows: 2 },
    { k: "medications", label: "Current Medications & Supplements", ph: "List any medications, vitamins, or supplements you currently take (or 'none')...", rows: 2 },
    { k: "understanding", label: "What Would You Like to Understand Better?", ph: "What would you like your doctor to explain to you?", rows: 2 },
  ];

  return (
    <div>
      <PageHeader icon="📋" title="Appointment Prep" subtitle="Fill in what you know and get an organized summary with smart questions ready for your doctor." />
      {emergency && <EmergencyAlert />}
      <InputCard>
        {fields.map(f => (
          <div key={f.k} style={{ marginBottom: 16 }}>
            <Label>{f.label}</Label>
            <textarea
              value={form[f.k]}
              onChange={e => set(f.k, e.target.value)}
              placeholder={f.ph}
              rows={f.rows}
              style={{ ...inputStyle }}
            />
          </div>
        ))}
        <ActionButton onClick={handle} loading={loading} disabled={!form.concern.trim()}>
          {loading ? "📋 Preparing your visit..." : "📋 Prepare My Visit"}
        </ActionButton>
      </InputCard>
      {output && <OutputCard text={output} onSave={() => saveSummary(output, "appointment-prep.txt")} />}
    </div>
  );
}

function MedicationPage() {
  const [med, setMed] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);
    const result = await callClaude(SYSTEM_MEDICATION, `Explain this medication in plain language: ${med}`);
    setOutput(result);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader icon="💊" title="Medication Explainer" subtitle="Enter a medication name to understand what it's for, common side effects, and what to ask your pharmacist." />
      <div style={{
        background: C.warningBg, border: `1px solid ${C.warningBorder}`,
        borderRadius: 10, padding: "11px 16px", marginBottom: 20,
        fontSize: 13, color: C.warning, fontWeight: 500,
      }}>
        ⚠️ Do not start, stop, or change any medication without consulting a licensed clinician.
      </div>
      <InputCard>
        <Label>Medication Name</Label>
        <input
          type="text"
          value={med}
          onChange={e => setMed(e.target.value)}
          onKeyDown={e => e.key === "Enter" && med.trim() && !loading && handle()}
          placeholder="e.g. Metformin, Lisinopril, Atorvastatin, Levothyroxine..."
          style={{ ...inputStyle, minHeight: "auto" }}
        />
        <ActionButton onClick={handle} loading={loading} disabled={!med.trim()}>
          {loading ? "💊 Looking up..." : "💊 Explain This Medication"}
        </ActionButton>
      </InputCard>
      {output && <OutputCard text={output} onSave={() => saveSummary(output, "medication-explainer.txt")} />}
    </div>
  );
}

function QuestionsPage() {
  const [topic, setTopic] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);
    const result = await callClaude(SYSTEM_QUESTIONS, `Generate doctor questions for: ${topic}`);
    setOutput(result);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader icon="❓" title="Doctor Question Generator" subtitle="Enter a diagnosis, symptom, test, medication, or procedure to get 8–10 organized questions for your doctor." />
      <InputCard>
        <Label>What would you like to understand?</Label>
        <input
          type="text"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          onKeyDown={e => e.key === "Enter" && topic.trim() && !loading && handle()}
          placeholder="e.g. Type 2 diabetes, high blood pressure, MRI scan, knee replacement surgery..."
          style={{ ...inputStyle, minHeight: "auto" }}
        />
        <ActionButton onClick={handle} loading={loading} disabled={!topic.trim()}>
          {loading ? "❓ Generating questions..." : "❓ Generate Questions"}
        </ActionButton>
      </InputCard>
      {output && <OutputCard text={output} onSave={() => saveSummary(output, "doctor-questions.txt")} />}
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      <div style={{ textAlign: "center", padding: "40px 0 44px" }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.primaryLight}, ${C.accentLight})`,
          border: `2px solid ${C.primaryMid}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 20px", fontSize: 32,
        }}>🩺</div>
        <h1 style={{
          fontFamily: "'Crimson Pro', Georgia, serif",
          fontSize: "clamp(32px, 6vw, 52px)",
          fontWeight: 700, color: C.text,
          margin: "0 0 12px", lineHeight: 1.15,
        }}>MedClear AI</h1>
        <p style={{
          fontSize: "clamp(15px, 2.5vw, 18px)", color: C.muted,
          maxWidth: 440, margin: "0 auto 20px", lineHeight: 1.65,
        }}>
          Understand medical information in simple language.
        </p>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: C.primaryLight, border: `1px solid ${C.primaryMid}`,
          borderRadius: 20, padding: "6px 16px",
          fontSize: 12.5, color: C.primary, fontWeight: 600,
        }}>
          <span>✦</span> Powered by AI — Never a replacement for your doctor
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 16,
      }}>
        <FeatureCard
          icon="📄"
          title="Simplify Medical Text"
          description="Paste discharge notes, lab results, or medical articles for a plain-language breakdown."
          onClick={() => setPage("simplify")}
        />
        <FeatureCard
          icon="📋"
          title="Appointment Prep"
          description="Organize your symptoms and walk in with smart questions ready for your doctor."
          onClick={() => setPage("appointment")}
        />
        <FeatureCard
          icon="💊"
          title="Medication Explainer"
          description="Learn what a medication is used for, its side effects, and what to ask your pharmacist."
          onClick={() => setPage("medication")}
        />
        <FeatureCard
          icon="❓"
          title="Question Generator"
          description="Get 8–10 organized questions for any diagnosis, test, or procedure you want to understand."
          onClick={() => setPage("questions")}
        />
      </div>

      <div style={{
        marginTop: 40, padding: "20px 24px",
        background: C.white, border: `1px solid ${C.border}`,
        borderRadius: 14, display: "flex", gap: 14, alignItems: "flex-start",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}>
        <span style={{ fontSize: 22 }}>ℹ️</span>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>
          <strong style={{ color: C.text }}>About MedClear AI:</strong> This app helps you understand medical information and prepare for conversations with your healthcare provider. It does not diagnose, treat, or replace professional medical care. For emergencies, always call <strong style={{ color: C.danger }}>911</strong> or visit your nearest emergency room.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `* { box-sizing: border-box; } body { margin: 0; } textarea:focus, input:focus { border-color: #0e7490 !important; box-shadow: 0 0 0 3px rgba(14,116,144,0.1); }`;
    document.head.appendChild(style);
  }, []);

  const pageMap = {
    home: <HomePage setPage={setPage} />,
    simplify: <SimplifyPage />,
    appointment: <AppointmentPage />,
    medication: <MedicationPage />,
    questions: <QuestionsPage />,
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Source Sans 3', 'Segoe UI', system-ui, sans-serif", color: C.text }}>
      <DisclaimerBanner />
      <Navbar page={page} setPage={setPage} />
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "36px 20px 60px" }}>
        {pageMap[page] || pageMap.home}
      </main>
      <footer style={{
        background: C.white, borderTop: `1px solid ${C.border}`,
        padding: "24px 20px", textAlign: "center",
      }}>
        <p style={{ fontSize: 12.5, color: C.muted, margin: 0 }}>
          🩺 MedClear AI — Educational purposes only. Not a substitute for professional medical advice, diagnosis, or treatment.
        </p>
        <p style={{ fontSize: 12.5, color: C.muted, margin: "4px 0 0" }}>
          Medical emergency? Call <strong style={{ color: C.danger }}>911</strong> immediately.
        </p>
      </footer>
    </div>
  );
}
