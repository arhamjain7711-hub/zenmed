import React, { useState } from 'react';
import {
  UserRole,
  PatientStay,
  InsuranceClaim,
  MedicalRecord,
  RecoveryMetric,
  RecoveryMilestone,
  MessageUpdate,
  Consultation,
  Advocate
} from './types';
import {
  initialPatientStay,
  initialInsuranceClaim,
  initialMedicalRecords,
  mockRecoveryMetrics,
  mockRecoveryMilestones,
  mockMessages,
  mockConsultations,
  mockAdvocates
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { MfaSecurityModal } from './components/MfaSecurityModal';
import { AdvocateBookingModal } from './components/AdvocateBookingModal';
import { PatientDashboard } from './components/views/PatientDashboard';
import { AdvocateMessaging } from './components/views/AdvocateMessaging';
import { InsurancePaperworkDesk } from './components/views/InsurancePaperworkDesk';
import { MedicalVault } from './components/views/MedicalVault';
import { PricingPlanView } from './components/views/PricingPlanView';
import { AdvocateClinicianView } from './components/views/AdvocateClinicianView';
import { ZenMedLogo } from './components/ZenMedLogo';

export default function App() {
  // Navigation & Role states
  const [currentRole, setCurrentRole] = useState<UserRole>('patient_family');
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Core Data states
  const [stay, setStay] = useState<PatientStay>(initialPatientStay);
  const [claim, setClaim] = useState<InsuranceClaim>(initialInsuranceClaim);
  const [records, setRecords] = useState<MedicalRecord[]>(initialMedicalRecords);
  const [recovery, setRecovery] = useState<RecoveryMetric[]>(mockRecoveryMetrics);
  const [messages, setMessages] = useState<MessageUpdate[]>(mockMessages);

  // Security & Modals
  const [isMfaUnlocked, setIsMfaUnlocked] = useState<boolean>(false);
  const [isMfaModalOpen, setIsMfaModalOpen] = useState<boolean>(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);

  // Handlers
  const handleSendMessage = (text: string, type: MessageUpdate['type'] = 'message') => {
    const newMessage: MessageUpdate = {
      id: `msg-${Date.now()}`,
      senderId: currentRole === 'advocate_pro' ? 'adv-1' : 'rel-1',
      senderName: currentRole === 'advocate_pro' ? stay.assignedAdvocate.name : `${stay.emergencyContact.name} (Son)`,
      senderRole: currentRole === 'advocate_pro' ? 'advocate' : 'relative',
      timestamp: 'Just now',
      text,
      type,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleResolveQuery = (queryId: string) => {
    setClaim((prev) => ({
      ...prev,
      queries: prev.queries.map((q) =>
        q.id === queryId
          ? {
              ...q,
              status: 'resolved' as const,
              resolvedBy: `${stay.assignedAdvocate.name} (In-Person at TPA Desk)`,
              resolvedAt: 'Today, Just now — Submitted physio slip and doctor clearance note.',
            }
          : q
      ),
      lastUpdate: 'Just now',
    }));

    handleSendMessage(
      `TPA Query [${queryId.toUpperCase()}] cleared in-person by ${stay.assignedAdvocate.name}. Hospital billing records updated.`,
      'insurance_alert'
    );
  };

  const handleVerifyDocument = (docId: string) => {
    setClaim((prev) => ({
      ...prev,
      documentsRequired: prev.documentsRequired.map((d) =>
        d.id === docId ? { ...d, uploaded: true, verifiedByAdvocate: true } : d
      ),
    }));
  };

  const handleAddRecord = (newDoc: MedicalRecord) => {
    setRecords((prev) => [newDoc, ...prev]);
  };

  const handleLogVitals = (metric: RecoveryMetric) => {
    setRecovery((prev) => [...prev, metric]);
    handleSendMessage(
      `Vitals Logged: Heart Rate ${metric.heartRate} bpm, BP ${metric.systolicBp}/${metric.diastolicBp}, SpO2 ${metric.spO2}%, Pain Scale ${metric.painLevel}/10.`,
      'vitals_alert'
    );
  };

  const handleBookingComplete = (booking: {
    patientName: string;
    hospital: string;
    date: string;
    advocate: Advocate;
    stayDays: number;
    estimatedBill: number;
    notes: string;
  }) => {
    setStay((prev) => ({
      ...prev,
      patientName: booking.patientName,
      hospitalName: booking.hospital,
      assignedAdvocate: booking.advocate,
      admissionDate: booking.date,
      stayDays: booking.stayDays,
      estimatedHospitalBill: booking.estimatedBill,
    }));
    handleSendMessage(
      `Welcome to ZenMed! Advocate ${booking.advocate.name} has been assigned to ${booking.patientName} for hospital stay at ${booking.hospital}.`,
      'status_alert'
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      {/* Primary Brand Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={(role) => setCurrentRole(role)}
        stay={stay}
        onOpenBookingModal={() => setIsBookingModalOpen(true)}
        isMfaUnlocked={isMfaUnlocked}
        onToggleMfaModal={() => setIsMfaModalOpen(true)}
        unreadCount={messages.length > 0 ? 1 : 0}
        onNavigateToTab={(tab) => setActiveTab(tab)}
        activeTab={activeTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {currentRole === 'patient_family' && (
          <>
            {activeTab === 'dashboard' && (
              <PatientDashboard
                stay={stay}
                claim={claim}
                recovery={recovery}
                recentMessages={messages}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onOpenMfaModal={() => setIsMfaModalOpen(true)}
                isMfaUnlocked={isMfaUnlocked}
                onSendMessage={handleSendMessage}
              />
            )}

            {activeTab === 'insurance' && (
              <InsurancePaperworkDesk
                claim={claim}
                stay={stay}
                onResolveQuery={handleResolveQuery}
                onVerifyDocument={handleVerifyDocument}
              />
            )}

            {activeTab === 'vault' && (
              <MedicalVault
                records={records}
                isMfaUnlocked={isMfaUnlocked}
                onOpenMfaModal={() => setIsMfaModalOpen(true)}
                onAddRecord={handleAddRecord}
                stay={stay}
              />
            )}

            {activeTab === 'messaging' && (
              <AdvocateMessaging
                messages={messages}
                onSendMessage={handleSendMessage}
                stay={stay}
              />
            )}

            {activeTab === 'pricing' && (
              <PricingPlanView
                currentHospitalBill={stay.estimatedHospitalBill}
                currentStayDays={stay.stayDays}
                onOpenBookingModal={() => setIsBookingModalOpen(true)}
              />
            )}
          </>
        )}

        {currentRole === 'advocate_pro' && (
          <AdvocateClinicianView
            stay={stay}
            recovery={recovery}
            claim={claim}
            onLogVitals={handleLogVitals}
            onBroadcastUpdate={(text) => handleSendMessage(text, 'status_alert')}
          />
        )}
      </main>

      {/* Security MFA Modal */}
      <MfaSecurityModal
        isOpen={isMfaModalOpen}
        onClose={() => setIsMfaModalOpen(false)}
        isUnlocked={isMfaUnlocked}
        onUnlockSuccess={() => {
          setIsMfaUnlocked(true);
          setIsMfaModalOpen(false);
        }}
        onLockVault={() => {
          setIsMfaUnlocked(false);
          setIsMfaModalOpen(false);
        }}
        userPhone={stay.emergencyContact.phone}
      />

      {/* Inpatient Advocate Booking Modal */}
      <AdvocateBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onBookingComplete={handleBookingComplete}
      />

      {/* Minimalist Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ZenMedLogo size="sm" variant="horizontal" />
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-[11px]">
            <span>₹5,000 Fixed / 5% Above ₹70,000</span>
            <span>·</span>
            <span>+₹300/Day from Day 3</span>
            <span>·</span>
            <span>Zero Hospital Billing Queues</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
