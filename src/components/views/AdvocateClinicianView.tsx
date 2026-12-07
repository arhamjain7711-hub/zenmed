import React, { useState } from 'react';
import { PatientStay, RecoveryMetric, InsuranceClaim } from '../../types';
import {
  Stethoscope,
  Activity,
  Heart,
  CheckCircle2,
  AlertCircle,
  FileText,
  Send,
  Sparkles,
  ClipboardList,
  ShieldCheck,
  UserCheck,
  Clock
} from 'lucide-react';

interface AdvocateClinicianViewProps {
  stay: PatientStay;
  recovery: RecoveryMetric[];
  claim: InsuranceClaim;
  onLogVitals: (metric: RecoveryMetric) => void;
  onBroadcastUpdate: (text: string) => void;
}

export const AdvocateClinicianView: React.FC<AdvocateClinicianViewProps> = ({
  stay,
  recovery,
  claim,
  onLogVitals,
  onBroadcastUpdate,
}) => {
  const advocate = stay.assignedAdvocate;

  // New vitals state
  const [heartRate, setHeartRate] = useState(74);
  const [systolic, setSystolic] = useState(118);
  const [diastolic, setDiastolic] = useState(76);
  const [spO2, setSpO2] = useState(99);
  const [painLevel, setPainLevel] = useState(2);
  const [ambulationMeters, setAmbulationMeters] = useState(130);
  const [clinicalNotes, setClinicalNotes] = useState('Patient comfortable, surgical dressing clean and dry. Knee flexion measured at 75 degrees.');
  const [quickUpdateText, setQuickUpdateText] = useState('');
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  const handleVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMetric: RecoveryMetric = {
      day: `Day ${recovery.length} (Rounds)`,
      date: 'Today, Bedside Round',
      heartRate,
      systolicBp: systolic,
      diastolicBp: diastolic,
      spO2,
      painLevel,
      temperature: 98.6,
      ambulationDistanceMeters: ambulationMeters,
      notes: clinicalNotes,
    };
    onLogVitals(newMetric);
    alert('Vitals logged successfully into encrypted clinical chart!');
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickUpdateText.trim()) return;
    onBroadcastUpdate(quickUpdateText.trim());
    setQuickUpdateText('');
    setBroadcastSuccess(true);
    setTimeout(() => setBroadcastSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Clinician Top Header */}
      <div className="bg-gradient-to-r from-[#083a41] via-[#0d535c] to-[#12626e] text-white rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-3 py-1 rounded-md font-semibold flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-emerald-300" />
                Advocate & Clinical Operations Console
              </span>
              <span className="text-teal-200/80">Active Bedside Navigator: {advocate.name}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Patient Care & Bedside Advocacy Chart
            </h1>

            <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed max-w-2xl">
              Real-time bedside clinical data logging, physician round notes documentation, and seamless family updates dispatch.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shrink-0 text-xs space-y-1.5 min-w-[240px]">
            <div className="font-bold text-teal-100 uppercase tracking-wider text-[11px]">
              Active Patient Stay
            </div>
            <div className="font-bold text-base text-white">{stay.patientName} ({stay.age}y / {stay.gender})</div>
            <div className="text-teal-100">{stay.hospitalName}</div>
            <div className="text-emerald-300 font-semibold">{stay.roomNumber} · Day 2 Post-Op</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Clinical Vitals & Observations Entry */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Bedside Vitals & Telemetry Logger</h3>
                <p className="text-xs text-slate-500">Record hourly or round measurements directly to the patient's recovery chart</p>
              </div>
              <Activity className="w-5 h-5 text-teal-700" />
            </div>

            <form onSubmit={handleVitalsSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Heart Rate (BPM)
                  </label>
                  <input
                    type="number"
                    value={heartRate}
                    onChange={(e) => setHeartRate(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Systolic BP (mmHg)
                  </label>
                  <input
                    type="number"
                    value={systolic}
                    onChange={(e) => setSystolic(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Diastolic BP (mmHg)
                  </label>
                  <input
                    type="number"
                    value={diastolic}
                    onChange={(e) => setDiastolic(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    SpO2 Level (%)
                  </label>
                  <input
                    type="number"
                    value={spO2}
                    onChange={(e) => setSpO2(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Pain Score (Visual Analog Scale 1-10): <span className="font-bold text-teal-900">{painLevel} / 10</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={painLevel}
                    onChange={(e) => setPainLevel(Number(e.target.value))}
                    className="w-full accent-teal-700 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Corridor Ambulation Distance (Meters)
                  </label>
                  <input
                    type="number"
                    value={ambulationMeters}
                    onChange={(e) => setAmbulationMeters(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Advocate Bedside Clinical Observations
                </label>
                <textarea
                  rows={3}
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0f535d] hover:bg-[#0b434b] text-white rounded-xl font-semibold text-xs transition-colors cursor-pointer shadow-xs"
              >
                Save to Clinical Telemetry & Patient Chart
              </button>
            </form>
          </div>

          {/* Quick Broadcast to Family */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Broadcast Instant Update to Family Relatives</h3>
              <p className="text-xs text-slate-500">
                Pushes an immediate WhatsApp / SMS & in-app update to Marcus Vance and relatives
              </p>
            </div>

            <form onSubmit={handleSendBroadcast} className="space-y-3 text-xs">
              <input
                type="text"
                value={quickUpdateText}
                onChange={(e) => setQuickUpdateText(e.target.value)}
                placeholder="e.g. Dr. Wright just finished evaluation: Elena walked 130m with zero discomfort!"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
              />

              {broadcastSuccess && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Update successfully broadcast to family portal!</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white rounded-xl font-semibold text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Real-Time Family Alert</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Col: Advocate Checklist & TPA Desk Liaison */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4 text-xs">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-teal-700" />
              <span>Advocate Bedside Duty Checklist</span>
            </h3>

            <div className="space-y-2.5">
              <div className="p-2.5 bg-teal-50/50 rounded-xl border border-teal-100 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Morning Bedside Sanitization & Vitals</strong>
                  <span className="text-slate-500">Completed at 07:45 AM</span>
                </div>
              </div>

              <div className="p-2.5 bg-teal-50/50 rounded-xl border border-teal-100 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Dr. Wright Rounds Shadowing</strong>
                  <span className="text-slate-500">Documented at 08:50 AM</span>
                </div>
              </div>

              <div className="p-2.5 bg-amber-50/50 rounded-xl border border-amber-200 flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">TPA Claims Desk Walkthrough</strong>
                  <span className="text-amber-800">Defending physical therapy add-on slip</span>
                </div>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Final Discharge Summary & Gate Pass</strong>
                  <span className="text-slate-500">Scheduled for tomorrow afternoon</span>
                </div>
              </div>
            </div>
          </div>

          {/* Clinician Data Summary */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 text-xs space-y-2 text-slate-600">
            <span className="font-bold text-slate-800 block">Treating Surgeon Signoff</span>
            <p>
              Dr. Alistair Wright, MD (Orthopedic Surgery) has flagged Elena Vance for accelerated discharge upon clearance of final TPA bill.
            </p>
            <div className="pt-2 border-t border-slate-200 text-[11px] text-teal-900 font-semibold">
              Emergency Bedside Nurse Extension: ext 412
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
