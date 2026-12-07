import React, { useState } from 'react';
import { calculateZenMedFee } from '../../types';
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Calculator,
  Calendar,
  IndianRupee,
  Clock,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Building2,
  Lock
} from 'lucide-react';

interface PricingPlanViewProps {
  currentHospitalBill?: number;
  currentStayDays?: number;
  onOpenBookingModal?: () => void;
}

export const PricingPlanView: React.FC<PricingPlanViewProps> = ({
  currentHospitalBill = 185000,
  currentStayDays = 4,
  onOpenBookingModal,
}) => {
  const [billAmount, setBillAmount] = useState<number>(currentHospitalBill);
  const [stayDays, setStayDays] = useState<number>(currentStayDays);

  const calc = calculateZenMedFee(billAmount, stayDays);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      {/* Minimalist Clean Header */}
      <div className="text-center space-y-3 pt-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
          <span>Transparent Healthcare Paperwork & Insurance Plan</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Simple, Transparent Pricing in Indian Rupees
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
          Zero hidden surcharges. One dedicated advocate by your side to handle every admission formality, cashless TPA insurance query, and discharge clearance.
        </p>
      </div>

      {/* Primary 3-Rule Fee Structure Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Rule 1: Fixed Base Price */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center font-bold text-lg">
            ₹
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Billing Up to ₹70,000
            </span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              ₹5,000 <span className="text-xs font-normal text-slate-500">flat fixed</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Covers the complete admission paperwork, cashless TPA filing, and bedside advocate support for hospital bills under ₹70,000.
          </p>
        </div>

        {/* Rule 2: Above ₹70,000 Tier */}
        <div className="p-6 bg-white rounded-2xl border border-teal-600/40 ring-2 ring-teal-600/10 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold text-sm">
            5%
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Billing Above ₹70,000
            </span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              5% <span className="text-xs font-normal text-slate-500">of total hospital bill</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            For hospital bills exceeding ₹70,000, charged at 5% of the total billing amount (which includes the ₹5,000 base fee).
          </p>
        </div>

        {/* Rule 3: Daily Inpatient Rate */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center font-bold text-sm">
            <Calendar className="w-5 h-5 text-slate-700" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              From Day 3 Onwards
            </span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              ₹300 <span className="text-xs font-normal text-slate-500">/ day</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Days 1 and 2 are fully included in the base fee. For extended inpatient admissions, ₹300/day is added starting from Day 3.
          </p>
        </div>
      </div>

      {/* Interactive Fee Calculator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Interactive ZenMed Fee Calculator</h2>
              <p className="text-xs text-slate-500">
                Estimate your exact service fee based on expected hospital bill and length of stay
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-md self-start sm:self-auto">
            100% Cashless TPA Support
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Controls */}
          <div className="space-y-6 text-xs">
            {/* Input 1: Hospital Bill */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="font-bold text-slate-800 text-xs">
                  Estimated Hospital Billing Amount (₹):
                </label>
                <span className="font-extrabold text-base text-slate-900 font-mono">
                  ₹{billAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <input
                type="range"
                min={20000}
                max={500000}
                step={5000}
                value={billAmount}
                onChange={(e) => setBillAmount(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />

              <div className="flex justify-between text-[11px] text-slate-400">
                <span>₹20,000 (Daycare)</span>
                <span>₹70,000 (Base Cutoff)</span>
                <span>₹5,00,000 (Major Surgery)</span>
              </div>

              {/* Quick preset buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[50000, 70000, 120000, 185000, 300000].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setBillAmount(preset)}
                    className={`px-2.5 py-1 rounded-md font-medium text-[11px] transition-colors cursor-pointer ${
                      billAmount === preset
                        ? 'bg-teal-800 text-white font-bold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    ₹{preset >= 100000 ? `${preset / 100000}L` : `${preset / 1000}k`}
                  </button>
                ))}
              </div>
            </div>

            {/* Input 2: Number of Days Admitted */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="font-bold text-slate-800 text-xs">
                  Inpatient Hospital Admission Days:
                </label>
                <span className="font-extrabold text-base text-slate-900 font-mono">
                  {stayDays} {stayDays === 1 ? 'Day' : 'Days'}
                </span>
              </div>

              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={stayDays}
                onChange={(e) => setStayDays(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />

              <div className="flex justify-between text-[11px] text-slate-400">
                <span>1 Day (Minor)</span>
                <span>3 Days (Standard Post-Op)</span>
                <span>7+ Days (Extended Stay)</span>
              </div>
            </div>
          </div>

          {/* Result Breakdown Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider text-[11px]">
              ZenMed Fee Calculation Breakdown
            </h3>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex justify-between">
                <span>Hospital Bill:</span>
                <span className="font-mono font-semibold text-slate-900">
                  ₹{calc.hospitalBilling.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between">
                <span>
                  Base Paperwork & TPA Clearance:
                  {calc.isPercentageApplicable ? (
                    <span className="text-[11px] text-teal-800 ml-1">(5% of bill)</span>
                  ) : (
                    <span className="text-[11px] text-slate-500 ml-1">(Fixed price)</span>
                  )}
                </span>
                <span className="font-mono font-semibold text-slate-900">
                  ₹{calc.effectiveBaseFee.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between">
                <span>
                  Inpatient Daily Rate:
                  <span className="text-[11px] text-slate-500 ml-1">
                    {calc.daysEligibleForDailyRate > 0
                      ? `(${calc.daysEligibleForDailyRate} days × ₹300 from Day 3)`
                      : '(Days 1 & 2 included in base)'}
                  </span>
                </span>
                <span className="font-mono font-semibold text-slate-900">
                  ₹{calc.dailyRateTotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                <div>
                  <span className="font-extrabold text-sm text-slate-900 block">Total ZenMed Service Fee:</span>
                  <span className="text-[11px] text-emerald-700">All paperwork & insurance queries covered</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-teal-900 font-mono">
                    ₹{calc.totalServiceFee.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Value comparison */}
            <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1 text-slate-600">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Billing Queues for Family</span>
              </div>
              <p className="text-[11px]">
                Your dedicated advocate stands at the counter, handles admission files, queries, and secures cashless discharge gate pass.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scope of Included Work */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">What is Covered Under This Plan</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Every step of hospital admission, cashless insurance documentation, and final discharge
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Admission Formalities</span>
            </div>
            <p className="text-slate-600">
              Fast-track bed allotment, emergency registration files, and photo ID submissions directly at the counter.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Cashless TPA Pre-Auth</span>
            </div>
            <p className="text-slate-600">
              Immediate filing of cashless pre-authorization form Part C with the insurance desk within 30 minutes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>TPA Medical Query Defense</span>
            </div>
            <p className="text-slate-600">
              Advocate hand-delivers surgeon operative notes, diagnostic reports, and implant barcoded stickers.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Hospital Bill Audit</span>
            </div>
            <p className="text-slate-600">
              Scrutiny of pharmacy itemized lines and room tariff deductions to prevent out-of-pocket leakage.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Discharge Gate Pass Clearance</span>
            </div>
            <p className="text-slate-600">
              Collecting doctor discharge summary, clearing pharmacy dues, and getting final zero-settlement slip.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Encrypted Records Vault</span>
            </div>
            <p className="text-slate-600">
              MFA-protected digital repository for all discharge summaries, lab scans, and claims documents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
