import React from 'react';
import {
  Activity,
  Shield,
  MessageSquare,
  Compass,
  Users,
  CalendarCheck,
  Package,
  BarChart3,
  HeartPulse,
  Cpu,
  Flame,
  Sun,
  BatteryCharging,
  Sparkles,
  ArrowDown,
  Lock,
  Bell,
  Compass as ExploreIcon,
} from 'lucide-react';
import { IllustrativePreviewBadge } from '../common/IllustrativePreviewBadge';

export const TelemedicineMockup: React.FC = () => {
  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-emerald-500/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-white text-sm font-editorial block">
              TeleMed-M3 <span className="text-emerald-400 font-mono text-xs font-normal">(!healthprism)</span>
            </span>
            <span className="text-[11px] text-slate-400">
              Multimodal Metabolic Risk Research
            </span>
          </div>
        </div>
        <IllustrativePreviewBadge label="Research Architecture Preview" tone="emerald" />
      </div>

      {/* 3 Input Modalities */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="p-2.5 rounded-xl bg-dark-900 border border-white/10">
          <span className="text-white font-semibold block">Clinical</span>
          <span className="text-[10px] text-slate-400">18 features</span>
        </div>
        <div className="p-2.5 rounded-xl bg-dark-900 border border-white/10">
          <span className="text-white font-semibold block">Wearable &amp; CGM</span>
          <span className="text-[10px] text-slate-400">15 features</span>
        </div>
        <div className="p-2.5 rounded-xl bg-dark-900 border border-white/10">
          <span className="text-white font-semibold block">Gut Microbiome</span>
          <span className="text-[10px] text-slate-400">49 features</span>
        </div>
      </div>

      <div className="flex justify-center text-emerald-400/70" aria-hidden="true">
        <ArrowDown className="w-3.5 h-3.5" />
      </div>

      {/* Pipeline Stages */}
      <div className="space-y-2 text-[11px]">
        <div className="px-3.5 py-2 rounded-xl bg-dark-900 border border-emerald-500/25 flex items-center justify-between gap-2">
          <span className="text-white font-semibold">Dynamic Modality Routing</span>
          <span className="text-emerald-400 text-[10px]">7 pathways · no imputation</span>
        </div>
        <div className="px-3.5 py-2 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-between gap-2">
          <span className="text-white font-semibold">15 Expert Classifiers</span>
          <span className="text-cyan-400 text-[10px]">CatBoost &amp; LightGBM</span>
        </div>
        <div className="px-3.5 py-2 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-between gap-2">
          <span className="text-white font-semibold">Stacking Meta-Learner</span>
          <span className="text-slate-300 text-[10px]">5-fold OOF · L2 Logistic</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="px-3 py-2 rounded-xl bg-dark-900 border border-white/10">
            <span className="text-emerald-400 font-semibold block">TreeSHAP</span>
            <span className="text-[10px] text-slate-400">Explanations</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-dark-900 border border-white/10">
            <span className="text-cyan-400 font-semibold block">Medical RAG</span>
            <span className="text-[10px] text-slate-400">FAISS + Guidelines</span>
          </div>
        </div>
      </div>

      {/* Architecture Counts (NOT clinical metrics) */}
      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10 text-center text-[10px]">
        <div>
          <span className="text-white font-bold text-sm font-editorial block">3</span>
          <span className="text-slate-400">Modalities</span>
        </div>
        <div>
          <span className="text-white font-bold text-sm font-editorial block">7</span>
          <span className="text-slate-400">Pathways</span>
        </div>
        <div>
          <span className="text-white font-bold text-sm font-editorial block">15</span>
          <span className="text-slate-400">Experts</span>
        </div>
        <div>
          <span className="text-white font-bold text-sm font-editorial block">5</span>
          <span className="text-slate-400">Risk Targets</span>
        </div>
      </div>
      <p className="text-[10px] text-slate-400 text-center">
        Architecture counts only · Evaluated on synthetic cohorts
      </p>
    </div>
  );
};

export const Svh360Mockup: React.FC = () => {
  const modules = [
    { icon: Users, label: 'Customers', desc: 'Profiles & history' },
    { icon: CalendarCheck, label: 'Attendance', desc: 'QR & manual check-ins' },
    { icon: Lock, label: 'Memberships', desc: 'Plans & renewals' },
    { icon: HeartPulse, label: 'Wellness Records', desc: 'Body analysis logs' },
    { icon: Package, label: 'Inventory', desc: 'Stock & FEFO batches' },
    { icon: BarChart3, label: 'Financial Reports', desc: 'Ledger & billing' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-cyan-500/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="font-editorial font-bold text-white text-sm block">
            SVH 360
          </span>
          <span className="text-[11px] text-cyan-400">
            Nutrition Centre Operations
          </span>
        </div>
        <IllustrativePreviewBadge label="Application Preview" tone="cyan" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {modules.map(({ icon: Icon, label, desc }) => (
          <div
            key={label}
            className="p-3 rounded-xl bg-dark-900 border border-white/10 space-y-1"
          >
            <Icon className="w-4 h-4 text-cyan-400" />
            <span className="text-white font-semibold block text-[11px]">{label}</span>
            <span className="text-[10px] text-slate-400 block">{desc}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px] text-slate-400">
        <span>React · TypeScript · Supabase · PostgreSQL</span>
        <span className="text-amber-300">In Development</span>
      </div>
    </div>
  );
};

export const SamvaadMockup: React.FC = () => {
  const features = [
    { icon: MessageSquare, label: 'Social Feed', desc: 'Photos, audio & blogs' },
    { icon: ExploreIcon, label: 'Explore & Reels', desc: 'Vertical video player' },
    { icon: MessageSquare, label: 'Messaging', desc: '1:1 DMs, typing & receipts' },
    { icon: Users, label: 'Groups', desc: 'Shared chats & admin roles' },
    { icon: Bell, label: 'Notifications', desc: 'Live Socket.IO updates' },
    { icon: Sparkles, label: 'Creator Tools', desc: 'Analytics & AI Studio' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-lime-brand/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="font-editorial font-bold text-white text-sm block">
            SAMVAAD
          </span>
          <span className="text-[11px] text-lime-brand">
            Real-Time Social Networking
          </span>
        </div>
        <IllustrativePreviewBadge label="Illustrative Interface" tone="lime" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {features.map(({ icon: Icon, label, desc }) => (
          <div
            key={label}
            className="p-3 rounded-xl bg-dark-900 border border-white/10 space-y-1"
          >
            <Icon className="w-4 h-4 text-lime-brand" />
            <span className="text-white font-semibold block text-[11px]">{label}</span>
            <span className="text-[10px] text-slate-400 block">{desc}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10 text-[10px]">
        {['React', 'Node.js', 'Socket.IO', 'PostgreSQL'].map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded bg-dark-900 border border-white/10 text-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export const SrdcMockup: React.FC = () => {
  const steps = [
    { step: '01', title: 'Behavioral Representations', detail: 'High-level LATAP sequence modeling' },
    { step: '02', title: 'Language-Model Research', detail: 'GPT-2 / DistilGPT-2 exploration' },
    { step: '03', title: 'Learned Representations', detail: 'Semantic feature extraction' },
    { step: '04', title: 'Classification & Evaluation', detail: 'Defensive malware-family study' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-cyan-500/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <span className="font-editorial font-bold text-white text-sm block">SRDC</span>
            <span className="text-[11px] text-cyan-400">
              Semantic Learning for Ransomware Classification
            </span>
          </div>
        </div>
        <IllustrativePreviewBadge label="Research Workflow" tone="cyan" />
      </div>

      <div className="space-y-2">
        {steps.map((s) => (
          <div
            key={s.step}
            className="px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-cyan-400 font-bold text-[11px] shrink-0">{s.step}</span>
              <span className="text-white font-semibold truncate">{s.title}</span>
            </div>
            <span className="text-[10px] text-slate-400 text-right hidden sm:inline">
              {s.detail}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-slate-400 pt-1 border-t border-white/10">
        Conceptual defensive research workflow · No operational malware code displayed
      </p>
    </div>
  );
};

export const LumovitaMockup: React.FC = () => {
  const models = [
    { icon: Cpu, label: 'Electrical Model' },
    { icon: BatteryCharging, label: 'Battery Model' },
    { icon: Sparkles, label: 'Optical Model' },
    { icon: Flame, label: 'Thermal Model' },
    { icon: Sun, label: 'Energy Model' },
    { icon: Compass, label: 'Virtual Lab' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-lime-brand/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="font-editorial font-bold text-white text-sm block">
            LUMOVITA V3
          </span>
          <span className="text-[11px] text-lime-brand">
            Computational Multiphysics Simulation
          </span>
        </div>
        <IllustrativePreviewBadge label="Virtual Prototype" tone="amber" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 rounded-xl overflow-hidden border border-white/10 bg-dark-900">
          <img
            src="/lumovita.jpg"
            alt="Conceptual device render of the LUMOVITA solar-powered photobiomodulation system"
            loading="lazy"
            width={400}
            height={280}
            className="w-full h-36 object-cover"
          />
          <span className="block px-2.5 py-1 text-[10px] text-slate-400 bg-dark-950 text-center">
            Conceptual Device Render
          </span>
        </div>

        <div className="sm:col-span-7 grid grid-cols-2 gap-2">
          {models.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="p-2.5 rounded-xl bg-dark-900 border border-white/10 flex items-center gap-2"
            >
              <Icon className="w-3.5 h-3.5 text-lime-brand shrink-0" />
              <span className="text-[11px] text-white font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px] text-slate-400">
        <span>Simulation Output · Not physically fabricated (V3)</span>
        <span className="text-lime-brand">Python</span>
      </div>
    </div>
  );
};
