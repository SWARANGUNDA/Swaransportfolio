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

export const HealthPrismMockup: React.FC = () => {
  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-emerald-500/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-white text-sm font-editorial block">
              !healthprism <span className="text-emerald-400 font-mono text-xs font-normal">(TeleMed-M3)</span>
            </span>
            <span className="text-[11px] text-slate-400">
              Multimodal Healthcare Decision-Support Platform
            </span>
          </div>
        </div>
        <IllustrativePreviewBadge label="Research Architecture Preview" tone="emerald" />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="p-2.5 rounded-xl bg-dark-900 border border-white/10">
          <span className="text-white font-semibold block">Clinical</span>
          <span className="text-[10px] text-cyan-400">CatBoost · 18</span>
        </div>
        <div className="p-2.5 rounded-xl bg-dark-900 border border-white/10">
          <span className="text-white font-semibold block">Wearable &amp; CGM</span>
          <span className="text-[10px] text-emerald-400">XGBoost · 15</span>
        </div>
        <div className="p-2.5 rounded-xl bg-dark-900 border border-white/10">
          <span className="text-white font-semibold block">Gut Microbiome</span>
          <span className="text-[10px] text-cyan-400">CatBoost · 49</span>
        </div>
      </div>

      <div className="flex justify-center text-emerald-400/70" aria-hidden="true">
        <ArrowDown className="w-3.5 h-3.5" />
      </div>

      <div className="space-y-2 text-[11px]">
        <div className="px-3.5 py-2 rounded-xl bg-dark-900 border border-emerald-500/25 flex items-center justify-between gap-2">
          <span className="text-white font-semibold">Multimodal Assessment</span>
          <span className="text-emerald-400 text-[10px]">7 pathways · 5 targets</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="px-3 py-2 rounded-xl bg-dark-900 border border-white/10">
            <span className="text-emerald-400 font-semibold block">SHAP / TreeSHAP</span>
            <span className="text-[10px] text-slate-400">Model explanations</span>
          </div>
          <div className="px-3 py-2 rounded-xl bg-dark-900 border border-white/10">
            <span className="text-cyan-400 font-semibold block">FAISS + RAG</span>
            <span className="text-[10px] text-slate-400">LLM report context</span>
          </div>
        </div>
        <div className="px-3.5 py-2 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-between gap-2">
          <span className="text-white font-semibold">Role Portals</span>
          <span className="text-slate-300 text-[10px]">Patient · Doctor · Admin</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10 text-center text-[10px]">
        <div>
          <span className="text-white font-bold text-sm font-editorial block">3</span>
          <span className="text-slate-400">Modalities</span>
        </div>
        <div>
          <span className="text-white font-bold text-sm font-editorial block">82</span>
          <span className="text-slate-400">Features</span>
        </div>
        <div>
          <span className="text-white font-bold text-sm font-editorial block">7</span>
          <span className="text-slate-400">Pathways</span>
        </div>
        <div>
          <span className="text-white font-bold text-sm font-editorial block">5</span>
          <span className="text-slate-400">Targets</span>
        </div>
      </div>
      <p className="text-[10px] text-slate-400 text-center">
        Configuration counts only · 100,000 synthetic healthcare records
      </p>
    </div>
  );
};

export const NutriSphereMockup: React.FC = () => {
  const modules = [
    { icon: Users, label: 'Customers', desc: 'Profiles & history' },
    { icon: CalendarCheck, label: 'Attendance', desc: 'Plans & renewals' },
    { icon: Lock, label: 'Coach Network', desc: 'Approvals & roles' },
    { icon: HeartPulse, label: 'Wellness Logs', desc: 'BMI, BMR & trends' },
    { icon: Package, label: 'Inventory', desc: 'Catalogue & stock' },
    { icon: BarChart3, label: 'Finance', desc: 'Expenses & reports' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-lime-brand/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="font-editorial font-bold text-white text-sm block">
            NutriSphere
          </span>
          <span className="text-[11px] text-lime-brand">
            Nutrition &amp; Wellness Business Management SaaS
          </span>
        </div>
        <IllustrativePreviewBadge label="Illustrative Product Interface" tone="lime" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {modules.map(({ icon: Icon, label, desc }) => (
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

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px] text-slate-400">
        <span>React · TypeScript · Supabase · PostgreSQL</span>
        <span className="text-amber-300">In Development</span>
      </div>
    </div>
  );
};

export const SamvaadMockup: React.FC = () => {
  const features = [
    { icon: MessageSquare, label: 'Social Feed', desc: 'Posts & media sharing' },
    { icon: ExploreIcon, label: 'Explore & Reels', desc: 'Short-form discovery' },
    { icon: MessageSquare, label: 'Messaging', desc: 'Direct conversations' },
    { icon: Users, label: 'Groups', desc: 'Community chats' },
    { icon: Bell, label: 'Notifications', desc: 'Real-time updates' },
    { icon: Sparkles, label: 'Creator Tools', desc: 'Analytics views' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-violet-400/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="font-editorial font-bold text-white text-sm block">
            SAMVAAD
          </span>
          <span className="text-[11px] text-violet-300">
            Social Networking &amp; Communication
          </span>
        </div>
        <IllustrativePreviewBadge label="Illustrative Product Interface" tone="cyan" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {features.map(({ icon: Icon, label, desc }) => (
          <div
            key={label}
            className="p-3 rounded-xl bg-dark-900 border border-white/10 space-y-1"
          >
            <Icon className="w-4 h-4 text-violet-300" />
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

export const RadcMockup: React.FC = () => {
  const steps = [
    { step: '01', title: 'Behavioural Logs', detail: '7 feature channels (5,376 dims)' },
    { step: '02', title: 'SRDC-GPT Encoder', detail: 'GPT-2 task-adaptive pre-training' },
    { step: '03', title: 'SectionMeanPool', detail: 'Semantic representation pooling' },
    { step: '04', title: '12-Class Head & SHAP', detail: '11 families + benign · explanations' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-sky-400/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-sky-500/15 text-sky-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <span className="font-editorial font-bold text-white text-sm block">RADC</span>
            <span className="text-[11px] text-sky-400">
              Ransomware Analysis, Detection and Classification
            </span>
          </div>
        </div>
        <IllustrativePreviewBadge label="Conceptual Security Workflow" tone="cyan" />
      </div>

      <div className="space-y-2">
        {steps.map((s) => (
          <div
            key={s.step}
            className="px-3.5 py-2.5 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-sky-400 font-bold text-[11px] shrink-0">{s.step}</span>
              <span className="text-white font-semibold truncate">{s.title}</span>
            </div>
            <span className="text-[10px] text-slate-400 text-right hidden sm:inline">
              {s.detail}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-slate-400 pt-1 border-t border-white/10">
        Inspired by SRDC (Zhou et al., AAAI 2025) · Experimental log-analysis workflow
      </p>
    </div>
  );
};

export const LumovitaMockup: React.FC = () => {
  const models = [
    { icon: Cpu, label: 'Electrical Model' },
    { icon: BatteryCharging, label: 'Battery Model' },
    { icon: Sparkles, label: 'Optical Dosimetry' },
    { icon: Flame, label: 'Thermal Model' },
    { icon: Sun, label: 'Solar Energy' },
    { icon: Compass, label: 'Virtual Lab' },
  ];

  return (
    <div className="w-full bg-dark-950/95 rounded-2xl border border-amber-400/25 p-5 font-mono text-xs text-slate-300 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="font-editorial font-bold text-white text-sm block">
            LUMOVITA
          </span>
          <span className="text-[11px] text-amber-300">
            Hardware Prototype &amp; Multiphysics Research
          </span>
        </div>
        <IllustrativePreviewBadge label="Conceptual Engineering Render" tone="amber" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 rounded-xl overflow-hidden border border-white/10 bg-dark-900">
          <img
            src="/images/projects/lumovita/lumovita-visual-768.webp"
            alt="Conceptual exploded-view engineering render of the LUMOVITA solar-powered multi-wavelength LED concept"
            loading="lazy"
            width={400}
            height={225}
            className="w-full h-36 object-contain bg-[#0B1016] p-2"
          />
          <span className="block px-2.5 py-1 text-[10px] text-slate-400 bg-dark-950 text-center">
            Conceptual Engineering Render
          </span>
        </div>

        <div className="sm:col-span-7 grid grid-cols-2 gap-2">
          {models.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="p-2.5 rounded-xl bg-dark-900 border border-white/10 flex items-center gap-2"
            >
              <Icon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="text-[11px] text-white font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px] text-slate-400">
        <span>Prakalp Expo hardware prototype · Computational simulation study</span>
        <span className="text-amber-300">Python</span>
      </div>
    </div>
  );
};
