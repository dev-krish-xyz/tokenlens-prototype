
import { useStore } from '../store/useStore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Filter, Terminal, Copy, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LogsView() {
  const { requests, workspace } = useStore();
  const filteredRequests = requests.filter(r => r.environment === workspace);

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Live Request Pipeline</h1>
          <p className="text-sm text-slate-400">High-fidelity traceability across all provisioned gateways</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
           <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input 
              placeholder="Filter by trace ID, model, or metadata..." 
              className="bg-[#0c0c0e] border-slate-800 w-full md:w-80 pl-10 text-xs h-10 rounded-lg focus:ring-blue-500 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#0c0c0e] border border-slate-800 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:border-slate-700 transition-all h-10">
            <Filter className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>
      </header>

      <Card className="bg-[#0c0c0e] border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
          <Table>
            <TableHeader className="bg-slate-900/40 sticky top-0 z-20 backdrop-blur-md">
              <TableRow className="hover:bg-transparent border-slate-800">
                <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-4 pl-6">Trace & Timestamp</TableHead>
                <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-4">Identity</TableHead>
                <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-4">Resource Layer</TableHead>
                <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-4 text-center">Performance</TableHead>
                <TableHead className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.1em] py-4 text-right pr-6">Consumption</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((req) => (
                <TableRow key={req.id} className="border-b border-slate-800/40 hover:bg-white/[0.02] group transition-colors">
                  <TableCell className="py-4 pl-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        {req.status === 'success' ? (
                          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        ) : req.status === 'filtered' ? (
                           <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                        ) : (
                           <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                        )}
                        {req.status === 'success' && <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-50" />}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 font-mono">
                          {new Date(req.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 2 })}
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] font-mono text-slate-600 truncate max-w-[80px]">{req.id}</span>
                          <button className="text-slate-700 hover:text-white transition-opacity opacity-0 group-hover:opacity-100 p-0.5" onClick={() => navigator.clipboard.writeText(req.id)}>
                            <Copy className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-200">{req.model}</span>
                      {req.optimizationTip ? (
                        <span className={cn(
                          "text-[9px] font-bold uppercase tracking-tight mt-0.5",
                          req.status === 'error' ? "text-rose-400" : "text-amber-400"
                        )}>{req.optimizationTip}</span>
                      ) : (
                        <div className="flex items-center gap-1.5 mt-0.5">
                           <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{req.provider}</span>
                           <span className="text-slate-800">•</span>
                           <span className={cn(
                             "text-[9px] font-bold uppercase tracking-tight",
                             req.environment === 'production' ? "text-emerald-500/70" : "text-blue-500/70"
                           )}>{req.environment}</span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-bold">L1</div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-200 transition-colors">US-East-1 Edge</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full transition-all duration-300",
                            req.latency > 1500 ? "bg-rose-500" : req.latency > 800 ? "bg-amber-500" : "bg-blue-500"
                          )} 
                          style={{ width: `${Math.min(100, (req.latency / 2000) * 100)}%` }}
                        />
                      </div>
                      <span className={cn(
                        "text-[10px] font-mono font-bold",
                        req.latency > 1500 ? "text-rose-400" : req.latency > 800 ? "text-amber-400" : "text-slate-500"
                      )}>{req.latency}ms</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex flex-col items-end gap-0.5">
                      <span className="text-[11px] font-bold text-emerald-400 tabular-nums">${req.cost.toFixed(4)}</span>
                      <span className="text-[9px] font-mono text-slate-600 font-medium">{req.tokens.input + req.tokens.output} TKN</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
      
      <div className="px-6 py-4 bg-[#0c0c0e] border border-slate-800 rounded-xl flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Stream: Connected
          </div>
          <span className="mx-2 text-slate-800">|</span>
          <span>Showing {filteredRequests.length} Requests / S ({workspace})</span>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-1.5 text-[10px] font-bold border border-slate-800 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition-all uppercase tracking-widest">Previous</button>
          <button className="px-4 py-1.5 text-[10px] font-bold border border-slate-800 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition-all uppercase tracking-widest">Next Page</button>
        </div>
      </div>
    </div>
  );
}
