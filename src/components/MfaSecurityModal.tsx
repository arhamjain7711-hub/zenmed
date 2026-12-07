import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Smartphone,
  Fingerprint,
  AlertCircle,
  X,
  Clock,
  CheckCircle2,
  FileText,
  RotateCw
} from 'lucide-react';

interface MfaSecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  isUnlocked: boolean;
  onUnlockSuccess: () => void;
  onLockVault: () => void;
  userPhone: string;
}

export const MfaSecurityModal: React.FC<MfaSecurityModalProps> = ({
  isOpen,
  onClose,
  isUnlocked,
  onUnlockSuccess,
  onLockVault,
  userPhone,
}) => {
  const [method, setMethod] = useState<'sms' | 'authenticator' | 'biometric'>('sms');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [countdown, setCountdown] = useState(45);

  useEffect(() => {
    let timer: any;
    if (isOpen && !isUnlocked && countdown > 0) {
      timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen, isUnlocked, countdown]);

  if (!isOpen) return null;

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError(null);

    // Auto-advance
    if (value && index < 5) {
      const nextInput = document.getElementById(`mfa-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`mfa-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6 && method !== 'biometric') {
      setError('Please enter the full 6-digit verification code.');
      return;
    }

    setIsVerifying(true);
    setError(null);

    setTimeout(() => {
      setIsVerifying(false);
      onUnlockSuccess();
    }, 700);
  };

  const handleQuickDemoFill = () => {
    setCode(['4', '8', '2', '9', '1', '0']);
    setError(null);
  };

  const handleBiometricSimulate = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onUnlockSuccess();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-[#0a454d] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-teal-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center border border-teal-300/30">
              <ShieldCheck className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white">
                Medical Records Multi-Factor Authentication
              </h2>
              <p className="text-xs text-teal-100/90 mt-0.5">
                Zero-Knowledge AES-256 Client-Side Protected Vault
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {isUnlocked ? (
            <div className="space-y-5 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">Encrypted Vault is Active</h3>
                <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
                  Your identity has been authenticated. Sensitive lab diagnostic summaries, surgery records, and policy documents are decrypted for this session.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-left text-xs space-y-1.5 text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-500">Session Status:</span>
                  <span className="font-semibold text-emerald-700">Authenticated (MFA Passed)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Security Cipher:</span>
                  <span className="font-mono text-slate-800">AES-256-GCM / PBKDF2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Authorized Caregivers:</span>
                  <span className="text-slate-800">Elena Vance · Marcus Vance · Priya Sharma (RN)</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onLockVault}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Lock Vault Now
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#0f535d] text-white font-semibold text-sm hover:bg-[#0b434b] transition-colors cursor-pointer"
                >
                  Continue to Records
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-3 bg-teal-50/60 border border-teal-100 rounded-xl text-xs text-teal-900 flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <span>
                  To safeguard patient protected health information (PHI), ZenMed requires a verified security challenge before granting access to discharge summaries and imaging.
                </span>
              </div>

              {/* Method Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  onClick={() => setMethod('sms')}
                  className={`flex flex-col items-center gap-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    method === 'sms'
                      ? 'bg-white text-teal-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>SMS OTP</span>
                </button>
                <button
                  onClick={() => setMethod('authenticator')}
                  className={`flex flex-col items-center gap-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    method === 'authenticator'
                      ? 'bg-white text-teal-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Auth App</span>
                </button>
                <button
                  onClick={() => setMethod('biometric')}
                  className={`flex flex-col items-center gap-1 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    method === 'biometric'
                      ? 'bg-white text-teal-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Fingerprint className="w-4 h-4" />
                  <span>Biometrics</span>
                </button>
              </div>

              {method === 'biometric' ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-teal-700">
                    <Fingerprint className="w-12 h-12 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Touch ID / Face Authentication</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Authenticate with your device biometric passkey configured for ZenMed.
                    </p>
                  </div>
                  <button
                    onClick={handleBiometricSimulate}
                    disabled={isVerifying}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0f535d] text-white font-semibold text-sm hover:bg-[#0b434b] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isVerifying ? 'Authenticating Sensor...' : 'Authenticate with Biometrics'}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">
                      {method === 'sms'
                        ? `6-digit code sent to ${userPhone}`
                        : 'Enter code from Google / ZenMed Authenticator'}
                    </span>
                    <button
                      onClick={handleQuickDemoFill}
                      className="text-teal-700 hover:text-teal-800 font-semibold cursor-pointer underline text-[11px]"
                    >
                      Demo Fill: 482910
                    </button>
                  </div>

                  {/* 6 Inputs */}
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    {code.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`mfa-input-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="w-11 h-13 text-center text-xl font-bold rounded-xl border border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 outline-none transition-all bg-white text-slate-900"
                        autoFocus={idx === 0}
                      />
                    ))}
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-rose-600 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Code expires in {countdown}s
                    </span>
                    <button
                      onClick={() => setCountdown(60)}
                      className="text-teal-700 hover:underline font-medium cursor-pointer inline-flex items-center gap-1"
                    >
                      <RotateCw className="w-3 h-3" /> Resend Code
                    </button>
                  </div>

                  <button
                    onClick={handleVerify}
                    disabled={isVerifying}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0f535d] text-white font-semibold text-sm hover:bg-[#0b434b] transition-all cursor-pointer shadow-sm disabled:opacity-50"
                  >
                    {isVerifying ? 'Verifying Secure Token...' : 'Verify & Unlock Records Vault'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
