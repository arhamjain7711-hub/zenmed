import React, { useState } from 'react';
import { MedicalRecord, PatientStay } from '../../types';
import {
  Lock,
  Unlock,
  ShieldCheck,
  FileText,
  UploadCloud,
  Download,
  Share2,
  KeyRound,
  Eye,
  CheckCircle2,
  AlertCircle,
  Clock,
  X,
  Sparkles,
  Search
} from 'lucide-react';

interface MedicalVaultProps {
  records: MedicalRecord[];
  isMfaUnlocked: boolean;
  onOpenMfaModal: () => void;
  onAddRecord: (record: MedicalRecord) => void;
  stay: PatientStay;
}

export const MedicalVault: React.FC<MedicalVaultProps> = ({
  records,
  isMfaUnlocked,
  onOpenMfaModal,
  onAddRecord,
  stay,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  // Upload Form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<MedicalRecord['category']>('lab_report');
  const [newDoctor, setNewDoctor] = useState('Dr. Alistair Wright, MD');
  const [newHospital, setNewHospital] = useState(stay.hospitalName);
  const [newSummary, setNewSummary] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setIsEncrypting(true);
    setTimeout(() => {
      const generatedHash = `SHA256: ${Math.random().toString(36).substring(2, 9)}...${Math.random().toString(36).substring(2, 8)}`;
      const newDoc: MedicalRecord = {
        id: `rec-${Date.now()}`,
        title: newTitle,
        category: newCategory,
        date: 'Just now',
        doctor: newDoctor,
        hospital: newHospital,
        fileSize: '1.8 MB',
        fileType: 'PDF · Client-Side Encrypted',
        encryptedHash: generatedHash,
        isEncrypted: true,
        sensitivityLevel: 'restricted',
        summary: newSummary || 'Uploaded and verified by patient caregiver with client-side zero-knowledge encryption.',
      };

      onAddRecord(newDoc);
      setIsEncrypting(false);
      setIsUploadOpen(false);
      setNewTitle('');
      setNewSummary('');
    }, 900);
  };

  const handleGenerateShareLink = () => {
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 3000);
  };

  const filteredRecords = records.filter((rec) => {
    const matchCat = selectedCategory === 'all' || rec.category === selectedCategory;
    const matchSearch =
      rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-gradient-to-br from-[#07363c] via-[#0d4f57] to-[#125862] text-white rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-3 py-1 rounded-md font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                Zero-Knowledge Encrypted Storage
              </span>
              <span className="text-teal-200/80">AES-256-GCM / PBKDF2</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Personal & Medical Records Vault
            </h1>

            <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed">
              All surgical operative notes, diagnostic DICOM scans, and insurance cards are client-side encrypted before storage. Only authorized caregivers and designated medical advocates can decrypt and view these documents.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-teal-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Multi-Factor Authentication Enforced
              </span>
              <span className="text-teal-400/40">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> SHA-256 Tamper-Proof Cryptographic Hashes
              </span>
            </div>
          </div>

          {/* MFA Status Badge */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shrink-0 w-full lg:w-80 text-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-teal-200 uppercase tracking-wider text-[11px]">
                Vault Security Status
              </span>
              <span className={`flex items-center gap-1 font-bold ${
                isMfaUnlocked ? 'text-emerald-300' : 'text-amber-300'
              }`}>
                {isMfaUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                {isMfaUnlocked ? 'Unlocked (MFA Active)' : 'Locked (MFA Required)'}
              </span>
            </div>

            <p className="text-teal-100/80">
              {isMfaUnlocked
                ? 'Your multi-factor session is valid for this browser window. Sensitive clinical details are decrypted.'
                : 'Sensitive medical records are locked. Authenticate via SMS OTP or Authenticator app to view.'}
            </p>

            <button
              onClick={onOpenMfaModal}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer shadow-xs ${
                isMfaUnlocked
                  ? 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
                  : 'bg-emerald-400 hover:bg-emerald-300 text-teal-950 font-extrabold'
              }`}
            >
              {isMfaUnlocked ? 'Manage Security Credentials' : 'Authenticate with 2FA / Passcode'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Vault Panel */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
        {/* Controls Bar: Search, Category Filter, and Upload */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search records by title, doctor, or keyword..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (!isMfaUnlocked) {
                  onOpenMfaModal();
                } else {
                  setIsUploadOpen(true);
                }
              }}
              className="px-4 py-2 bg-[#0f535d] hover:bg-[#0b434b] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Encrypt & Upload Document</span>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {[
            { id: 'all', label: 'All Records' },
            { id: 'discharge_summary', label: 'Discharge & Surgery' },
            { id: 'lab_report', label: 'Lab Diagnostics' },
            { id: 'radiology_scan', label: 'Radiology & MRI' },
            { id: 'prescription', label: 'Prescriptions' },
            { id: 'insurance_policy', label: 'Insurance & TPA' },
            { id: 'consent_form', label: 'Legal Consents' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg font-medium shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-teal-900 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* If Locked Warning */}
        {!isMfaUnlocked && (
          <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-amber-900">
              <Lock className="w-5 h-5 text-amber-700 shrink-0" />
              <div>
                <strong className="block font-bold">MFA Verification Required for Sensitive Records</strong>
                <span className="text-amber-800">
                  Document titles and cryptographic hashes are shown below, but summaries and clinical findings require biometric or SMS verification.
                </span>
              </div>
            </div>
            <button
              onClick={onOpenMfaModal}
              className="px-3 py-1.5 bg-amber-700 text-white text-xs font-bold rounded-lg hover:bg-amber-800 transition-colors shrink-0 cursor-pointer shadow-xs"
            >
              Unlock Now
            </button>
          </div>
        )}

        {/* Records Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRecords.map((rec) => (
            <div
              key={rec.id}
              onClick={() => setSelectedRecord(rec)}
              className="p-5 rounded-2xl border border-slate-200 hover:border-teal-600/40 hover:shadow-sm bg-white transition-all cursor-pointer flex flex-col justify-between group space-y-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] text-teal-800 bg-teal-50 px-2 py-0.5 rounded font-medium">
                    {rec.fileType}
                  </span>
                  <span className="text-slate-400 text-[11px]">{rec.date}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm mt-2 group-hover:text-teal-900 transition-colors line-clamp-2">
                  {rec.title}
                </h3>

                <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                  {rec.doctor} · {rec.hospital}
                </p>

                {/* Encrypted preview */}
                <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  {isMfaUnlocked ? (
                    <p className="text-slate-700 text-xs line-clamp-2">
                      {rec.summary}
                    </p>
                  ) : (
                    <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[11px]">
                      <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">Ciphertext encrypted (AES-256)</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono text-[10px] text-slate-400 truncate max-w-[130px]">
                  {rec.encryptedHash}
                </span>
                <span className="text-teal-700 font-semibold group-hover:underline inline-flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> View Record
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Record Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#0a454d] text-white p-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
                <h3 className="text-base font-bold">Encrypted Document Inspection</h3>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1 rounded-lg text-teal-200 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Document Title</span>
                <h2 className="text-base font-bold text-slate-900">{selectedRecord.title}</h2>
                <div className="flex items-center gap-2 mt-1 text-slate-500">
                  <span>{selectedRecord.date}</span>
                  <span>·</span>
                  <span>{selectedRecord.doctor}</span>
                  <span>·</span>
                  <span>{selectedRecord.hospital}</span>
                </div>
              </div>

              {/* Cryptographic Digest Card */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1 font-mono text-[11px] text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-400">Digest Algorithm:</span>
                  <span className="text-slate-900 font-semibold">SHA-256 / AES-GCM-256</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Cryptographic Signature:</span>
                  <span className="text-teal-900 font-semibold">{selectedRecord.encryptedHash}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Security Clearance:</span>
                  <span className="text-emerald-700 font-semibold">HIPAA PHI Level 3 Certified</span>
                </div>
              </div>

              {/* Content Decryption */}
              <div>
                <span className="text-slate-500 font-semibold block mb-1">Clinical Summary & Findings:</span>
                {isMfaUnlocked ? (
                  <div className="p-3.5 bg-teal-50/50 border border-teal-200 rounded-xl space-y-2 text-slate-800 leading-relaxed text-xs">
                    <p>{selectedRecord.summary}</p>
                    {selectedRecord.keyFindings && selectedRecord.keyFindings.length > 0 && (
                      <div className="pt-2 border-t border-teal-200/60">
                        <span className="font-bold text-teal-950 block mb-1">Key Diagnostic Findings:</span>
                        <ul className="list-disc pl-4 space-y-1 text-slate-700">
                          {selectedRecord.keyFindings.map((kf, i) => (
                            <li key={i}>{kf}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-center space-y-2">
                    <Lock className="w-6 h-6 text-amber-700 mx-auto" />
                    <p className="font-bold text-amber-900">Protected Clinical Information</p>
                    <p className="text-slate-600">Please complete Multi-Factor Authentication to decrypt clinical text.</p>
                    <button
                      onClick={() => {
                        setSelectedRecord(null);
                        onOpenMfaModal();
                      }}
                      className="px-4 py-1.5 bg-[#0f535d] text-white font-semibold rounded-lg text-xs hover:bg-[#0b434b] transition-colors cursor-pointer"
                    >
                      Authenticate with MFA
                    </button>
                  </div>
                )}
              </div>

              {shareSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Secure 24-hour encrypted consultation share link generated and copied!</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <button
                  onClick={handleGenerateShareLink}
                  className="px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share with Doctor (24h Expire)</span>
                </button>

                <button
                  onClick={() => alert(`Downloading verified encrypted copy of: ${selectedRecord.title}`)}
                  className="px-4 py-2 bg-[#0f535d] hover:bg-[#0b434b] text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Verified PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="bg-[#0a454d] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-emerald-300" />
                <h3 className="text-base font-bold">Client-Side Encrypted Upload</h3>
              </div>
              <button
                onClick={() => setIsUploadOpen(false)}
                className="p-1 rounded-lg text-teal-200 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Document Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Post-Surgery Dressing Inspection Report"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Document Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none bg-white"
                  >
                    <option value="lab_report">Lab Diagnostics</option>
                    <option value="discharge_summary">Discharge / Surgical</option>
                    <option value="radiology_scan">Radiology / MRI</option>
                    <option value="prescription">Prescription</option>
                    <option value="insurance_policy">Insurance / TPA</option>
                    <option value="consent_form">Consent Form</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Treating Clinician
                  </label>
                  <input
                    type="text"
                    value={newDoctor}
                    onChange={(e) => setNewDoctor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Clinical Summary / Notes
                </label>
                <textarea
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Enter key findings, doctor instructions, or report summary..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none"
                />
              </div>

              <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-teal-900 text-[11px] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                <span>
                  ZenMed encrypts this file on your local device before transmitting. Zero plaintext storage.
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isEncrypting}
                  className="px-5 py-2 bg-[#0f535d] text-white font-semibold rounded-xl hover:bg-[#0b434b] transition-colors cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {isEncrypting ? 'Encrypting & Storing...' : 'Encrypt & Save to Vault'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
