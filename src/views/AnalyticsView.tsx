
import React from 'react';
import { useStore } from '../store/useStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  Users, 
  Zap,
  Globe,
  ChevronRight
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';

export function AnalyticsView() {
  const chartData = [
    { name: 'GPT-4o', latency: 420, cost: 0.012 },
    { name: 'Claude 3.5', latency: 310, cost: 0.015 },
    { name: 'Gemini 1.5', latency: 580, cost: 0.008 },
    { name: 'Llama 3', latency: 290, cost: 0.004 },
  ];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Observability</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Model Performance Analytics</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Intelligence & Efficiency</h1>
          <p className="text-sm text-slate-400">Comparing provider latency, cost-efficiency, and output quality across workspace</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <MetricCard label="Weighted Avg Latency" value="482ms" trend="-12%" icon={<Zap className="w-4 h-4" />} />
         <MetricCard label="Token Utility Score" value="0.94" trend="+4%" icon={<Target className="w-4 h-4" />} />
         <MetricCard label="Caching Save Rate" value="28.4%" trend="+2%" icon={<TrendingUp className="w-4 h-4" />} />
      </div>

      <Card className="bg-[#0c0c0e] border-slate-800 p-8">
        <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-8">Provider Latency Comparison (ms)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                contentStyle={{ backgroundColor: '#0c0c0e', border: '1px solid #1e293b', borderRadius: '8px' }}
              />
              <Bar dataKey="latency" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function MetricCard({ label, value, trend, icon }: any) {
  return (
    <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 flex items-center justify-between">
       <div>
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{label}</div>
          <div className="text-2xl font-bold text-white tabular-nums">{value}</div>
          <div className={cn("text-[9px] font-bold mt-1", trend.startsWith('+') ? "text-emerald-400" : "text-rose-400")}>{trend} from LW</div>
       </div>
       <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-blue-400">
          {icon}
       </div>
    </div>
  );
}
