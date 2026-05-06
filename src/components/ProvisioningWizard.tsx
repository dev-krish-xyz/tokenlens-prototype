
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { 
  Building2, 
  Cpu, 
  Users, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Network,
  Lock,
  Globe,
  Key,
  Wallet
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function ProvisioningWizard() {
  const { provisioningStep, setProvisioningStep, completeOnboarding } = useStore();
  
  const steps = [
    { id: 'workspace', title: 'Identity', icon: Building2 },
    { id: 'providers', title: 'Providers', icon: Cpu },
    { id: 'teams', title: 'Hierarchy', icon: Users },
    { id: 'environments', title: 'Isolation', icon: Globe },
    { id: 'budgets', title: 'Financials', icon: Wallet },
    { id: 'keys', title: 'Virtual Keys', icon: Key },
    { id: 'policies', title: 'Guardrails', icon: Lock },
    { id: 'activation', title: 'Deploy', icon: Network },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === provisioningStep);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center p-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      
      <div className="w-full max-w-4xl relative">
        {/* Step Indicator */}
        <div className="flex justify-between mb-12 relative px-4">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-900 -translate-y-1/2 z-0" />
          <motion.div 
            className="absolute top-1/2 left-0 h-[2px] bg-blue-500 -translate-y-1/2 z-0"
            initial={{ width: '0%' }}
            animate={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          />
          
          {steps.map((step, idx) => {
            const isActive = idx === currentStepIndex;
            const isCompleted = idx < currentStepIndex;
            const Icon = step.icon;
            
            return (
              <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
                <motion.div 
                  className={cn(
                    "w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-colors duration-500",
                    isActive ? "bg-blue-600 border-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.4)]" : 
                    isCompleted ? "bg-slate-900 border-blue-500 text-blue-400" : "bg-slate-950 border-slate-800 text-slate-700"
                  )}
                  animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                  transition={{ repeat: isActive ? Infinity : 0, duration: 2 }}
                >
                  {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                </motion.div>
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-widest transition-colors duration-500",
                  isActive ? "text-white" : "text-slate-600"
                )}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {provisioningStep === 'workspace' && (
            <StepContent 
              key="workspace"
              title="Establish Workspace Control Plane"
              description="Define the root authority for your AI organization. Workspaces act as isolated silos for teams, billing, and models."
              onNext={() => setProvisioningStep('providers')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                 <FeatureItem icon={<Globe className="w-4 h-4" />} title="Region" detail="Global / Asia-Southeast" />
                 <FeatureItem icon={<Lock className="w-4 h-4" />} title="Security" detail="Zero-Trust Proxy" />
              </div>
            </StepContent>
          )}

          {provisioningStep === 'providers' && (
            <StepContent 
              key="providers"
              title="Connect AI Infrastructure"
              description="TokenLens sits in front of your providers. We aggregate OpenAI, Anthropic, and Gemini into a single unified stream."
              onNext={() => setProvisioningStep('teams')}
            >
              <div className="space-y-3 mt-6">
                 <ProviderToggle name="OpenAI" status="READY" delay={0.1} />
                 <ProviderToggle name="Anthropic" status="READY" delay={0.2} />
                 <ProviderToggle name="Gemini" status="READY" delay={0.3} />
              </div>
            </StepContent>
          )}

          {provisioningStep === 'teams' && (
            <StepContent 
              key="teams"
              title="Define Team Hierarchy"
              description="Map your physical organization to digital governance units. Teams are the primary owners of AI budgets."
              onNext={() => setProvisioningStep('environments')}
            >
               <div className="flex flex-col gap-4 mt-6">
                 <TeamCard name="Core Agents Team" members="12" budget="$5k/mo" />
                 <TeamCard name="Search Engineering" members="8" budget="$12k/mo" />
               </div>
            </StepContent>
          )}

          {provisioningStep === 'environments' && (
            <StepContent 
              key="environments"
              title="Isolate Environments"
              description="Configure dev, staging, and production boundaries. Requests are automatically tagged and isolated by environment."
              onNext={() => setProvisioningStep('budgets')}
            >
               <div className="grid grid-cols-3 gap-3 mt-6">
                 {['Production', 'Staging', 'Development'].map(env => (
                   <div key={env} className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 text-center">
                      <div className="text-[10px] font-bold text-blue-500 uppercase mb-1">Status</div>
                      <div className="text-xs font-bold text-white">{env}</div>
                   </div>
                 ))}
               </div>
            </StepContent>
          )}

          {provisioningStep === 'budgets' && (
            <StepContent 
              key="budgets"
              title="Configure Budget Guardrails"
              description="Establish spend ceilings. TokenLens prevents 'Denial of Wallet' by automatically throttling keys that exceed allocations."
              onNext={() => setProvisioningStep('keys')}
            >
               <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 mt-6">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Soft Limit</span>
                    <span className="text-xl font-bold text-white">$50,000</span>
                  </div>
                  <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full w-[40%] bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  </div>
               </div>
            </StepContent>
          )}

          {provisioningStep === 'keys' && (
            <StepContent 
              key="keys"
              title="Generate Virtual Tokens"
              description="Static API keys are a security risk. TokenLens replaces them with Virtual Keys—revocable, scoped, and monitored in real-time."
              onNext={() => setProvisioningStep('policies')}
            >
               <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between mt-6">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-mono text-slate-400">tk_live_84...x92</span>
                  </div>
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">PROXIED</Badge>
               </div>
            </StepContent>
          )}

          {provisioningStep === 'policies' && (
            <StepContent 
              key="policies"
              title="Deploy Governance Guardrails"
              description="Enable PII masking, jailbreak detection, and fallback routing policies across your entire workspace."
              onNext={() => setProvisioningStep('activation')}
            >
               <div className="space-y-2 mt-6">
                  <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg flex justify-between items-center">
                    <span className="text-xs font-bold text-emerald-400">PII SANITIZATION</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg flex justify-between items-center">
                    <span className="text-xs font-bold text-blue-400">AUTOMATED FAILOVER</span>
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  </div>
               </div>
            </StepContent>
          )}

          {provisioningStep === 'activation' && (
            <StepContent 
              key="activation"
              title="Activate Gateway Control"
              description="Initializing all infrastructure components. Your AI Organization is now live and governed."
              onNext={completeOnboarding}
              label="Launch Control Plane"
            >
              <div className="relative h-32 w-full flex items-center justify-center mt-6">
                 <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full animate-pulse" />
                 <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                 >
                   <Network className="w-16 h-16 text-blue-500" />
                 </motion.div>
              </div>
            </StepContent>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StepContent({ title, description, children, onNext, label = "Next Configuration" }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-[#0c0c0e]/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-12 shadow-2xl overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
        <Network className="w-64 h-64 text-blue-500" />
      </div>
      
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold text-white tracking-tight mb-4">{title}</h2>
        <p className="text-slate-400 text-lg leading-relaxed mb-8">{description}</p>
        
        <div className="mb-12">
          {children}
        </div>

        <Button 
          onClick={onNext}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 h-auto text-lg rounded-xl flex items-center gap-3 transition-all active:scale-95"
        >
          {label}
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  );
}

function FeatureItem({ icon, title, detail }: any) {
  return (
    <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-4">
      <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
        {icon}
      </div>
      <div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{title}</div>
        <div className="text-sm font-bold text-slate-200">{detail}</div>
      </div>
    </div>
  );
}

function ProviderToggle({ name, status, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800"
    >
      <div className="flex items-center gap-3">
         <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)] animate-pulse" />
         <span className="text-sm font-bold text-slate-200">{name}</span>
      </div>
      <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px] uppercase font-bold tracking-widest">{status}</Badge>
    </motion.div>
  );
}

function TeamCard({ name, members, budget }: any) {
  return (
    <div className="flex items-center justify-between p-5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/30 transition-all group">
      <div>
        <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{name}</h4>
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{members} Active Developers</div>
      </div>
      <div className="text-right">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Quota Pool</div>
        <div className="text-sm font-bold text-emerald-400 tabular-nums">{budget}</div>
      </div>
    </div>
  );
}

function Badge({ children, className }: any) {
  return (
    <div className={cn("px-2 py-0.5 rounded-md border text-[10px]", className)}>
      {children}
    </div>
  );
}
