import React, { useState } from 'react';
import { InsuranceClaim, PatientStay } from '../../types';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  DollarSign,
  Download,
  UploadCloud,
  HelpCircle,
  Sparkles,
  UserCheck
} from 'lucide-react';

interface InsurancePaperworkDeskProps {
  claim: InsuranceClaim;
  stay: PatientStay;
  onResolveQuery: (queryId: string) => void;
  onVerifyDocument: (docId: string) => void;
}

export const InsurancePaperworkDesk: React.FC<InsurancePaperworkDeskProps> = ({
  claim,
  stay,
  onResolveQuery,
  onVerifyDocument,
}) => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'queries' | 'documents' | 'settlement'>('pipeline');
  const advocate = stay.assignedAdvocate;

  const totalDocs = claim.documentsRequired.length;
  const verifiedDocs = claim.documentsRequired.filter((d) => d.verifiedByAdvocate).length;

  return (
    <div className="space-y-6">
      {/* Hero: Zero Family Stress Insurance Promise */}
      <div className="bg-gradient-to-br from-[#07363c] via-[#0d4f57] to-[#14646e] text-white rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-3 py-1 rounded-md font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                ZenMed Cashless Insurance Shield
              </span>
              <span className="text-teal-200/80">Claim ID: {claim.id}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Hospital TPA & Paperwork Desk
            </h1>

            <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed">
              Hospital billing and insurance claim desks are notoriously stressful for family members. With ZenMed, your dedicated advocate <strong className="text-white">{advocate.name}</strong> stands in the lines, submits pre-authorizations, and clarifies medical queries directly with the TPA.
            </p>

            {/* Metrics highlight */}
            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs">
              <div>
                <span className="text-teal-200/70 block">Time Saved by Family</span>
                <span className="text-xl font-bold text-white flex items-center gap-1">
                  ~{claim.estimatedFamilySavingsHours} Hours
                </span>
              </div>
              <div className="w-px h-8 bg-white/20 hidden sm:block" />
              <div>
                <span className="text-teal-200/70 block">Cashless Pre-Approval</span>
                <span className="text-xl font-bold text-emerald-300 font-mono">
                  ₹{claim.preAuthApprovedAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="w-px h-8 bg-white/20 hidden sm:block" />
              <div>
                <span className="text-teal-200/70 block">TPA Desk Handler</span>
                <span className="text-sm font-semibold text-white">
                  {claim.tpaDeskName}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Advocate Guarantee Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shrink-0 w-full lg:w-80 text-xs space-y-3">
            <div className="font-bold text-teal-100 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-emerald-300" />
              <span>Advocate Action Ledger</span>
            </div>
            <p className="text-teal-100/90 text-xs">
              Advocate Priya Sharma has made <strong>4 in-person visits</strong> to the hospital billing desk and submitted all implant barcodes on your behalf.
            </p>
            <div className="p-2.5 bg-emerald-500/15 border border-emerald-400/30 rounded-xl text-emerald-200">
              ✓ Relatives never called to billing counter
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'pipeline'
              ? 'bg-[#0f535d] text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
          }`}
        >
          Claim Workflow Pipeline
        </button>

        <button
          onClick={() => setActiveTab('queries')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'queries'
              ? 'bg-[#0f535d] text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
          }`}
        >
          <span>TPA Queries & Resolutions</span>
          <span className="w-2 h-2 rounded-full bg-amber-400" />
        </button>

        <button
          onClick={() => setActiveTab('documents')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'documents'
              ? 'bg-[#0f535d] text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
          }`}
        >
          Document Checklist ({verifiedDocs}/{totalDocs})
        </button>

        <button
          onClick={() => setActiveTab('settlement')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
            activeTab === 'settlement'
              ? 'bg-[#0f535d] text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
          }`}
        >
          Final Cashless Breakdown
        </button>
      </div>

      {/* Tab 1: Workflow Pipeline */}
      {activeTab === 'pipeline' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Hospital Cashless Claim Trajectory</h3>
            <p className="text-xs text-slate-500">
              Track the exact status of your insurance pre-authorization and final settlement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
            {/* Step 1 */}
            <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-teal-900">Step 1</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Admission Pre-Auth</h4>
              <p className="text-slate-600">Initial claim file submitted within 30 mins of arrival.</p>
              <span className="text-[11px] text-emerald-700 font-semibold block">Completed</span>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-teal-900">Step 2</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Initial Approval</h4>
              <p className="text-slate-600">₹1,65,000 cashless approval issued by Star Health.</p>
              <span className="text-[11px] text-emerald-700 font-semibold block">Completed</span>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-300 text-xs space-y-2 ring-2 ring-amber-400/20">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-900">Step 3</span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">TPA Query Defense</h4>
              <p className="text-slate-600">Advocate defending implant & room eligibility.</p>
              <span className="text-[11px] text-amber-800 font-bold block">In Progress (Advocate on it)</span>
            </div>

            {/* Step 4 */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 opacity-80">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-500">Step 4</span>
                <Clock className="w-4 h-4 text-slate-400" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Interim Bill Audit</h4>
              <p className="text-slate-600">Advocate scrutinizes itemized hospital consumables.</p>
              <span className="text-[11px] text-slate-500 block">Scheduled Tomorrow 10 AM</span>
            </div>

            {/* Step 5 */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 opacity-80">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-500">Step 5</span>
                <Clock className="w-4 h-4 text-slate-400" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Final Zero Settlement</h4>
              <p className="text-slate-600">Discharge gate pass issued; family walks out stress-free.</p>
              <span className="text-[11px] text-slate-500 block">Pending Discharge</span>
            </div>
          </div>

          {/* Policy Information Box */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Policy Holder</span>
              <span className="font-bold text-slate-900">{stay.patientName}</span>
              <span className="text-slate-500 block mt-0.5">{claim.policyNumber}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Insurance Underwriter</span>
              <span className="font-bold text-slate-900">{claim.policyProvider}</span>
              <span className="text-slate-500 block mt-0.5">Corporate Group Care Rider</span>
            </div>
            <div>
              <span className="text-slate-500 block">Coverage Ratio</span>
              <span className="font-bold text-emerald-700">{claim.coveragePercentage}% Inpatient Expenses</span>
              <span className="text-slate-500 block mt-0.5">Deductibles: $0 (Advocate Verified)</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Queries & Resolutions */}
      {activeTab === 'queries' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">TPA Claims Query Resolution Desk</h3>
              <p className="text-xs text-slate-500">
                Queries raised by the insurer are audited and resolved in-person by your advocate
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-600">
              3 Total Queries Handled
            </span>
          </div>

          <div className="space-y-4">
            {claim.queries.map((q) => {
              const isResolved = q.status === 'resolved';
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border text-xs space-y-2 transition-all ${
                    isResolved
                      ? 'bg-slate-50/70 border-slate-200'
                      : 'bg-amber-50/60 border-amber-300 ring-2 ring-amber-400/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-500">[{q.id.toUpperCase()}]</span>
                      <span
                        className={`px-2 py-0.5 rounded font-semibold text-[10px] ${
                          isResolved
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {isResolved ? 'Resolved by Advocate' : 'Advocate Working In-Person'}
                      </span>
                    </div>

                    {!isResolved && (
                      <button
                        onClick={() => onResolveQuery(q.id)}
                        className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer shadow-xs"
                      >
                        Simulate Advocate Clearance
                      </button>
                    )}
                  </div>

                  <p className="font-semibold text-slate-900 text-sm">
                    {q.question}
                  </p>

                  <div className="pt-1 text-slate-600 flex items-start gap-1.5">
                    <span className="font-medium text-slate-800 shrink-0">ZenMed Action:</span>
                    <span>{q.resolvedAt}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-950 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Why this matters to you:</span>
              <span>
                Standard patients spend an average of 4.5 hours waiting in hospital corridors to answer these queries. With ZenMed, your family never leaves the comfort of the patient’s room.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Documents Checklist */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Mandatory Hospital Claim Documents</h3>
              <p className="text-xs text-slate-500">
                ZenMed collects, audits, and uploads certified copies to the TPA portal
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
              {verifiedDocs} of {totalDocs} Verified
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {claim.documentsRequired.map((doc) => (
              <div
                key={doc.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    doc.verifiedByAdvocate ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">{doc.name}</span>
                    <span className="text-slate-500">{doc.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  {doc.verifiedByAdvocate ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Advocate Certified
                    </span>
                  ) : (
                    <button
                      onClick={() => onVerifyDocument(doc.id)}
                      className="px-3 py-1 bg-teal-800 text-white rounded-lg hover:bg-teal-900 transition-colors cursor-pointer font-medium"
                    >
                      Attach & Verify
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Final Settlement Breakdown */}
      {activeTab === 'settlement' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Estimated Cashless Reconciliation</h3>
            <p className="text-xs text-slate-500">
              Live audit of hospital charges vs insurance approved payout
            </p>
          </div>

          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-sm">
            <div className="flex justify-between text-slate-700">
              <span>Total Estimated Hospital Inpatient Bill:</span>
              <span className="font-semibold text-slate-900 font-mono">₹{claim.claimAmountRequested.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-slate-700">
              <span>Robotic Surgical Suite & OT Charges:</span>
              <span className="text-slate-800 font-mono">₹65,000</span>
            </div>

            <div className="flex justify-between text-slate-700">
              <span>Titanium Ceramic Implant & Barcode:</span>
              <span className="text-slate-800 font-mono">₹68,000</span>
            </div>

            <div className="flex justify-between text-slate-700">
              <span>Executive Private Room & Nursing (4 Days):</span>
              <span className="text-slate-800 font-mono">₹32,000</span>
            </div>

            <div className="flex justify-between text-slate-700">
              <span>Pharmacy & Consumables (Audit Handled by ZenMed):</span>
              <span className="text-slate-800 font-mono">₹20,000</span>
            </div>

            <div className="border-t border-slate-200 pt-3 flex justify-between font-bold text-base text-emerald-800">
              <span>Cashless Pre-Auth Approved by Insurer:</span>
              <span className="font-mono">- ₹{claim.preAuthApprovedAmount.toLocaleString('en-IN')}</span>
            </div>

            <div className="border-t border-slate-200 pt-3 flex justify-between text-xs text-slate-500">
              <span>Estimated Out-of-Pocket for Family:</span>
              <span className="font-bold text-slate-800">₹0 (Non-medical consumables absorbed / waived)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
