
import * as React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Copy, 
  Shield, 
  Cpu, 
  Clock, 
  Lock,
  ChevronRight,
  FolderTree,
  Key as KeyIcon,
  Circle,
  ToggleLeft,
  ToggleRight,
  ZapOff,
  ShieldCheck,
  Activity,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function GovernanceView() {
  const { keys, teams, role, togglePolicy, workspace, requests } = useStore();
  const [selectedKeyId, setSelectedKeyId] = React.useState<string | null>(null);

  const selectedKey = keys.find(k => k.id === selectedKeyId);
  const filteredKeys = keys.filter(k => k.environment === workspace);

  return (
    <div className="space-y-6">
       <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Governance Control</h1>
          <p className="text-sm text-slate-400">Manage virtual keys, team environments, and spending guardrails</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all h-9 px-4 text-xs font-semibold uppercase tracking-wider">
          <Plus className="w-3.5 h-3.5" />
          Provision New Key
        </Button>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Workspace Hierarchy Explorer */}
        <Card className="col-span-12 lg:col-span-3 bg-[#0c0c0e] border-slate-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-800/60 bg-slate-900/20">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <FolderTree className="w-3 h-3 text-blue-500" />
              Hierarchy
            </h3>
          </div>
          <div className="p-2">
            <div className="space-y-1">
              <HierarchyItem label="BLACKBOX" level={0} icon={<Shield className="w-3 h-3 text-blue-400" />} />
              {teams.map((team) => (
                <div key={team.id}>
                  <HierarchyItem label={team.name} level={1} icon={<Circle className="w-3 h-3 fill-slate-700 stroke-slate-500" />} />
                  {keys.filter(k => k.teamId === team.id).map(kItem => (
                     <HierarchyItem 
                      key={kItem.id} 
                      label={kItem.name} 
                      level={2} 
                      icon={<KeyIcon className="w-3 h-3 text-slate-500" />} 
                      active={kItem.status === 'active'}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Virtual Key Management Table */}
        <Card className="col-span-12 lg:col-span-9 bg-[#0c0c0e] border-slate-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-tight">Active Virtual Keys</h3>
              <p className="text-xs text-slate-500 mt-1">Virtual endpoints enforcing team policies at the gateway</p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                placeholder="Search keys, environments, ID..." 
                className="bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500 w-full md:w-80 transition-all focus:border-slate-700"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-900/40">
                <TableRow className="hover:bg-transparent border-slate-800">
                  <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-3 pl-6">Identity</TableHead>
                  <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-3">Environment</TableHead>
                  <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-3">Usage</TableHead>
                  <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-3 text-center">Status</TableHead>
                  <TableHead className="text-right py-3 pr-6"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredKeys.map((key) => (
                  <TableRow 
                    key={key.id} 
                    className={cn(
                      "border-b border-slate-800/40 hover:bg-slate-900/20 group transition-colors cursor-pointer",
                      selectedKeyId === key.id && "bg-blue-500/5 border-blue-500/30"
                    )}
                    onClick={() => setSelectedKeyId(key.id)}
                  >
                    <TableCell className="pl-6">
                      <div className="flex flex-col gap-1 py-1">
                        <span className="text-sm font-bold text-slate-200">{key.name}</span>
                        <div className="flex items-center gap-2">
                          <code className="text-[10px] text-slate-500 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800/50">
                            {key.key}
                          </code>
                          <button className="text-slate-600 hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100 p-1">
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(
                        "text-[9px] font-bold uppercase py-0.5 px-2 rounded-md tracking-wider border",
                        key.environment === 'production' ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" :
                        key.environment === 'staging' ? "border-blue-500/20 text-blue-400 bg-blue-500/5" :
                        "border-amber-500/20 text-amber-400 bg-amber-500/5"
                      )}>
                        {key.environment}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1.5 w-40">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight">
                          <span className="text-slate-300">${key.currentSpend.toLocaleString()}</span>
                          <span className="text-slate-600">Limit: ${key.monthlyBudget.toLocaleString()}</span>
                        </div>
                        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full transition-all duration-500",
                              (key.currentSpend / key.monthlyBudget) > 0.8 ? "bg-amber-500" : "bg-blue-500"
                            )} 
                            style={{ width: `${(key.currentSpend / key.monthlyBudget) * 100}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full", 
                          key.status === 'active' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-slate-600"
                        )} />
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-widest", 
                          key.status === 'active' ? "text-emerald-400" : "text-slate-500"
                        )}>
                          {key.status}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white hover:bg-slate-800 transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      {/* Policy Management Panel (Conditional Side Panel) */}
      {selectedKey && (
        <Card className="bg-[#0c0c0e] border-blue-500/30 rounded-xl overflow-hidden shadow-2xl animate-in slide-in-from-right duration-300">
          <div className="p-6 border-b border-slate-800/60 flex items-center justify-between bg-blue-500/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  <span>BLACKBOX</span>
                  <ChevronRight className="w-2.5 h-2.5" />
                  <span>{teams.find(t => t.id === selectedKey.teamId)?.name}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <KeyIcon className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-tight">Key Configuration: {selectedKey.name}</h3>
              </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-slate-500 hover:text-white"
              onClick={() => setSelectedKeyId(null)}
            >
              Close Panel
            </Button>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <PolicyControl 
              icon={<ZapOff className="w-5 h-5" />} 
              label="Kill Switch" 
              description="Instantly drop all incoming requests for this specific gateway." 
              active={selectedKey.policies.killSwitch}
              onToggle={() => togglePolicy(selectedKey.id, 'killSwitch')}
              danger
            />
            <PolicyControl 
              icon={<ShieldCheck className="w-5 h-5" />} 
              label="PII Security Guard" 
              description="Mask sensitive data and PII before it reaches the model provider." 
              active={selectedKey.policies.securityGuard}
              onToggle={() => togglePolicy(selectedKey.id, 'securityGuard')}
            />
            <PolicyControl 
              icon={<Activity className="w-5 h-5" />} 
              label="Aggressive Throttling" 
              description="Limit bursts to 5 req/s to prevent budget exhaustion spikes." 
              active={selectedKey.policies.rateLimit < 100}
              onToggle={() => togglePolicy(selectedKey.id, 'rateLimit')}
            />
          </div>

          {/* Key-Specific Live Trace */}
          <div className="px-8 pb-8">
            <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
               <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Isolated Key Trace</span>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-mono text-emerald-400">MONITORING</span>
                  </div>
               </div>
               <div className="p-4 space-y-2 max-h-[120px] overflow-y-auto font-mono text-[10px]">
                  {requests.filter(r => r.keyId === selectedKey.id).slice(0, 5).map(r => (
                    <div key={r.id} className="flex justify-between text-slate-400 hover:text-white transition-colors">
                       <span className="text-blue-400">[{new Date(r.timestamp).toLocaleTimeString([], { hour12: false })}]</span>
                       <span>{r.model}</span>
                       <span className="text-slate-600 truncate max-w-[100px]">{r.id}</span>
                       <span className="text-emerald-400 font-bold">${r.cost.toFixed(4)}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
          <div className="px-8 pb-8 flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-4">
               <span>Last Verified: {new Date().toLocaleTimeString()}</span>
               <div className="w-1 h-1 rounded-full bg-slate-700" />
               <span>Policy ID: p_0x{selectedKey.id.split('-')[1]}</span>
            </div>
            <Badge variant="outline" className="bg-emerald-500/5 text-emerald-400 border-emerald-500/20">
               State Synced Across Gateways
            </Badge>
          </div>
        </Card>
      )}

      {/* Security Context Info */}
      <div className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-5 shadow-inner">
        <div className="p-2.5 bg-blue-500/10 rounded-lg border border-blue-500/20">
          <Lock className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wider">Access Governance Active</h4>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-3xl">
            As an <strong className="text-blue-400">{role}</strong>, you have specific permissions to {role === 'ADMIN' ? 'modify all keys and limits' : 'view and manage allocated team resources'}. Virtual keys enforce environment isolation and model restrictions at the gateway level.
          </p>
        </div>
      </div>
    </div>
  );
}

function HierarchyItem({ label, level, icon, active }: { label: string; level: number; icon: React.ReactNode; active?: boolean; key?: string }) {
  return (
    <div 
      className={cn(
        "flex items-center gap-2 py-1.5 px-3 rounded-md text-xs cursor-pointer transition-colors group",
        level === 0 ? "text-white font-bold" : "text-slate-400 hover:text-white hover:bg-slate-900"
      )}
      style={{ marginLeft: `${level * 12}px` }}
    >
      <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-slate-400" />
      {icon}
      <span className={cn(active === false && "opacity-50 line-through")}>{label}</span>
      {active && <span className="ml-auto w-1 h-1 rounded-full bg-emerald-500" />}
    </div>
  );
}

function PolicyControl({ icon, label, description, active, onToggle, danger }: { icon: any; label: string; description: string; active: boolean; onToggle: () => void; danger?: boolean }) {
  return (
    <div className={cn(
      "p-5 rounded-xl border transition-all flex flex-col gap-4 relative overflow-hidden group",
      active 
        ? (danger ? "border-rose-500/40 bg-rose-500/5" : "border-blue-500/40 bg-blue-500/5") 
        : "border-slate-800 bg-slate-900/20 hover:border-slate-700"
    )}>
      <div className="flex justify-between items-start">
        <div className={cn(
          "p-2.5 rounded-lg border",
          active 
            ? (danger ? "bg-rose-500/10 border-rose-500/20 text-rose-400" : "bg-blue-500/10 border-blue-500/20 text-blue-400")
            : "bg-slate-900 border-slate-800 text-slate-500"
        )}>
          {icon}
        </div>
        <button onClick={onToggle} className="transition-transform active:scale-95">
          {active ? (
            <ToggleRight className={cn("w-8 h-8", danger ? "text-rose-400" : "text-blue-400")} />
          ) : (
            <ToggleLeft className="w-8 h-8 text-slate-700" />
          )}
        </button>
      </div>
      <div>
        <h4 className={cn("text-sm font-bold uppercase tracking-tight mb-1", active ? "text-white" : "text-slate-400")}>{label}</h4>
        <p className="text-[10px] text-slate-500 leading-normal font-medium">{description}</p>
      </div>
      {active && (
        <div className={cn(
          "absolute bottom-0 left-0 h-[3px] w-full",
          danger ? "bg-rose-500" : "bg-blue-500"
        )} />
      )}
    </div>
  );
}
