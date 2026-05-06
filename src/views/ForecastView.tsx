
import React from 'react';
import { useStore } from '../store/useStore';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  BrainCircuit, 
  AlertCircle, 
  Globe,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

export function ForecastView() {
  const forecastData = [
    { date: 'May 1', actual: 400, forecast: 400 },
    { date: 'May 5', actual: 480, forecast: 500 },
    { date: 'May 10', actual: 610, forecast: 620 },
    { date: 'May 15', forecast: 750 },
    { date: 'May 20', forecast: 890 },
    { date: 'May 25', forecast: 1100 },
    { date: 'May 30', forecast: 1400 },
  ];

  const wasteData = [
    { category: 'System Instruction Bloat', value: 12 },
    { category: 'Uncached Repetitive Prompts', value: 24 },
    { category: 'High Temperature Retries', value: 8 },
    { category: 'Unstructured Output Waste', value: 15 },
  ];

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
            <Globe className="w-3 h-3 text-blue-500" />
            <span>Observability</span>
            <ChevronRight className="w-2.5 h-2.5" />
            <span className="text-blue-400">Burn Forecast</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Intelligence & Forecasting</h1>
          <p className="text-sm text-slate-400">Burn forecasting, prompt waste detection, and optimization engine</p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 lg:col-span-8 bg-[#0c0c0e] border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="p-6 border-b border-slate-800/60 flex items-center justify-between bg-slate-900/20">
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Burn Forecast</h3>
              <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-tighter">Rolling 30-Day Projection</p>
            </div>
            <Badge className="bg-emerald-500/10 text-emerald-400 text-[10px] border-emerald-500/20 flex items-center gap-1.5 px-2 py-1 rounded-md">
              <TrendingUp className="w-3 h-3" />
              +42% Growth YoY
            </Badge>
          </div>
          <CardContent className="h-[350px] p-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData}>
                 <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0c0c0e', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={3} fill="url(#colorActual)" animationDuration={2000} />
                <Area type="monotone" dataKey="forecast" stroke="#64748b" strokeWidth={2} fill="url(#colorForecast)" strokeDasharray="5 5" animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-4 bg-[#0c0c0e] border-slate-800 rounded-xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <BrainCircuit className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-tight">Intelligence Layer</h3>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-0.5">Efficiency Detection</p>
            </div>
          </div>
          <div className="space-y-6">
            {wasteData.map(item => (
              <div key={item.category} className="group">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest mb-2">
                  <span className="text-slate-400">{item.category}</span>
                  <span className="text-white tabular-nums">{item.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                  <div className="h-full bg-purple-500" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

       <Card className="bg-[#0c0c0e] border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="p-6 border-b border-slate-800/60 bg-rose-500/5">
            <h3 className="text-sm font-bold text-rose-400 uppercase tracking-tight flex items-center gap-2">
              <AlertCircle className="w-4 h-4 animate-pulse" />
              Anomaly Detection
            </h3>
          </div>
          <div className="divide-y divide-slate-800/60">
             <AnomalyItem title="Prompt Injection Pattern" detail="Key: tk_creator_xy...z1" severity="HIGH" />
             <AnomalyItem title="Rapid Spend Escalation" detail="Search Team dev environment" severity="MEDIUM" />
          </div>
       </Card>
    </div>
  );
}

function AnomalyItem({ title, detail, severity }: any) {
  return (
    <div className="p-5 flex justify-between items-center hover:bg-white/[0.02] cursor-pointer group transition-all">
       <div>
          <div className="text-xs font-bold text-slate-200 group-hover:text-white">{title}</div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">{detail}</div>
       </div>
       <Badge className={cn(
         "text-[8px] font-bold tracking-widest px-2 py-0.5 rounded border",
         severity === 'HIGH' ? "text-rose-400 border-rose-500/20 bg-rose-500/5" : "text-amber-400 border-amber-500/20 bg-amber-500/5"
       )}>{severity}</Badge>
    </div>
  );
}
