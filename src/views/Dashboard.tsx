
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Activity, DollarSign, Zap, ShieldCheck, Wallet, Globe, ChevronRight, Settings, Users } from 'lucide-react';
import { RequestFlow } from '../components/RequestFlow';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { generateRequest } from '../lib/mock-data';

export function DashboardView() {
  const { teams, workspace, requests, addRequest, keys, role } = useStore();
  
  const filteredRequests = requests.filter(r => r.environment === workspace);
  const totalSpent = teams.reduce((acc, team) => acc + team.spent, 0);

  const handleTestRequest = () => {
    const workspaceKeys = keys.filter(k => k.environment === workspace);
    const randomKey = workspaceKeys[Math.floor(Math.random() * workspaceKeys.length)] || keys[0];
    
    const newReq = generateRequest({ 
      environment: workspace,
      keyId: randomKey.id,
      teamId: randomKey.teamId
    });
    addRequest(newReq);
  };

  return (
    <div className="space-y-6">
      {/* Workspace Ownership & Context */}
      <header className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
          <Globe className="w-64 h-64 text-blue-500" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-2">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3 text-blue-500" /> BLACKBOX_ORG</span>
              <ChevronRight className="w-2.5 h-2.5" />
              <span className="text-blue-400">{workspace}</span>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">AI Infrastructure Control</h1>
            <p className="text-slate-400 mt-1 max-w-md text-sm leading-relaxed">
              Global gateway for model governance, multi-provider routing, and cross-team budget isolation.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
             <div className="px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl backdrop-blur-sm">
                <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-1">Provisioned Capacity</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-white tracking-tight">3.1M</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">req/day</span>
                </div>
             </div>
             <div className="px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl backdrop-blur-sm">
                <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-1">Failover Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Optimal</span>
                </div>
             </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Col: Architecture & Routing */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <Card className="bg-[#0c0c0e]/50 border-slate-800 p-6 relative overflow-hidden flex flex-col min-h-[480px]">
            <div className="flex justify-between items-start mb-8">
               <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Request Lifecycle Simulator</h3>
                  <p className="text-[10px] text-slate-600 mt-1 uppercase">Infrastructure trace: App to Pipeline</p>
               </div>
               <Button 
                onClick={handleTestRequest}
                className="bg-blue-600 hover:bg-blue-700 text-white h-8 text-[10px] font-bold uppercase tracking-widest px-4 shadow-[0_0_15px_rgba(37,99,235,0.3)]"
               >
                 <Activity className="w-3.5 h-3.5 mr-2" />
                 Inject Virtual Trace
               </Button>
            </div>
            
            <div className="flex-1 flex items-center justify-center">
              <RequestFlow />
            </div>

            <div className="grid grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-800/60">
               <ArchStat label="Budget Gate" value="ENFORCING" icon={<Wallet className="w-3 h-3" />} color="text-emerald-400" />
               <ArchStat label="Policy Layer" value="MASKING" icon={<ShieldCheck className="w-3 h-3" />} color="text-blue-400" />
               <ArchStat label="Routing" value="DYNAMIC" icon={<Zap className="w-3 h-3" />} color="text-amber-400" />
               <ArchStat label="Pipeline" value="1.2k req/s" icon={<Activity className="w-3 h-3" />} color="text-indigo-400" />
            </div>
          </Card>

          {role === 'FINANCE' ? (
            <Card className="bg-[#0c0c0e] border-slate-800 p-6">
               <div className="flex justify-between items-start mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Yield Optimization Engine</h3>
                <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[9px] font-bold tracking-widest">SYNCED</Badge>
               </div>
               <div className="grid grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">MTD Burn</div>
                    <div className="text-2xl font-bold text-white tabular-nums">${totalSpent.toLocaleString()}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Saving (Cached)</div>
                    <div className="text-2xl font-bold text-emerald-400 tabular-nums">+$4,210</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Predicted Surplus</div>
                    <div className="text-2xl font-bold text-blue-400 tabular-nums">$12,800</div>
                  </div>
               </div>
            </Card>
          ) : (
             <div className="grid grid-cols-2 gap-6">
               <Card className="bg-[#0c0c0e] border-slate-800 p-6 flex items-center justify-between group hover:border-slate-700 cursor-pointer transition-all">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Primary Route</h4>
                    <div className="text-sm font-bold text-slate-200">OpenAI (USA_EAST) {"->"} GPT-4o</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-blue-500" />
               </Card>
               <Card className="bg-[#0c0c0e] border-slate-800 p-6 flex items-center justify-between group hover:border-slate-700 cursor-pointer transition-all">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Secondary (Failover)</h4>
                    <div className="text-sm font-bold text-slate-200">Anthropic {"->"} Claude 3.5</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-blue-500" />
               </Card>
             </div>
          )}
        </div>

        {/* Right Col: Hierarchy & Governance */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <Card className="bg-[#0c0c0e] border-slate-800 p-6">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Team Hierarchy</h3>
                <Users className="w-3.5 h-3.5 text-slate-600" />
             </div>
             <div className="space-y-1">
                {teams.map(team => (
                  <TeamEntry key={team.id} team={team} workspace={workspace} keys={keys} />
                ))}
             </div>
             <Button variant="ghost" className="w-full mt-4 h-9 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors">
                Manage Organization Hierarchy
             </Button>
          </Card>

          <Card className="bg-slate-950 border-slate-800 p-6 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <ShieldCheck className="w-20 h-20 text-blue-500" />
             </div>
             <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Governance Snapshot</h3>
             <div className="space-y-4 relative z-10">
                <GovernanceTile label="Active Filters" value="24" status="ENFORCED" />
                <GovernanceTile label="Sanitized Fields" value="842" status="ACTIVE" />
                <GovernanceTile label="Blocked Payloads" value="12" status="HEALTHY" />
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ArchStat({ label, value, icon, color }: any) {
  return (
    <div className="flex flex-col gap-1.5">
       <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
          {icon}
          {label}
       </div>
       <div className={cn("text-xs font-bold tabular-nums", color)}>{value}</div>
    </div>
  );
}

function TeamEntry({ team, workspace, keys }: any) {
  const teamKeys = keys.filter((k: any) => k.teamId === team.id && k.environment === workspace);
  const percent = Math.round((team.spent / team.budget) * 100);

  return (
    <div className="p-3 rounded-xl hover:bg-white/[0.02] border border-transparent hover:border-slate-800 transition-all cursor-pointer group">
       <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs font-bold text-slate-200 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{team.name}</div>
            <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-0.5">{teamKeys.length} PROXIED KEYS</div>
          </div>
          <div className="text-right">
             <div className="text-xs font-bold text-white tabular-nums">${team.spent.toLocaleString()}</div>
             <div className={cn("text-[9px] font-bold uppercase", percent > 80 ? "text-rose-400" : "text-emerald-400")}>{percent}%</div>
          </div>
       </div>
       <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
          <div 
            className={cn("h-full transition-all duration-1000", percent > 80 ? "bg-rose-500/60" : "bg-blue-500/60")} 
            style={{ width: `${percent}%` }}
          />
       </div>
    </div>
  );
}

function GovernanceTile({ label, value, status }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-slate-800/50">
       <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">{label}</div>
          <div className="text-sm font-bold text-white tabular-nums">{value}</div>
       </div>
       <div className="text-[8px] font-black tracking-tighter px-1.5 py-0.5 rounded border border-blue-500/20 bg-blue-500/5 text-blue-400">
          {status}
       </div>
    </div>
  );
}

function StatCard({ title, value, unit, trend, trendType, icon }: any) {
  return (
    <Card className="bg-[#0c0c0e] border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 group-hover:border-blue-500/50 group-hover:bg-blue-500/5 transition-all">
          {icon && <div className="text-slate-400 group-hover:text-blue-400">{icon}</div>}
        </div>
        <div className={cn(
          "text-[11px] font-bold flex items-center gap-1.5 px-2 py-0.5 rounded-full",
          trendType === 'positive' ? "text-emerald-400 bg-emerald-500/10" : 
          trendType === 'negative' ? "text-rose-400 bg-rose-500/10" : 
          "text-slate-400 bg-slate-800"
        )}>
          {trendType === 'positive' ? <TrendingUp className="w-3 h-3" /> : trendType === 'negative' ? <TrendingDown className="w-3 h-3" /> : null}
          {trend}
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-2xl font-bold tracking-tight text-white">{value}</span>
        {unit && <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{unit}</span>}
      </div>
      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] mt-1 italic">
        {title}
      </div>
    </Card>
  );
}
