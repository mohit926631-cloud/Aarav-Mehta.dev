import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Search, 
  Check, 
  Plus, 
  Activity, 
  ShieldCheck, 
  Database, 
  Server, 
  Flame, 
  ArrowRight,
  TrendingUp,
  Clock,
  Layers,
  Sparkles
} from 'lucide-react';
import { Project } from '../types';

interface ProjectCardVisualProps {
  project: Project;
}

export const ProjectCardVisual: React.FC<ProjectCardVisualProps> = ({ project }) => {
  // Mini interactive states for cards
  const [activeTab, setActiveTab] = useState<'preview' | 'schema'>('preview');

  if (project.visualType === 'ecommerce') {
    return (
      <div className="w-full bg-neutral-950 rounded-xl border border-neutral-800 p-4 font-sans text-neutral-300 overflow-hidden relative">
        {/* Mock Topbar */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-800 text-[11px] font-mono">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>PULSE_STOREFRONT v2.4</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px]">
              Stock API: 100% OK
            </span>
          </div>
        </div>

        {/* Store Catalog Mini Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded-lg bg-neutral-900/90 border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono text-emerald-400">HARDWARE</div>
              <div className="text-xs font-semibold text-neutral-100 truncate">Mechanical Pro 75%</div>
              <div className="text-[11px] text-neutral-400 font-mono mt-0.5">$149.00</div>
            </div>
            <div className="mt-2 flex items-center justify-between pt-1 border-t border-neutral-800">
              <span className="text-[9px] font-mono text-emerald-400">In Stock (24)</span>
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-mono">
                + Cart
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-neutral-900/90 border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono text-cyan-400">AUDIO</div>
              <div className="text-xs font-semibold text-neutral-100 truncate">Spatial Studio ANC</div>
              <div className="text-[11px] text-neutral-400 font-mono mt-0.5">$289.00</div>
            </div>
            <div className="mt-2 flex items-center justify-between pt-1 border-t border-neutral-800">
              <span className="text-[9px] font-mono text-emerald-400">In Stock (12)</span>
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-mono">
                + Cart
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Status bar */}
        <div className="mt-3 pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span>Optimistic Local Cart State</span>
          <span className="text-emerald-400">Latency: 42ms</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'kanban') {
    return (
      <div className="w-full bg-neutral-950 rounded-xl border border-neutral-800 p-4 font-sans text-neutral-300 overflow-hidden relative">
        {/* Mock Topbar */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-800 text-[11px] font-mono">
          <div className="flex items-center gap-1.5 text-indigo-400 font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>FLOW_KANBAN_BOARD</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 text-[10px]">
            Sprint #14
          </span>
        </div>

        {/* Kanban Mini Columns */}
        <div className="grid grid-cols-2 gap-2">
          {/* Col 1 */}
          <div className="space-y-1.5 p-2 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 font-bold">
              <span>IN PROGRESS (2)</span>
            </div>
            <div className="p-2 rounded bg-neutral-950 border border-neutral-800 text-[11px] space-y-1">
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                HIGH
              </span>
              <p className="text-neutral-200 font-medium text-[11px] truncate">OAuth2 PKCE Provider</p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-1.5 p-2 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400 font-bold">
              <span>COMPLETED (4)</span>
            </div>
            <div className="p-2 rounded bg-neutral-950 border border-neutral-800 text-[11px] space-y-1">
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                DONE
              </span>
              <p className="text-neutral-200 font-medium text-[11px] truncate">PostgreSQL Migrations</p>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span>Accessible Keyboard DND</span>
          <span className="text-indigo-400">Zero Jitter UI</span>
        </div>
      </div>
    );
  }

  // API Hub Visual
  return (
    <div className="w-full bg-neutral-950 rounded-xl border border-neutral-800 p-4 font-sans text-neutral-300 overflow-hidden relative">
      {/* Mock Topbar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-800 text-[11px] font-mono">
        <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
          <Activity className="w-3.5 h-3.5" />
          <span>NEXUS_GATEWAY_TELEMETRY</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>99.98% Up</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 mb-2.5 text-center font-mono">
        <div className="p-2 rounded-lg bg-neutral-900/80 border border-neutral-800">
          <div className="text-[9px] text-neutral-500">AVG LATENCY</div>
          <div className="text-xs font-bold text-emerald-400">18.4ms</div>
        </div>
        <div className="p-2 rounded-lg bg-neutral-900/80 border border-neutral-800">
          <div className="text-[9px] text-neutral-500">REQ / SEC</div>
          <div className="text-xs font-bold text-cyan-400">1,420</div>
        </div>
        <div className="p-2 rounded-lg bg-neutral-900/80 border border-neutral-800">
          <div className="text-[9px] text-neutral-500">ERRORS (24H)</div>
          <div className="text-xs font-bold text-amber-400">0.02%</div>
        </div>
      </div>

      {/* Mini Request Log */}
      <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-[10px] font-mono space-y-1 text-neutral-400">
        <div className="flex items-center justify-between">
          <span className="text-emerald-400">GET /api/v2/auth/verify</span>
          <span className="text-neutral-500">200 OK • 12ms</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-emerald-400">POST /api/v2/telemetry</span>
          <span className="text-neutral-500">201 OK • 24ms</span>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[10px] font-mono text-neutral-500">
        <span>Token Bucket Rate Limiter</span>
        <span className="text-amber-400">Node + Python</span>
      </div>
    </div>
  );
};
