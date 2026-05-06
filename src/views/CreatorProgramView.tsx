
import React from 'react';
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Globe, 
  Users, 
  Wallet, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  Pause, 
  Play,
  ChevronRight,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function CreatorProgramView() {
  const { creatorPrograms, role } = useStore();

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Developer Relations</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Creator Hub</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">AI DevRel Infrastructure</h1>
          <p className="text-sm text-slate-400">Govern creator-issued keys, partner campaign budgets, and temporary dev sandbox environments</p>
        </div>
        {role === 'ADMIN' && (
          <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-9 text-[10px] font-bold uppercase tracking-widest">
            <Plus className="w-3.5 h-3.5" />
            New Campaign
          </Button>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {creatorPrograms.map((program) => (
          <Card key={program.id} className="bg-[#0c0c0e] border-slate-800 p-6 relative overflow-hidden group hover:border-blue-500/30 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500/20 group-hover:bg-blue-500/5 transition-colors">
                <Users className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
              </div>
              <Badge variant="outline" className={cn(
                "text-[9px] font-bold tracking-widest uppercase",
                program.status === 'active' ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/5" : "text-slate-500"
              )}>
                {program.status}
              </Badge>
            </div>

            <h3 className="text-lg font-bold text-white tracking-tight mb-1 group-hover:text-blue-400 transition-colors uppercase">{program.name}</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6">
              Environment: <span className="text-slate-300">{program.environment}</span>
            </p>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Active Creators</span>
                    <span className="text-lg font-bold text-white">{program.creatorCount}</span>
                 </div>
                 <div className="flex flex-col text-right">
                    <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Expiration</span>
                    <span className="text-sm font-bold text-slate-400 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" />
                      {new Date(program.expirationDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                 </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Spend Progress</span>
                  <span className="text-xs font-bold text-white">${program.spent.toLocaleString()} / ${program.totalLimit.toLocaleString()}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                  <div 
                    className="h-full bg-blue-500" 
                    style={{ width: `${(program.spent / program.totalLimit) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1 h-8 text-[9px] font-bold uppercase tracking-widest border-slate-800 hover:border-blue-500/30">
                  Manage Keys
                </Button>
                <Button variant="outline" className="h-8 px-3 border-slate-800 hover:border-rose-500/30 hover:text-rose-400">
                  {program.status === 'active' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </Button>
              </div>
            </div>
          </Card>
        ))}

        <Card className="bg-slate-900/20 border-slate-800 border-dashed p-6 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-slate-900/40 transition-all">
          <div className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center mb-4 group-hover:border-blue-500/40 group-hover:bg-blue-500/5 transition-all">
            <Plus className="w-6 h-6 text-slate-600 group-hover:text-blue-500" />
          </div>
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] group-hover:text-slate-300">New Campaign Launchpad</h4>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-[#0c0c0e] border-slate-800 p-6">
           <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
             <ShieldCheck className="w-4 h-4 text-emerald-500" />
             Automatic Compliance Rules
           </h3>
           <div className="space-y-3">
              <ComplianceRule title="Temporary Key Expiration" desc="Partner keys automatically revoke after 48h of inactivity" />
              <ComplianceRule title="Creator Burst Protection" desc="Limit individual creator spend to $10/hour" />
              <ComplianceRule title="Prompt Sanitization" desc="Enforced PII redaction on all Partner-Sandbox keys" />
           </div>
        </Card>

        <Card className="bg-[#0c0c0e] border-blue-500/5 border p-6 flex flex-col justify-center">
           <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Estimated ROI (Token Affinity)</div>
           <div className="text-3xl font-bold text-white tracking-tighter mb-2">4.2x <span className="text-sm font-medium text-slate-500 tracking-normal ml-1">Engagement uplift</span></div>
           <p className="text-[10px] text-slate-500 uppercase leading-relaxed max-w-xs">
             Creator-generated AI features increase token utilization by 340% within 14 days of campaign activation.
           </p>
        </Card>
      </div>
    </div>
  );
}

function ComplianceRule({ title, desc }: any) {
  return (
    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
       <div className="text-[10px] font-bold text-slate-200 uppercase tracking-tight mb-0.5">{title}</div>
       <div className="text-[9px] text-slate-500 line-clamp-1">{desc}</div>
    </div>
  );
}
