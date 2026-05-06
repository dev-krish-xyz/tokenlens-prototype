
import React from 'react';
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Wallet, 
  TrendingUp, 
  MoreVertical, 
  Plus,
  Globe,
  ChevronRight,
  ShieldHalf,
  Key
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function TeamsView() {
  const { teams, keys } = useStore();
  const [selectedTeamId, setSelectedTeamId] = React.useState<string | null>(null);

  const selectedTeam = teams.find(t => t.id === selectedTeamId);
  const teamKeys = keys.filter(k => k.teamId === selectedTeamId);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Governance</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Teams & Quotas</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Organization Hierarchy</h1>
          <p className="text-sm text-slate-400">Configure team-based budgets, spending guardrails, and access control</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-9 text-[10px] font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(37,99,235,0.3)]">
          <Plus className="w-3.5 h-3.5" />
          Create Team
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <Card 
            key={team.id} 
            onClick={() => setSelectedTeamId(team.id)}
            className={cn(
              "bg-[#0c0c0e] border-slate-800 p-6 relative group cursor-pointer transition-all",
              selectedTeamId === team.id ? "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.1)]" : "hover:border-slate-700"
            )}
          >
             <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500/20 group-hover:bg-blue-500/5 transition-colors">
                  <Users className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
                </div>
                <Badge variant="outline" className="text-[8px] font-black tracking-tighter bg-blue-500/5 text-blue-400 border-blue-500/20 uppercase">
                  {keys.filter(k => k.teamId === team.id).length} Keys
                </Badge>
             </div>
             
             <h3 className="text-lg font-bold text-white tracking-tight mb-1 group-hover:text-blue-400 transition-colors uppercase">{team.name}</h3>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6">Environment Isolation Enabled</p>

             <div className="space-y-6">
                <div>
                   <div className="flex justify-between items-end mb-2">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Monthly Allocation</span>
                        <span className="text-lg font-bold text-white tabular-nums">${team.budget.toLocaleString()}</span>
                      </div>
                      <div className="text-right">
                         <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest block">Usage</span>
                         <span className="text-xs font-bold text-slate-300">{Math.round((team.spent/team.budget)*100)}%</span>
                      </div>
                   </div>
                   <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full transition-all duration-1000", (team.spent / team.budget) > 0.8 ? "bg-amber-500" : "bg-blue-500")}
                        style={{ width: `${(team.spent / team.budget) * 100}%` }}
                      />
                   </div>
                </div>
             </div>
          </Card>
        ))}
      </div>

      <AnimatePresence>
        {selectedTeam && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <Card className="bg-[#0c0c0e] border-slate-800 p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-blue-500" />
                    Resources for {selectedTeam.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Directly associated virtual infrastructure</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSelectedTeamId(null)} className="text-[10px] font-bold uppercase tracking-widest">
                  Clear Selection
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamKeys.map(key => (
                  <div key={key.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between group hover:border-blue-500/30 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                        <Key className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white uppercase tracking-tight">{key.name}</div>
                        <div className="text-[9px] font-mono text-slate-600 mt-0.5">{key.environment.toUpperCase()} • ${key.currentSpend.toLocaleString()}</div>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[8px] font-black">{key.status.toUpperCase()}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="bg-blue-500/5 border border-blue-500/10 p-6 flex items-start gap-4">
         <div className="p-2.5 bg-blue-500/10 rounded-lg border border-blue-500/20 text-blue-400">
            <ShieldHalf className="w-5 h-5" />
         </div>
         <div className="flex-1">
            <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-1">Workspace Quota Enforcement</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              TokenLens enforces cross-team budget isolation. When a team reaches 90% of its allocation, notifications are triggered to Team Leads. At 100%, non-mission-critical virtual keys are automatically throttled to preserve system stability.
            </p>
         </div>
      </Card>
    </div>
  );
}
