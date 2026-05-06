
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Box, Shield, Zap, Database, ArrowRight, Cpu, TrendingUp, Lock, Network } from 'lucide-react';
import { cn } from '@/lib/utils';

export function RequestFlow() {
  const [activeRequests, setActiveRequests] = useState<{ id: number; color: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const colors = ['bg-blue-500', 'bg-blue-400', 'bg-slate-400', 'bg-indigo-500'];
      const newId = Date.now();
      setActiveRequests(prev => [...prev, { 
        id: newId, 
        color: colors[Math.floor(Math.random() * colors.length)] 
      }].slice(-5));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-around px-12 overflow-hidden">
      {/* Background Pipeline Line */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent -translate-y-1/2" />

      <Node icon={<Box className="w-5 h-5" />} label="Client SDK" sub="Payload Source" />
      
      <div className="flex flex-col gap-8">
        <Node 
          icon={<Shield className="w-5 h-5 text-blue-400" />} 
          label="Budget Engine" 
          sub="Quota Check"
          highlight 
        />
        <Node 
          icon={<Lock className="w-5 h-5 text-emerald-400" />} 
          label="Governance" 
          sub="Policy Masking"
          highlight 
        />
      </div>

      <Node 
        icon={<TrendingUp className="w-6 h-6 text-indigo-400" />} 
        label="Routing Layer" 
        sub="Model Selection"
        highlight 
      />
      
      <div className="flex flex-col gap-4">
        <Node icon={<Cpu className="w-4 h-4" />} label="GPT-4o" sub="OpenAI" color="text-slate-400" small />
        <Node icon={<Cpu className="w-4 h-4" />} label="Claude 3.5" sub="Anthropic" color="text-slate-400" small />
      </div>

      <div className="flex flex-col gap-6">
        <Node 
          icon={<Network className="w-5 h-5 text-indigo-400" />} 
          label="Observability" 
          sub="Pipeline Ingest"
          highlight 
        />
        <Node 
          icon={<Database className="w-5 h-5 text-purple-400" />} 
          label="Context Vault" 
          sub="Caching Layer"
          highlight 
        />
      </div>

      {/* Animated Flow Particles */}
      <AnimatePresence>
        {activeRequests.map((req) => (
          <motion.div
            key={req.id}
            initial={{ left: '10%', y: 0, opacity: 0, scale: 0 }}
            animate={[
              { left: '40%', opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
              { left: '75%', y: (req.id % 3 - 1) * 70, transition: { duration: 1, ease: "easeInOut", delay: 0.6 } },
              { opacity: 0, scale: 0, transition: { duration: 0.4, delay: 1.6 } }
            ]}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => setActiveRequests(prev => prev.filter(r => r.id !== req.id))}
            className={cn("absolute w-1.5 h-1.5 rounded-full z-10 shadow-[0_0_12px_rgba(59,130,246,0.6)]", req.color)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

function Node({ icon, label, sub, highlight, color, small }: { icon: React.ReactNode; label: string; sub: string; highlight?: boolean; color?: string; small?: boolean }) {
  return (
    <div className={cn(
      "flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-950/40 border backdrop-blur-md transition-all z-20",
      highlight ? "border-blue-500/40 shadow-[0_0_25px_rgba(59,130,246,0.15)] ring-1 ring-blue-500/20" : "border-slate-800",
      color,
      small && "p-2 group hover:border-slate-700 hover:bg-slate-900/50"
    )}>
      <div className={cn(
        "p-2 rounded-lg bg-slate-900/50 border border-slate-800 transition-colors", 
        highlight && "bg-blue-600/10 border-blue-500/30 text-blue-400",
        small && "p-1.5"
      )}>
        {icon}
      </div>
      {!small && (
        <div className="text-center">
          <div className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">{label}</div>
          <div className="text-[9px] text-slate-500 font-bold tracking-[0.1em] uppercase mt-0.5">{sub}</div>
        </div>
      )}
      {small && (
        <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{label}</div>
      )}
    </div>
  );
}
