import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, FlaskConical, Clock, Layers, Activity } from 'lucide-react';
import { ArchitectureNode, ArchitectureNodeStatus } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  nodes?: ArchitectureNode[];
  accentColor?: string;
  projectNumber: string;
}

const STATUS_META: Record<
  ArchitectureNodeStatus,
  { badge: string; short: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Implemented: {
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    short: 'Implemented',
    icon: CheckCircle2,
  },
  'Software Implementation': {
    badge: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    short: 'Software',
    icon: Cpu,
  },
  Simulated: {
    badge: 'bg-lime-brand/15 text-lime-brand border-lime-brand/30',
    short: 'Simulated',
    icon: Activity,
  },
  'Computationally Evaluated': {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    short: 'Evaluated',
    icon: Activity,
  },
  'Research Prototype': {
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    short: 'Research',
    icon: FlaskConical,
  },
  Experimental: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    short: 'Experimental',
    icon: FlaskConical,
  },
  'In Development': {
    badge: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    short: 'In Dev',
    icon: Layers,
  },
  Planned: {
    badge: 'bg-white/10 text-slate-300 border-white/20',
    short: 'Planned',
    icon: Clock,
  },
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  accentColor = '#35E6B0',
  projectNumber,
}) => {
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(0);

  if (!nodes || nodes.length === 0) return null;

  const activeNode = nodes[selectedNodeIndex] || nodes[0];
  const activeMeta = STATUS_META[activeNode.status] ?? STATUS_META.Planned;
  const ActiveIcon = activeMeta.icon;

  // Summarize actual counts per distinct status
  const statusCounts = nodes.reduce<Record<string, number>>((acc, n) => {
    acc[n.status] = (acc[n.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="rounded-2xl border border-white/10 bg-dark-950/90 tech-grid p-5 sm:p-6 space-y-5 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-slate-200 font-bold">
          Architecture Pipeline — Project {projectNumber}
        </span>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
          {Object.entries(statusCounts).map(([status, count]) => {
            const meta = STATUS_META[status as ArchitectureNodeStatus] ?? STATUS_META.Planned;
            return (
              <span
                key={status}
                className={`px-2.5 py-0.5 rounded-full border ${meta.badge}`}
              >
                {count} {status}
              </span>
            );
          })}
        </div>
      </div>

      {/* Interactive Nodes */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${
          nodes.length === 8 || nodes.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-5'
        } gap-3 relative`}
      >
        {nodes.map((node, index) => {
          const isSelected = selectedNodeIndex === index;
          const meta = STATUS_META[node.status] ?? STATUS_META.Planned;
          const xlCols = nodes.length === 8 || nodes.length === 4 ? 4 : 5;
          const showArrow = index < nodes.length - 1 && (index + 1) % xlCols !== 0;

          return (
            <div key={node.step + node.name} className="flex flex-col relative">
              <button
                type="button"
                onClick={() => setSelectedNodeIndex(index)}
                className={`p-3.5 rounded-xl text-left transition-all h-full flex flex-col justify-between border cursor-pointer ${
                  isSelected
                    ? 'bg-dark-900 border-white/40 ring-1 ring-white/15'
                    : 'bg-dark-900/60 border-white/10 hover:border-white/25 hover:bg-dark-900/90'
                }`}
                style={isSelected ? { borderColor: accentColor } : undefined}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-slate-400 mb-1.5">
                    <span className="font-bold text-white">STEP {node.step}</span>
                    <span className={`px-1.5 py-0.5 rounded border text-[9px] ${meta.badge}`}>
                      {meta.short}
                    </span>
                  </div>
                  <h4 className="font-semibold text-white text-xs leading-snug">
                    {node.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">{node.role}</p>
                </div>

                <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-white/5">
                  {node.tech.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>

              {showArrow && (
                <div className="hidden xl:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 pointer-events-none text-slate-600">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Details */}
      <motion.div
        key={selectedNodeIndex}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="p-4 sm:p-5 rounded-xl bg-dark-900/90 border border-white/15 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-mono font-bold px-2 py-0.5 rounded"
              style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
            >
              STEP {activeNode.step}
            </span>
            <span className="font-editorial text-sm sm:text-base font-bold text-white">
              {activeNode.name}
            </span>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-1 rounded-full border ${activeMeta.badge}`}
          >
            <ActiveIcon className="w-3.5 h-3.5" />
            <span>{activeNode.status}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-8 space-y-1 text-xs text-slate-300 leading-relaxed">
            <p className="text-white font-medium">{activeNode.role}</p>
            <p>{activeNode.details}</p>
          </div>

          <div className="md:col-span-4 bg-dark-950 p-3 rounded-lg border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">
              Technologies
            </span>
            <div className="flex flex-wrap gap-1">
              {activeNode.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
