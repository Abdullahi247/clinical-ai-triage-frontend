"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { TopAppBar } from "@/components/top-app-bar";
import { BottomNavBar, TabType } from "@/components/bottom-nav-bar";
import { PatientCard, Priority } from "@/components/patient-card";
import {
  Sparkles,
  Phone,
  Search,
  Users,
  Activity,
  Plus,
  ClipboardList,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { Tooltip as ReactTooltip } from "react-tooltip";

// --- Types ---
interface Patient {
  id: string;
  name: string;
  symptom: string;
  dob: string;
  timeAgo: string;
  priority: Priority;
  age: number;
  gender: string;
}

// --- Data ---
const MOCK_PATIENTS: Patient[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    symptom: "Severe chest pain and difficulty breathing",
    dob: "05/14/1972",
    timeAgo: "4 mins ago",
    priority: "URGENT",
    age: 45,
    gender: "Female",
  },
  {
    id: "2",
    name: "Marcus Thompson",
    symptom: "Persistent cough and mild fever for 3 days",
    dob: "11/22/1990",
    timeAgo: "15 mins ago",
    priority: "MODERATE",
    age: 33,
    gender: "Male",
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    symptom: "Requesting prescription refill for allergy medication",
    dob: "08/30/1985",
    timeAgo: "45 mins ago",
    priority: "LOW",
    age: 38,
    gender: "Female",
  },
];

const CALL_DATA = [
  { time: "08:00", calls: 12 },
  { time: "09:00", calls: 18 },
  { time: "10:00", calls: 32 },
  { time: "11:00", calls: 38 },
  { time: "12:00", calls: 30 },
  { time: "13:00", calls: 24 },
  { time: "14:00", calls: 20 },
  { time: "15:00", calls: 15 },
  { time: "16:00", calls: 12 },
];

const URGENCY_DATA = [
  { name: "Urgent", value: 14, color: "#ba1a1a" },
  { name: "Moderate", value: 42, color: "#a33500" },
  { name: "Routine", value: 44, color: "#0052cc" },
];

export default function ClinicalApp() {
  const [activeTab, setActiveTab] = useState<TabType>("triage");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(
    null,
  );
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const selectedPatient = MOCK_PATIENTS.find((p) => p.id === selectedPatientId);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <TopAppBar />
      <main className="pt-24 px-5 max-w-lg mx-auto sm:max-w-4xl lg:max-w-6xl">
        <AnimatePresence mode="wait">
          {activeTab === "triage" && (
            <TriageView
              patients={MOCK_PATIENTS}
              onSelectPatient={(id) => {
                setSelectedPatientId(id);
                setActiveTab("triage"); // In a real app we might switch screens, but for now we conditional render in TriageView
              }}
              onRegister={() => setActiveTab("register")}
              selectedPatient={selectedPatient}
              onBack={() => setSelectedPatientId(null)}
            />
          )}
          {activeTab === "insights" && <InsightsView />}
          {activeTab === "schedule" && <ScheduleView />}
          {activeTab === "directory" && <DirectoryView />}
          {activeTab === "register" && (
            <RegisterView onCancel={() => setActiveTab("triage")} />
          )}
        </AnimatePresence>
      </main>
      <BottomNavBar
        activeTab={activeTab === "register" ? "triage" : activeTab}
        onTabChange={(t) => {
          setActiveTab(t);
          setSelectedPatientId(null);
        }}
      />

      {/* Floating Action Button */}
      {activeTab !== "register" && (
        <button className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-40 group">
          <Phone
            size={28}
            className="group-hover:rotate-12 transition-transform"
          />
        </button>
      )}
    </div>
  );
}

// --- Login Screen ---
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
      >
        <div className="p-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-3 text-primary mb-2">
              <Activity size={32} />
              <span className="text-2xl font-black tracking-tighter">
                Clinic AI
              </span>
            </div>
            <h2 className="text-2xl font-bold text-on-surface">
              Secure Staff Portal
            </h2>
            <p className="text-sm text-on-surface-variant font-medium">
              Access your clinical dashboard
            </p>
            <p className="text-sm text-on-surface-variant font-medium">
              Demo Credentials: Email: yusuf@gmail.com ,  <br />
              password: Password
            </p>
          </div>

          <div className="flex border-b border-outline-variant">
            <button className="flex-1 pb-4 text-center text-xs font-black tracking-widest uppercase border-b-2 border-primary text-primary">
              Login
            </button>
            <button
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Please Sign in with demo details instead "
              className="flex-1 pb-4 text-center text-xs font-black tracking-widest uppercase text-slate-400 hover:text-slate-600 transition-colors"
            >
              Sign Up
            </button>
          </div>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              onLogin();
            }}
          >
            <div className="space-y-1.5">
              <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 ml-1">
                Work Email
              </label>
              <input
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:bg-white outline-none transition-all font-medium text-sm"
                placeholder="dr.smith@clinic.ai"
                type="email"
                required
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black tracking-widest uppercase text-slate-500">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <input
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:bg-white outline-none transition-all font-medium text-sm"
                placeholder="••••••••"
                type="password"
                required
              />
            </div>
            <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-sm shadow-md hover:bg-primary/90 transition-all active:scale-[0.98]">
              Sign In to Portal
            </button>
          </form>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-slate-100"></div>
            <span className="flex-shrink mx-4 text-[9px] font-black tracking-widest text-slate-400 uppercase">
              Secure Biometrics
            </span>
            <div className="flex-grow border-t border-slate-100"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors font-bold text-xs">
              <Users size={16} /> FaceID
            </button>
            <button className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors font-bold text-xs">
              <Activity size={16} /> TouchID
            </button>
          </div>
        </div>
        <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
          <p className="text-xs font-medium text-slate-500">
            New to the staff portal?{" "}
            <button className="text-primary font-bold hover:underline">
              Create an account
            </button>
          </p>
        </div>
      </motion.div>
      <ReactTooltip id="my-tooltip" />
    </div>
  );
}

// --- Triage View ---
function TriageView({
  patients,
  onSelectPatient,
  selectedPatient,
  onBack,
  onRegister,
}: {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
  selectedPatient?: Patient;
  onBack: () => void;
  onRegister: () => void;
}) {
  if (selectedPatient) {
    return <PatientDetailView patient={selectedPatient} onBack={onBack} />;
  }

  return (
    <motion.div
      key="triage"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">
            Active Triage
          </h2>
          <p className="text-slate-500 font-medium">
            Real-time patient monitoring.
          </p>
        </div>
        <button
          onClick={onRegister}
          className="bg-primary text-white px-6 py-2.5 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-primary/10 hover:opacity-90 transition-opacity"
        >
          <Plus size={16} /> New Patient
        </button>
      </div>

      <div className="p-5 rounded-3xl bg-primary/5 border border-primary/10 flex gap-4 items-start shadow-sm shadow-primary/5">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
          <Sparkles size={20} />
        </div>
        <div>
          <h3 className="font-bold text-primary mb-1">AI Triage Active</h3>
          <p className="text-sm text-slate-700 leading-snug">
            3 patients require immediate attention based on prioritized symptoms
            and history.
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {["All", "Urgent", "Moderate", "Low"].map((f, i) => (
          <button
            key={f}
            className={cn(
              "px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all shadow-sm flex-shrink-0",
              i === 0
                ? "bg-primary text-white"
                : "bg-white text-slate-500 border border-slate-100 hover:bg-slate-50",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map((p) => (
          <PatientCard
            key={p.id}
            {...p}
            onViewDetails={() => onSelectPatient(p.id)}
            onBookAppointment={() => {}}
          />
        ))}
      </div>
    </motion.div>
  );
}

// --- Detail View ---
function PatientDetailView({
  patient,
  onBack,
}: {
  patient: Patient;
  onBack: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pb-10"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mb-6"
      >
        <Plus className="rotate-45" size={16} /> Back to Patients
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-slate-100 overflow-hidden shadow-inner">
            <img
              src={`https://picsum.photos/seed/${patient.id}/200`}
              alt={patient.name}
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              {patient.name}
            </h2>
            <div className="flex gap-4 mt-1 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>DOB: {patient.dob}</span>
              <span>•</span>
              <span>Age: {patient.age}</span>
              <span>•</span>
              <span>{patient.gender}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 md:flex-none px-6 py-3.5 rounded-2xl border border-slate-200 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors">
            Contact
          </button>
          <button className="flex-1 md:flex-none px-6 py-3.5 rounded-2xl bg-error text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-error/20 hover:opacity-90">
            Escalate
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-8 space-y-8">
          <section className="bg-primary/5 border border-primary/10 rounded-3xl p-6">
            <div className="flex items-start gap-4">
              <Sparkles className="text-primary mt-1" size={24} />
              <div>
                <h3 className="font-black text-primary text-sm uppercase tracking-widest mb-2">
                  AI Impression
                </h3>
                <p className="text-slate-700 leading-relaxed font-medium">
                  Patient presents with acute symptoms correlating with
                  high-stress biological markers. Recommended observation for 15
                  minutes. Rule out localized distress based on normal vitals.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">
              Symptom Transcript
            </h3>
            <div className="space-y-6">
              {[
                {
                  r: "AI",
                  m: "Tell me more about what you&apos;re feeling right now.",
                },
                {
                  r: "PT",
                  m: "It started about 45 minutes ago. Sharp tightness in my chest. Makes it hard to focus.",
                },
                { r: "AI", m: "Are you experiencing any shortness of breath?" },
              ].map((c, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex gap-3",
                    c.r === "PT" ? "flex-row-reverse" : "",
                  )}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black",
                      c.r === "AI"
                        ? "bg-slate-100 text-slate-500"
                        : "bg-primary text-white",
                    )}
                  >
                    {c.r}
                  </div>
                  <div
                    className={cn(
                      "p-4 rounded-2xl max-w-[80%]",
                      c.r === "AI"
                        ? "bg-slate-50 rounded-tl-sm"
                        : "bg-primary-container text-white rounded-tr-sm",
                    )}
                  >
                    <p className="text-sm font-medium">{c.m}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="md:col-span-4 space-y-6">
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
              Vital Indicators
            </h3>
            <div className="space-y-4">
              {[
                { l: "Heart Rate", v: "92 BPM", c: "text-rose-500" },
                { l: "Oxygen", v: "98%", c: "text-blue-500" },
                { l: "Temp", v: "98.6° F", c: "text-amber-500" },
              ].map((v) => (
                <div
                  key={v.l}
                  className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-50"
                >
                  <span className="text-xs font-bold text-slate-500">
                    {v.l}
                  </span>
                  <span className={cn("font-black", v.c)}>{v.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// --- Insights View ---
function InsightsView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 pb-20"
    >
      <div className="mb-4">
        <h2 className="text-3xl font-black tracking-tight text-slate-900">
          Clinic Analytics
        </h2>
        <p className="text-slate-500 font-medium">
          Real-time performance and patient flow metrics.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: "Calls Today", v: "142", d: "+12%" },
          { l: "Avg Triage", v: "4m 12s", d: "-0.4s" },
          { l: "Satisfaction", v: "94%", d: "+2%" },
          { l: "Staff Active", v: "8", d: "Stable" },
        ].map((m) => (
          <div
            key={m.l}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm"
          >
            <p className="text-[9px] font-black tracking-widest uppercase text-slate-400 mb-1">
              {m.l}
            </p>
            <div className="flex items-end justify-between">
              <span className="text-xl font-black text-slate-900">{m.v}</span>
              <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">
                {m.d}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-[400px]">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-8">
            Call Volume Flow
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={CALL_DATA}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "#94A3B8" }}
              />
              <YAxis hide />
              <Tooltip
                cursor={{ fill: "rgba(0, 82, 204, 0.05)" }}
                contentStyle={{
                  borderRadius: "16px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              />
              <Bar dataKey="calls" fill="#0052cc" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-8">
            Urgency Distribution
          </h3>
          <div className="flex-grow flex items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <RePieChart>
                <Pie
                  data={URGENCY_DATA}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {URGENCY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {URGENCY_DATA.map((d) => (
              <div key={d.name} className="text-center">
                <span className="block text-[10px] font-black uppercase text-slate-400 mb-1">
                  {d.name}
                </span>
                <span
                  className="block font-bold text-sm"
                  style={{ color: d.color }}
                >
                  {d.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// --- Schedule View ---
function ScheduleView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black tracking-tight text-slate-900">
          Schedule
        </h2>
        <button className="bg-primary text-white p-3 rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
          <Plus size={24} />
        </button>
      </div>

      <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold text-on-surface">October 2023</h3>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-slate-50 transition-colors opacity-50">
              <Plus size={20} className="rotate-45" />
            </button>
            <button className="p-2 rounded-full hover:bg-slate-100 transition-colors">
              <Plus size={20} className="rotate-90" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black tracking-widest text-slate-400 mb-6">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 31 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "aspect-square flex items-center justify-center rounded-xl text-sm font-bold transition-all cursor-pointer",
                i === 3
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "hover:bg-slate-50",
              )}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-4">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">
          Today&apos;s Timeline
        </h4>
        {[
          {
            t: "09:00 AM",
            p: "Sarah Jenkins",
            s: "Follow-up",
            c: "bg-blue-50 text-blue-700",
          },
          {
            t: "10:15 AM",
            p: "Marcus Thompson",
            s: "Initial Triage",
            c: "bg-amber-50 text-amber-700",
          },
          {
            t: "11:30 AM",
            p: "David Miller",
            s: "Urgent Consult",
            c: "bg-error-container text-on-error-container",
          },
        ].map((a, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex items-center gap-6"
          >
            <div className="w-20 text-center flex-shrink-0">
              <p className="text-sm font-black text-slate-900">
                {a.t.split(" ")[0]}
              </p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {a.t.split(" ")[1]}
              </p>
            </div>
            <div className="h-10 w-px bg-slate-100" />
            <div>
              <p className="font-bold text-slate-900">{a.p}</p>
              <span
                className={cn(
                  "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
                  a.c,
                )}
              >
                {a.s}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// --- Directory View ---
function DirectoryView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-3xl font-black tracking-tight text-slate-900">
          Directory
        </h2>
        <p className="text-slate-500 font-medium">
          Connect with clinic staff and active patients.
        </p>
      </div>

      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={20}
        />
        <input
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white focus:border-primary outline-none shadow-sm transition-all text-sm font-medium"
          placeholder="Search clinical staff or patient IDs..."
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {[
          {
            n: "Dr. Alana Burke",
            r: "Chief Cardiologist",
            t: "DOCTOR",
            c: "bg-blue-100 text-blue-700",
          },
          {
            n: "Benjamin Carter",
            r: "Lead ER Specialist",
            t: "NURSE",
            c: "bg-emerald-100 text-emerald-700",
          },
          {
            n: "Clara Evans",
            r: "Post-Op Recovery",
            t: "PATIENT",
            c: "bg-orange-100 text-orange-700",
          },
          {
            n: "Dr. David Nguyen",
            r: "Pediatrician",
            t: "DOCTOR",
            c: "bg-blue-100 text-blue-700",
          },
        ].map((u, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-primary">
                {u.n.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">
                  {u.n}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className={cn(
                      "text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
                      u.c,
                    )}
                  >
                    {u.t}
                  </span>
                  <span className="text-[10px] text-slate-400 italic">
                    {u.r}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2.5 rounded-xl border border-slate-100 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
                <Phone size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// --- Register View ---
function RegisterView({ onCancel }: { onCancel: () => void }) {
  const [step, setStep] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-10"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black tracking-tight text-slate-900">
          Patient Registration
        </h2>
        <p className="text-slate-500 font-medium">
          Complete the clinical intake form to create a new record.
        </p>
      </div>

      <div className="flex justify-between items-center max-w-md mx-auto">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-background transition-all",
                step >= s
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-400",
              )}
            >
              {s}
            </div>
            <span
              className={cn(
                "text-[9px] font-black uppercase tracking-widest",
                step >= s ? "text-primary" : "text-slate-400",
              )}
            >
              {s === 1 ? "Identity" : s === 2 ? "Clinical" : "Review"}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-6"
            >
              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 ml-1">
                  Full Legal Name
                </label>
                <input
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:bg-white outline-none transition-all text-sm font-medium"
                  placeholder="Jonathan Doe"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 ml-1">
                    DOB
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:bg-white outline-none font-medium text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 ml-1">
                    Gender
                  </label>
                  <select className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:bg-white outline-none font-medium text-xs">
                    <option>Select Option</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-6"
            >
              <div className="space-y-1.5">
                <label className="text-[10px] font-black tracking-widest uppercase text-slate-500 ml-1">
                  Primary Symptoms
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:bg-white outline-none transition-all text-sm font-medium resize-none"
                  placeholder="Describe the reason for visit..."
                />
              </div>
              <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex gap-3 items-start">
                <Sparkles
                  className="text-primary mt-1 flex-shrink-0"
                  size={20}
                />
                <p className="text-xs font-medium text-primary leading-snug">
                  AI Smart-Capture active. Our assistant is analyzing your input
                  for ICD-10 suggestions.
                </p>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="text-center py-10"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ClipboardList size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Ready to Submit
              </h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Please confirm clinical data before finalizing the patient
                record.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-4 pt-4 border-t border-slate-50">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3.5 rounded-2xl border border-slate-200 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95 flex-1"
            >
              Back
            </button>
          ) : (
            <button
              onClick={onCancel}
              className="px-6 py-3.5 rounded-2xl border border-slate-200 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95 flex-1"
            >
              Cancel
            </button>
          )}
          <button
            onClick={() => (step < 3 ? setStep(step + 1) : onCancel())}
            className="px-8 py-3.5 rounded-2xl bg-primary text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all flex-1"
          >
            {step === 3 ? "Save Patient" : "Continue"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
