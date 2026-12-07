import React from 'react';
import { ZenMedLogo } from './ZenMedLogo';
import { UserRole, PatientStay } from '../types';
import {
  ShieldCheck,
  Lock,
  PhoneCall,
  UserCheck,
  Stethoscope,
  HeartPulse,
  Tag
} from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  stay: PatientStay;
  onOpenBookingModal: () => void;
  isMfaUnlocked: boolean;
  onToggleMfaModal: () => void;
  unreadCount?: number;
  onNavigateToTab: (tabId: string) => void;
  activeTab: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  stay,
  onOpenBookingModal,
  isMfaUnlocked,
  onToggleMfaModal,
  unreadCount = 1,
  onNavigateToTab,
  activeTab,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Top Quiet Banner for Inpatient Caregiver */}
      <div className="bg-[#0a454d] text-white text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-semibold text-teal-100">{stay.hospitalName}</span>
            <span className="text-teal-300/40">·</span>
            <span className="text-white font-medium">{stay.roomNumber}</span>
            <span className="text-teal-300/40 hidden sm:inline">·</span>
            <span className="text-teal-100/90 hidden sm:inline">Advocate {stay.assignedAdvocate.name} at Bedside</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={onToggleMfaModal}
              className="inline-flex items-center gap-1.5 text-teal-100 hover:text-white transition-colors cursor-pointer"
              title="Encrypted Vault Access"
            >
              {isMfaUnlocked ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                  <span className="text-[11px] text-emerald-200 font-medium">Vault Unlocked</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-300" />
                  <span className="text-[11px] text-amber-200 font-medium">Vault 2FA Locked</span>
                </>
              )}
            </button>

            <span className="text-teal-300/40">·</span>

            <a
              href={`tel:${stay.assignedAdvocate.phone}`}
              className="inline-flex items-center gap-1 text-teal-100 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-teal-300" />
              <span className="font-semibold">{stay.assignedAdvocate.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-15 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigateToTab('dashboard')}
              className="cursor-pointer text-left focus:outline-none"
            >
              <ZenMedLogo size="md" variant="horizontal" />
            </button>
          </div>

          {/* Simple Role Toggle & Booking button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
              <button
                onClick={() => onRoleChange('patient_family')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${
                  currentRole === 'patient_family'
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-teal-700" />
                <span>Family View</span>
              </button>

              <button
                onClick={() => onRoleChange('advocate_pro')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${
                  currentRole === 'advocate_pro'
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-teal-700" />
                <span>Advocate View</span>
              </button>
            </div>

            <button
              onClick={onOpenBookingModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0f535d] hover:bg-[#0b434b] rounded-lg transition-colors cursor-pointer"
            >
              <HeartPulse className="w-3.5 h-3.5" />
              <span>Book Companion</span>
            </button>
          </div>
        </div>

        {/* Clean, Sorted Tab Navigation */}
        {currentRole === 'patient_family' && (
          <div className="flex items-center justify-between border-t border-slate-100 py-1.5 overflow-x-auto text-xs font-medium scrollbar-none gap-6">
            <div className="flex items-center gap-6 shrink-0">
              <button
                onClick={() => onNavigateToTab('dashboard')}
                className={`py-1.5 transition-colors cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'text-teal-950 font-bold border-b-2 border-teal-800'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Overview
              </button>

              <button
                onClick={() => onNavigateToTab('insurance')}
                className={`py-1.5 transition-colors cursor-pointer ${
                  activeTab === 'insurance'
                    ? 'text-teal-950 font-bold border-b-2 border-teal-800'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Insurance & Paperwork Desk
              </button>

              <button
                onClick={() => onNavigateToTab('vault')}
                className={`py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'vault'
                    ? 'text-teal-950 font-bold border-b-2 border-teal-800'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Medical Records Vault</span>
              </button>

              <button
                onClick={() => onNavigateToTab('messaging')}
                className={`py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'messaging'
                    ? 'text-teal-950 font-bold border-b-2 border-teal-800'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Live Updates & Chat</span>
                {unreadCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              </button>

              <button
                onClick={() => onNavigateToTab('pricing')}
                className={`py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'pricing'
                    ? 'text-teal-950 font-bold border-b-2 border-teal-800'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Tag className="w-3 h-3 text-teal-700" />
                <span>Pricing Plan (₹)</span>
              </button>
            </div>

            <div className="hidden md:flex items-center gap-2 text-[11px] text-slate-500 shrink-0">
              <span>Pricing:</span>
              <strong className="text-teal-900 font-mono">₹5,000 fixed / 5%</strong>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
