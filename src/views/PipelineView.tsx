
import React from 'react';
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Network, 
  Database, 
  Activity, 
  ShieldAlert,
  Search,
  ArrowRight,
  Globe,
  ChevronRight,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export function PipelineView() {
  const { workspace } = useStore();

  const pipelineSteps = [
    { id: 'gateway', name: 'Identity Gateway', status: 'Active', load: '1.2k req/s', icon: Globe },
    { id: 'governance', name: 'Policy Engine', status: 'Filtering', load: '42 ops/s', icon: ShieldAlert },
    { id: 'analytics', name: 'Stream Processor', status: 'Syncing', load: '14MB/s', icon: Network },
    { id: 'storage', name: 'Operational Vault', status: 'Connected', load: '99.9% Health', icon: Database },
  ];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Infrastructure</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Logging Pipeline</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Data Observability Pipeline</h1>
          <p className="text-sm text-slate-400">Real-time request extraction, PII filtering, and ingestion workers</p>
        </div>
      </header>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-y-1/2 hidden md:block" />
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          {pipelineSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Card key={step.id} className="bg-[#0c0c0e] border-slate-800 p-6 flex flex-col items-center text-center group hover:border-blue-500/40 transition-all">
                 <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-8 h-8 text-blue-500" />
                 </div>
                 <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2">{step.name}</h3>
                 <Badge variant="outline" className="text-[9px] font-bold tracking-widest bg-blue-500/5 text-blue-400 border-blue-500/20 mb-4">{step.status}</Badge>
                 <div className="text-[10px] font-mono text-slate-500">{step.load} throughput</div>
                 
                 {idx < pipelineSteps.length - 1 && (
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 border border-slate-800 text-slate-600">
                       <ArrowRight className="w-3 h-3" />
                    </div>
                 )}
              </Card>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card className="bg-[#0c0c0e] border-slate-800 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Extraction Rules</h3>
              <Filter className="w-3.5 h-3.5 text-slate-600" />
            </div>
            <div className="space-y-3">
               <ExtractionItem title="Prompt Masking" detail="Regex: (PII_IDENTITY)" status="ACTIVE" />
               <ExtractionItem title="Token Counting" detail="Method: CL100K_BASE" status="ACTIVE" />
               <ExtractionItem title="Sentiment Analysis" detail="Provider: INTERNAL_MODEL" status="STANDBY" />
            </div>
         </Card>

         <Card className="bg-[#0c0c0e] border-slate-800 p-6 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">Pipeline Health (24h)</h3>
            <div className="flex-1 flex flex-col justify-center gap-2">
               <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  <span>Ingestion Reliability</span>
                  <span className="text-emerald-400">99.998%</span>
               </div>
               <div className="h-6 w-full flex gap-0.5">
                  {[...Array(60)].map((_, i) => (
                    <div key={i} className="flex-1 bg-emerald-500/40 rounded-full h-full" style={{ opacity: 0.3 + Math.random() * 0.7 }} />
                  ))}
               </div>
               <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-2">
                  <span>Peak Throughput</span>
                  <span className="text-blue-400">12.4 GB / HR</span>
               </div>
            </div>
         </Card>
      </div>
    </div>
  );
}

function ExtractionItem({ title, detail, status }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/50 border border-slate-800">
       <div>
          <div className="text-[10px] font-bold text-slate-200 uppercase tracking-tight">{title}</div>
          <div className="text-[9px] font-mono text-slate-500 mt-0.5">{detail}</div>
       </div>
       <div className={cn(
         "text-[8px] font-bold px-1.5 py-0.5 rounded border tracking-widest",
         status === 'ACTIVE' ? "bg-blue-500/10 text-blue-400 border-blue-500/20" : "bg-slate-800 text-slate-600 border-slate-700"
       )}>
          {status}
       </div>
    </div>
  );
}
