
import React from 'react';
import { useStore } from '../store/useStore';
import { 
  BarChart3, 
  Activity, 
  Settings, 
  Users, 
  Key, 
  ShieldCheck, 
  Cpu, 
  AlertTriangle,
  History,
  TrendingDown,
  LayoutDashboard,
  Zap,
  Globe,
  Wallet,
  Network,
  Lock,
  ArrowRightLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Role } from '../types';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const { role } = useStore();

  const menuItems = [
    { title: 'Workspace', items: [
      { id: 'dashboard', label: 'Architecture Map', icon: ShieldCheck },
    ]},
    { title: 'Infrastructure', items: [
      { id: 'routing', label: 'Provider Routing', icon: ArrowRightLeft },
      { id: 'pipeline', label: 'Logging Pipeline', icon: Network },
    ]},
    { title: 'Governance', items: [
      { id: 'teams', label: 'Teams & Quotas', icon: Users },
      { id: 'keys', label: 'Virtual Keys', icon: Wallet },
      { id: 'policies', label: 'Global Policies', icon: Lock },
    ]},
    { title: 'Observability', items: [
      { id: 'logs', label: 'Request Trace', icon: Activity },
      { id: 'forecasting', label: 'Burn Forecast', icon: Zap },
    ]},
    { title: 'Programs', items: [
      { id: 'creators', label: 'Creator Program', icon: Globe },
    ]},
  ];

  return (
    <aside className="w-56 border-r border-slate-800 bg-[#0c0c0e] flex flex-col h-full shrink-0 overflow-hidden">
      <div className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
        {menuItems.map((group) => (
          <div key={group.title} className="mb-4">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 px-3">
              {group.title}
            </div>
            {group.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 text-left",
                  currentView === item.id 
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="p-4 mt-auto">
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
          <div className="text-[10px] font-semibold text-slate-400 mb-1 uppercase">Monthly Limit</div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-blue-500 w-[68%] shadow-[0_0_8px_rgba(59,130,246,0.3)]"></div>
          </div>
          <div className="flex justify-between text-[11px] font-medium">
            <span className="text-slate-200">$34,201 used</span>
            <span className="text-slate-500">$50k</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
