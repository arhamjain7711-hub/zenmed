import React, { useState } from 'react';
import { PatientStay, InsuranceClaim, RecoveryMetric, MessageUpdate, calculateZenMedFee } from '../../types';
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  MessageSquare,
  ChevronRight,
  PhoneCall,
  Calendar,
  Lock,
  Tag,
  Zap,
  X,
  Send,
  HelpCircle,
  Clock
} from 'lucide-react';

interface PatientDashboardProps {
  stay: PatientStay;
  claim: InsuranceClaim;
  recovery: RecoveryMetric[];
  recentMessages: MessageUpdate[];
  onNavigateTab: (tab: string) => void;
  onOpenMfaModal: () => void;
  isMfaUnlocked: boolean;
  onSendMessage?: (text: string, type?: MessageUpdate['type']) => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  stay,
  claim,
  recovery,
  recentMessages,
  onNavigateTab,
  onOpenMfaModal,
  isMfaUnlocked,
  onSendMessage,
}) => {
  const advocate = stay.assignedAdvocate;
  const pricing = calculateZenMedFee(stay.estimatedHospitalBill, stay.stayDays);

  // Minimal floating action state
  const [isQuickOpen, setIsQuickOpen] = useState(false);
  const [quickMessageText, setQuickMessageText] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleQuickSend = (text: string) => {
    if (!text.trim()) return;
    if (onSendMessage) {
      onSendMessage(text, 'message');
    }
    setQuickMessageText('');
    setIsQuickOpen(false);
    showToast(`Message sent to Advocate ${advocate.name}`);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-18 right-6 z-50 bg-[#073940] text-white px-4 py-2.5 rounded-xl shadow-lg border border-teal-400/30 flex items-center gap-2 text-xs font-semibold animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero: Active Stay & Dedicated Companion Banner */}
      <div className="bg-[#0a454d] text-white rounded-2xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-semibold text-teal-100">{stay.hospitalName}</span>
              <span className="text-teal-300/40">·</span>
              <span className="text-white">{stay.roomNumber}</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {stay.patientName} — Inpatient Care & Paperwork
            </h1>

            <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed">
              Procedure: <strong className="text-white">{stay.procedureName}</strong>. Advocate <strong className="text-white">{advocate.name}</strong> is managing all hospital admission records, cashless TPA queries, and bill scrutiny so your family never waits in lines.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-teal-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" /> Zero hours at billing desk
              </span>
              <span className="text-teal-400/40">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" /> 100% Cashless TPA cleared
              </span>
            </div>
          </div>

          {/* Bedside Advocate Card */}
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 shrink-0 w-full lg:w-72 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-teal-200 flex items-center justify-between">
              <span>Dedicated Bedside Advocate</span>
              <span className="text-emerald-300 text-[10px] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> At Bedside
              </span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={advocate.avatar}
                alt={advocate.name}
                className="w-11 h-11 rounded-full object-cover border border-white/60 shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-white truncate">{advocate.name}</h3>
                <p className="text-[11px] text-teal-100 truncate">{advocate.title}</p>
                <div className="text-[10px] text-teal-200 mt-0.5">
                  ★ {advocate.rating} · {advocate.experienceYears} yrs experience
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15 flex items-center gap-2">
              <button
                onClick={() => onNavigateTab('messaging')}
                className="flex-1 py-1.5 px-3 bg-white text-teal-950 hover:bg-teal-50 rounded-lg text-xs font-bold transition-all text-center cursor-pointer"
              >
                Chat with Advocate
              </button>
              <a
                href={`tel:${advocate.phone}`}
                className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors cursor-pointer"
                title="Call Advocate"
              >
                <PhoneCall className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Sorted High-Priority Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Insurance & TPA Status */}
        <div
          onClick={() => onNavigateTab('insurance')}
          className="p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-600/40 hover:shadow-xs transition-all cursor-pointer group space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Cashless Insurance (TPA)
            </span>
            <FileText className="w-4 h-4 text-teal-700" />
          </div>

          <div className="pt-1">
            <div className="text-xl font-bold text-slate-900 font-mono">
              ₹{claim.preAuthApprovedAmount.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-emerald-700 font-semibold mt-0.5">
              Pre-Auth Approved ({claim.policyProvider})
            </p>
          </div>

          <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 flex items-center justify-between">
            <span>2 queries resolved by advocate</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>

        {/* Card 2: Encrypted Records Vault */}
        <div
          onClick={() => {
            if (!isMfaUnlocked) {
              onOpenMfaModal();
            } else {
              onNavigateTab('vault');
            }
          }}
          className="p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-600/40 hover:shadow-xs transition-all cursor-pointer group space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Medical Documents Vault
            </span>
            <Lock className="w-4 h-4 text-teal-700" />
          </div>

          <div className="pt-1">
            <div className="text-xl font-bold text-slate-900">
              5 Encrypted Records
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              {isMfaUnlocked ? (
                <span className="text-emerald-700 font-semibold">2FA Decrypted for this session</span>
              ) : (
                <span className="text-amber-700 font-semibold">Locked (Protected by 2FA)</span>
              )}
            </p>
          </div>

          <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 flex items-center justify-between">
            <span>Discharge notes, blood tests, MRI</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>

        {/* Card 3: ZenMed Transparent Fee */}
        <div
          onClick={() => onNavigateTab('pricing')}
          className="p-5 bg-white rounded-2xl border border-slate-200 hover:border-teal-600/40 hover:shadow-xs transition-all cursor-pointer group space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Transparent Pricing Plan
            </span>
            <Tag className="w-4 h-4 text-teal-700" />
          </div>

          <div className="pt-1">
            <div className="text-xl font-bold text-slate-900 font-mono">
              ₹{pricing.totalServiceFee.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-teal-800 font-semibold mt-0.5">
              ₹5,000 / 5% rule + ₹300/day
            </p>
          </div>

          <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 flex items-center justify-between">
            <span>Hospital Bill: ₹{stay.estimatedHospitalBill.toLocaleString('en-IN')} · 4 Days</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>
      </div>

      {/* Sorted 2-Column: Live Paperwork Updates Feed & Step-by-Step Trajectory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live Paperwork & Advocate Timeline */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Bedside & Paperwork Updates</h2>
              <p className="text-xs text-slate-500">Real-time actions taken by Advocate Priya Sharma</p>
            </div>
            <button
              onClick={() => onNavigateTab('messaging')}
              className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
            >
              Open Live Chat
            </button>
          </div>

          <div className="space-y-3">
            {recentMessages.slice(-4).map((msg) => (
              <div
                key={msg.id}
                className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">{msg.senderName}</span>
                  <span className="text-[11px] text-slate-400">{msg.timestamp}</span>
                </div>
                <p className="text-slate-700 leading-relaxed">{msg.text}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Need an update or have a question for Priya?
            </span>
            <button
              onClick={() => onNavigateTab('messaging')}
              className="px-3.5 py-1.5 bg-[#0f535d] hover:bg-[#0b434b] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </div>
        </div>

        {/* Right Col: Admission-to-Discharge Step Checklist */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Admission to Discharge Trajectory</h3>
            <p className="text-xs text-slate-500">Handled completely by your advocate</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <strong className="block text-slate-900">Admission Registration & Room Allotment</strong>
                <span className="text-slate-500">Fast-tracked room key in 15 mins</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <strong className="block text-slate-900">Initial Cashless TPA Approval</strong>
                <span className="text-slate-500">₹1,65,000 pre-approved by Star Health</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <strong className="block text-slate-900">OT Operative Notes & Implant Barcode</strong>
                <span className="text-slate-500">Verified and submitted to insurer</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <strong className="block text-slate-900">Interim Hospital Bill Scrutiny</strong>
                <span className="text-amber-700 font-medium">In progress at TPA counter #3</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 opacity-60">
              <div className="w-4 h-4 rounded-full border border-slate-300 mt-0.5 shrink-0" />
              <div>
                <strong className="block text-slate-700">Final Cashless Discharge Gate Pass</strong>
                <span className="text-slate-400">Scheduled for tomorrow 02:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button (Clean & Minimalist) */}
      <div className="fixed bottom-6 right-6 z-40">
        {isQuickOpen && (
          <div className="mb-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 space-y-3 text-xs animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <strong className="text-slate-900">Quick Message to Advocate Priya</strong>
              <button onClick={() => setIsQuickOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <button
                onClick={() => handleQuickSend('Could you please check when Dr. Wright is visiting for rounds?')}
                className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-900 transition-colors"
              >
                ⏰ When is doctor visiting for rounds?
              </button>
              <button
                onClick={() => handleQuickSend('Has the TPA insurance desk cleared our interim bill?')}
                className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-900 transition-colors"
              >
                📄 Has TPA cleared the interim bill?
              </button>
              <button
                onClick={() => handleQuickSend('Could you please request the nurse for an extra blanket / water?')}
                className="w-full text-left p-2 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-900 transition-colors"
              >
                🛏️ Request nurse assistance / blanket
              </button>
            </div>

            <div className="pt-1 flex gap-2">
              <input
                type="text"
                placeholder="Or type a custom message..."
                value={quickMessageText}
                onChange={(e) => setQuickMessageText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleQuickSend(quickMessageText);
                }}
                className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs outline-none focus:border-teal-600"
              />
              <button
                onClick={() => handleQuickSend(quickMessageText)}
                className="p-1.5 bg-[#0f535d] text-white rounded-lg hover:bg-[#0b434b]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsQuickOpen(!isQuickOpen)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0f535d] text-white font-semibold text-xs shadow-lg hover:bg-[#0b434b] transition-all cursor-pointer"
        >
          {isQuickOpen ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
          <span>{isQuickOpen ? 'Close' : 'Quick Message Advocate'}</span>
        </button>
      </div>
    </div>
  );
};
