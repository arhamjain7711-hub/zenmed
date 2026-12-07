import React, { useState } from 'react';
import { MessageUpdate, PatientStay } from '../../types';
import {
  Send,
  Paperclip,
  Mic,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Activity,
  PhoneCall,
  Sparkles,
  User,
  HeartHandshake,
  Play,
  Volume2
} from 'lucide-react';

interface AdvocateMessagingProps {
  messages: MessageUpdate[];
  onSendMessage: (text: string, type?: MessageUpdate['type']) => void;
  stay: PatientStay;
}

export const AdvocateMessaging: React.FC<AdvocateMessagingProps> = ({
  messages,
  onSendMessage,
  stay,
}) => {
  const [inputText, setInputText] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'alerts' | 'insurance'>('all');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const advocate = stay.assignedAdvocate;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim(), 'message');
    setInputText('');
  };

  const handleQuickStatus = (presetText: string, type: MessageUpdate['type']) => {
    onSendMessage(presetText, type);
  };

  const filteredMessages = messages.filter((msg) => {
    if (activeFilter === 'alerts') return msg.type === 'status_alert' || msg.type === 'vitals_alert';
    if (activeFilter === 'insurance') return msg.type === 'insurance_alert';
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col h-[750px]">
      {/* Top Header */}
      <div className="bg-gradient-to-r from-[#0a454d] via-[#0f535d] to-[#125d68] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <img
              src={advocate.avatar}
              alt={advocate.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white/80"
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0a454d]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white leading-snug">
                ZenMed Bedside Care Channel
              </h2>
              <span className="text-[10px] bg-white/20 text-teal-100 font-semibold px-2 py-0.5 rounded">
                Room 412
              </span>
            </div>
            <p className="text-xs text-teal-100/90 mt-0.5">
              Dedicated Advocate: <strong className="text-white">{advocate.name}</strong> · Family Relatives & Patient Connected
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${advocate.phone}`}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 rounded-xl text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-teal-200" />
            <span className="hidden sm:inline">Call Bedside</span>
          </a>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 font-medium">Filter feed:</span>
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-white text-teal-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Messages ({messages.length})
          </button>
          <button
            onClick={() => setActiveFilter('alerts')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              activeFilter === 'alerts'
                ? 'bg-white text-teal-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Clinical & Vitals
          </button>
          <button
            onClick={() => setActiveFilter('insurance')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              activeFilter === 'insurance'
                ? 'bg-white text-teal-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            TPA Insurance
          </button>
        </div>

        <div className="hidden md:flex items-center gap-1 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>End-to-End Encrypted Healthcare Portal</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/40">
        {/* Pinned Advocate Voice Note Sample */}
        <div className="p-3.5 bg-teal-50/80 border border-teal-200 rounded-xl text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-teal-950 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-teal-700" />
              <span>Advocate Bedside Voice Memo: Morning Doctor Rounds Briefing</span>
            </span>
            <span className="text-[11px] text-teal-700">08:50 AM Today</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className="w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center hover:bg-teal-800 transition-colors cursor-pointer shrink-0"
            >
              <Play className="w-4 h-4 fill-white ml-0.5" />
            </button>
            <div className="flex-1 bg-white p-2 rounded-lg border border-teal-100 flex items-center gap-2">
              <div className="flex-1 h-2 bg-teal-100 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-teal-600 transition-all duration-300 ${
                    isPlayingAudio ? 'w-3/4 animate-pulse' : 'w-1/4'
                  }`}
                />
              </div>
              <span className="text-[11px] font-mono text-teal-800">
                {isPlayingAudio ? '0:34 / 0:48' : '0:48'}
              </span>
            </div>
          </div>
          <p className="text-[11px] text-teal-900/80">
            Transcript: “Good morning Marcus! Dr. Wright just checked the knee dressing—everything is textbook. Range of motion reached 75 degrees already. We are starting full liquid and light breakfast.”
          </p>
        </div>

        {/* Message Stream */}
        {filteredMessages.map((msg) => {
          const isAdvocate = msg.senderRole === 'advocate';
          const isRelative = msg.senderRole === 'relative';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-xl ${
                isRelative ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-slate-200 shrink-0 flex items-center justify-center text-xs font-bold text-slate-700 overflow-hidden">
                {isAdvocate ? (
                  <img src={advocate.avatar} alt={advocate.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-4 h-4 text-slate-500" />
                )}
              </div>

              <div className="space-y-1">
                <div
                  className={`flex items-center gap-2 text-[11px] ${
                    isRelative ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span className="font-bold text-slate-800">{msg.senderName}</span>
                  <span className="text-slate-400">{msg.timestamp}</span>
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isRelative
                      ? 'bg-[#0f535d] text-white rounded-tr-xs'
                      : msg.type === 'insurance_alert'
                      ? 'bg-amber-50 text-amber-950 border border-amber-200 rounded-tl-xs'
                      : msg.type === 'vitals_alert'
                      ? 'bg-emerald-50 text-emerald-950 border border-emerald-200 rounded-tl-xs'
                      : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs shadow-xs'
                  }`}
                >
                  {msg.type === 'insurance_alert' && (
                    <div className="flex items-center gap-1.5 font-bold text-amber-900 mb-1 text-[11px]">
                      <FileText className="w-3.5 h-3.5" />
                      <span>TPA Insurance Milestone</span>
                    </div>
                  )}
                  {msg.type === 'vitals_alert' && (
                    <div className="flex items-center gap-1.5 font-bold text-emerald-900 mb-1 text-[11px]">
                      <Activity className="w-3.5 h-3.5" />
                      <span>Doctor / Clinical Milestone</span>
                    </div>
                  )}
                  <p>{msg.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Presets (For simulation) */}
      <div className="px-5 py-2 bg-slate-100 border-t border-slate-200 flex items-center gap-2 overflow-x-auto text-[11px] shrink-0">
        <span className="font-semibold text-slate-500 shrink-0">Quick Advocate Updates:</span>
        <button
          onClick={() =>
            handleQuickStatus(
              'Dr. Wright completed afternoon evaluation. Knee flexion now at 85 degrees. Pain managed well.',
              'vitals_alert'
            )
          }
          className="px-2.5 py-1 bg-white hover:bg-slate-200 rounded-lg text-slate-700 border border-slate-200 shrink-0 cursor-pointer font-medium"
        >
          + Doctor Round Done
        </button>
        <button
          onClick={() =>
            handleQuickStatus(
              'TPA desk has cleared the implant documentation. Next enhancement approval expected by 04:00 PM.',
              'insurance_alert'
            )
          }
          className="px-2.5 py-1 bg-white hover:bg-slate-200 rounded-lg text-slate-700 border border-slate-200 shrink-0 cursor-pointer font-medium"
        >
          + TPA Query Cleared
        </button>
        <button
          onClick={() =>
            handleQuickStatus(
              'Hospital billing desk has issued the audited discharge summary and final zero-settlement slip.',
              'status_alert'
            )
          }
          className="px-2.5 py-1 bg-white hover:bg-slate-200 rounded-lg text-slate-700 border border-slate-200 shrink-0 cursor-pointer font-medium"
        >
          + Discharge Paperwork Ready
        </button>
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask advocate a question or send an update to family..."
          className="flex-1 px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-300 text-sm focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100 outline-none transition-all"
        />

        <button
          type="submit"
          className="p-2.5 bg-[#0f535d] hover:bg-[#0b434b] text-white rounded-xl transition-colors cursor-pointer shadow-xs"
          title="Send Message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
