import React, { useState } from 'react';
import { Advocate, calculateZenMedFee } from '../types';
import { mockAdvocates } from '../data/mockData';
import {
  X,
  CheckCircle2,
  Star,
  ShieldCheck,
  Calendar,
  Building2,
  ChevronRight,
  HeartHandshake
} from 'lucide-react';

interface AdvocateBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingComplete: (booking: {
    patientName: string;
    hospital: string;
    date: string;
    advocate: Advocate;
    stayDays: number;
    estimatedBill: number;
    notes: string;
  }) => void;
}

export const AdvocateBookingModal: React.FC<AdvocateBookingModalProps> = ({
  isOpen,
  onClose,
  onBookingComplete,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [patientName, setPatientName] = useState('Elena Vance');
  const [hospital, setHospital] = useState('City Care Super Specialty Hospital');
  const [date, setDate] = useState('2026-10-05');
  const [stayDays, setStayDays] = useState(3);
  const [estimatedBill, setEstimatedBill] = useState(120000);
  const [selectedAdvocate, setSelectedAdvocate] = useState<Advocate>(mockAdvocates[0]);
  const [notes, setNotes] = useState('Knee surgery admission. Need help with cashless TPA desk and hospital paperwork.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!isOpen) return null;

  const calc = calculateZenMedFee(estimatedBill, stayDays);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
      setTimeout(() => {
        onBookingComplete({
          patientName,
          hospital,
          date,
          advocate: selectedAdvocate,
          stayDays,
          estimatedBill,
          notes,
        });
        setIsConfirmed(false);
        setStep(1);
        onClose();
      }, 1200);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0a454d] text-white p-5 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-teal-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Book a Dedicated Inpatient Advocate</h2>
              <p className="text-xs text-teal-100/90">
                Hospital admission, cashless TPA insurance & paperwork companion
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs">
          {isConfirmed ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Advocate Reserved</h3>
              <p className="text-slate-600 max-w-sm mx-auto">
                <strong className="text-slate-900">{selectedAdvocate.name}</strong> will meet {patientName} at {hospital} on {date}.
              </p>
            </div>
          ) : (
            <>
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Patient Full Name
                    </label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Hospital / Center
                      </label>
                      <select
                        value={hospital}
                        onChange={(e) => setHospital(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:border-teal-600 outline-none"
                      >
                        <option value="City Care Super Specialty Hospital">City Care Super Specialty Hospital</option>
                        <option value="Apollo Heart & Ortho Institute">Apollo Heart & Ortho Institute</option>
                        <option value="Metropolitan Medical Center">Metropolitan Medical Center</option>
                        <option value="Fortis Healthcare Pavilion">Fortis Healthcare Pavilion</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Admission Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Expected Inpatient Days
                      </label>
                      <select
                        value={stayDays}
                        onChange={(e) => setStayDays(Number(e.target.value))}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:border-teal-600 outline-none"
                      >
                        <option value={1}>1 Day (Daycare)</option>
                        <option value={2}>2 Days (Minor stay)</option>
                        <option value={3}>3 Days (Standard surgery)</option>
                        <option value={4}>4 Days (Surgical post-op)</option>
                        <option value={6}>6 Days (Major inpatient)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Approx. Hospital Billing (₹)
                      </label>
                      <input
                        type="number"
                        step={5000}
                        value={estimatedBill}
                        onChange={(e) => setEstimatedBill(Number(e.target.value))}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Paperwork / Insurance Requirements
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => setStep(2)}
                      className="px-5 py-2 bg-[#0f535d] text-white rounded-xl text-xs font-semibold hover:bg-[#0b434b] transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Select Advocate & Review Fee</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <span className="font-semibold text-slate-700 block mb-2">
                      Choose Your Dedicated Bedside Advocate:
                    </span>

                    <div className="space-y-2">
                      {mockAdvocates.map((adv) => {
                        const isSelected = selectedAdvocate.id === adv.id;
                        return (
                          <div
                            key={adv.id}
                            onClick={() => setSelectedAdvocate(adv)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'border-teal-700 bg-teal-50/50 ring-2 ring-teal-600/20'
                                : 'border-slate-200 hover:border-slate-300 bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={adv.avatar}
                                alt={adv.name}
                                className="w-10 h-10 rounded-full object-cover shrink-0"
                              />
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <strong className="text-slate-900">{adv.name}</strong>
                                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-0.5">
                                    <ShieldCheck className="w-3 h-3" /> Certified
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500">{adv.title}</p>
                              </div>
                            </div>

                            <span className={`text-[11px] px-2 py-1 rounded font-medium ${
                              isSelected ? 'bg-teal-800 text-white' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {isSelected ? 'Selected' : 'Select'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Transparent Fee Summary */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                    <span className="font-bold text-slate-900 block text-[11px] uppercase tracking-wider">
                      Transparent ZenMed Fee Summary:
                    </span>

                    <div className="flex justify-between text-slate-600">
                      <span>Hospital Billing:</span>
                      <span className="font-mono font-semibold">₹{calc.hospitalBilling.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>
                        Base Fee ({calc.isPercentageApplicable ? '5% above ₹70,000' : '₹5,000 fixed price'}):
                      </span>
                      <span className="font-mono font-semibold">₹{calc.effectiveBaseFee.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex justify-between text-slate-600">
                      <span>
                        Inpatient Stay ({calc.stayDays} days — ₹300/day from Day 3):
                      </span>
                      <span className="font-mono font-semibold">₹{calc.dailyRateTotal.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-sm text-teal-950">
                      <span>Total Service Fee:</span>
                      <span className="font-mono text-base text-teal-900">₹{calc.totalServiceFee.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50"
                    >
                      Back
                    </button>

                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="px-5 py-2 bg-[#0f535d] text-white rounded-xl font-semibold hover:bg-[#0b434b] transition-colors cursor-pointer shadow-xs disabled:opacity-50"
                    >
                      {isSubmitting ? 'Confirming...' : 'Confirm Advocate Reservation'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
