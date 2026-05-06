
import React from 'react';
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Cpu, 
  Zap, 
  Activity, 
  ArrowRightLeft, 
  Server, 
  ShieldCheck,
  ChevronRight,
  Globe,
  Settings2
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function RoutingView() {
  const { workspace } = useStore();

  const providers = [
    { name: 'OpenAI', status: 'Optimal', latency: '42ms', load: '65%', models: ['GPT-4o', 'GPT-3.5-Turbo'] },
    { name: 'Anthropic', status: 'Optimal', latency: '68ms', load: '22%', models: ['Claude 3.5 Sonnet', 'Claude 3 Opus'] },
    { name: 'Google', status: 'Healthy', latency: '35ms', load: '13%', models: ['Gemini 1.5 Pro', 'Gemini 1.5 Flash'] },
  ];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Infrastructure</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Provider Routing</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Traffic Control Layer</h1>
          <p className="text-sm text-slate-400">Manage global model routing, failover logic, and load balancing policies</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-slate-800 text-slate-400 gap-2 h-9 text-[10px] font-bold uppercase tracking-widest">
            <Settings2 className="w-3.5 h-3.5" />
            Routing Rules
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 h-9 text-[10px] font-bold uppercase tracking-widest">
            Add Provider
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {providers.map((p) => (
          <Card key={p.name} className="bg-[#0c0c0e] border-slate-800 p-6 relative overflow-hidden group hover:border-blue-500/30 transition-all">
             <div className="flex justify-between items-start mb-6">
               <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:border-blue-500/20 group-hover:bg-blue-500/5 transition-colors">
                  <Cpu className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
               </div>
               <Badge className="bg-emerald-500/5 text-emerald-400 border-emerald-500/20 text-[9px] font-bold tracking-widest uppercase">
                  {p.status}
               </Badge>
             </div>
             <div>
               <h3 className="text-lg font-bold text-white tracking-tight mb-4">{p.name}</h3>
               <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <span>Active Load</span>
                    <span className="text-slate-300">{p.load}</span>
                  </div>
                  <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-500" 
                      initial={{ width: 0 }}
                      animate={{ width: p.load }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <div className="flex justify-between pt-2">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Latency</span>
                      <span className="text-xs font-bold text-emerald-400">{p.latency}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Models</span>
                      <span className="text-xs font-bold text-slate-300">{p.models.length} Ready</span>
                    </div>
                  </div>
               </div>
             </div>
          </Card>
        ))}
      </div>

      <Card className="bg-[#0c0c0e] border-slate-800 p-8 rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none">
          <ArrowRightLeft className="w-64 h-64 text-blue-500" />
        </div>
        <div className="max-w-2xl">
          <h3 className="text-lg font-bold text-white mb-2">Automated Failover Engine</h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-6">
            TokenLens monitoring agents automatically detect provider timeouts and high latency. Traffic is instantly routed to secondary providers based on cost and performance affinity.
          </p>
          <div className="flex flex-col gap-4">
             <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <div className="flex-1">
                   <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Primary Route (Default)</div>
                   <div className="text-sm font-bold text-slate-200">OpenAI USA-EAST-1 {"->"} GPT-4o-Latest</div>
                </div>
                <Badge variant="outline" className="border-blue-500/20 text-blue-400 text-[9px]">ACTIVE</Badge>
             </div>
             <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-800 dashed">
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <div className="flex-1">
                   <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Failover Secondary (300ms Timeout)</div>
                   <div className="text-sm font-bold text-slate-400">Anthropic AWS-EAST-1 {"->"} Claude 3.5 Sonnet</div>
                </div>
                <Badge variant="outline" className="border-slate-800 text-slate-600 text-[9px]">STANDBY</Badge>
             </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

import { motion } from 'motion/react';
