
import React from 'react';
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Lock, 
  ShieldCheck, 
  ZapOff, 
  EyeOff, 
  AlertTriangle,
  Globe,
  ChevronRight,
  ToggleRight,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function PoliciesView() {
  const policies = [
    { id: 'p1', name: 'PII Data Sanitization', type: 'Security', status: 'Enforced', description: 'Automatically redacts emails, credit cards, and addresses from model requests.' },
    { id: 'p2', name: 'Global Budget Kill Switch', type: 'Budget', status: 'Standby', description: 'Instantly drops all non-emergency traffic if workspace monthly spend exceeds $50k.' },
    { id: 'p3', name: 'Rate Limit Burst Protection', type: 'Infrastructure', status: 'Active', description: 'Limits throughput spikes to 500% of average to prevent provider ban-hammering.' },
    { id: 'p4', name: 'Prompt Injection Guard', type: 'Security', status: 'Enforced', description: 'Analyzes inbound prompt payloads for common jailbreak patterns.' },
  ];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Governance</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Security Policies</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Governance Guardrails</h1>
          <p className="text-sm text-slate-400">Workspace-wide orchestration rules that govern every request through the gateway</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-9 text-[10px] font-bold uppercase tracking-widest">
          <Plus className="w-3.5 h-3.5" />
          Create Policy
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {policies.map(p => (
           <Card key={p.id} className="bg-[#0c0c0e] border-slate-800 p-6 relative group border-l-4 border-l-blue-600">
              <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
                       <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                       <h3 className="text-sm font-bold text-white uppercase tracking-tight">{p.name}</h3>
                       <div className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-0.5">{p.type}</div>
                    </div>
                 </div>
                 <Badge className={cn(
                   "text-[9px] font-bold tracking-widest uppercase",
                   p.status === 'Enforced' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                   p.status === 'Active' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                   "bg-slate-800 text-slate-500 border-slate-700"
                 )}>
                    {p.status}
                 </Badge>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-6">{p.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/60">
                 <div className="flex items-center gap-2">
                    <ToggleRight className="w-5 h-5 text-blue-500 cursor-pointer" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Toggle Policy</span>
                 </div>
                 <Button variant="ghost" size="sm" className="text-[10px] uppercase font-bold text-slate-600 hover:text-white h-7">Edit JSON</Button>
              </div>
           </Card>
         ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <MetricBox label="Intercepted Attempts" value="1,204" icon={<AlertTriangle className="w-4 h-4 text-amber-500" />} />
         <MetricBox label="Redacted PII Fields" value="42,850" icon={<EyeOff className="w-4 h-4 text-blue-500" />} />
         <MetricBox label="Shielded Requests" value="100%" icon={<ShieldCheck className="w-4 h-4 text-emerald-500" />} />
      </div>
    </div>
  );
}

function MetricBox({ label, value, icon }: any) {
  return (
    <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 flex items-center justify-between">
       <div>
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{label}</div>
          <div className="text-2xl font-bold text-white tracking-tighter tabular-nums">{value}</div>
       </div>
       <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 shadow-inner">
          {icon}
       </div>
    </div>
  );
}
