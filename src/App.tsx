
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './views/Dashboard.tsx';
import { GovernanceView } from './views/GovernanceView.tsx';
import { RoutingView } from './views/RoutingView.tsx';
import { PipelineView } from './views/PipelineView.tsx';
import { TeamsView } from './views/TeamsView.tsx';
import { PoliciesView } from './views/PoliciesView.tsx';
import { CreatorProgramView } from './views/CreatorProgramView.tsx';
import { LogsView } from './views/LogsView.tsx';
import { AnalyticsView } from './views/AnalyticsView.tsx';
import { ForecastView } from './views/ForecastView.tsx';
import { useStore } from './store/useStore';
import { generateRequest } from './lib/mock-data';
import { ProvisioningWizard } from './components/ProvisioningWizard';
import { Toaster } from '@/components/ui/sonner';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Environment, Role } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { role, setRole, workspace, setWorkspace, addRequest, keys, onboardingComplete } = useStore();

  useEffect(() => {
    const interval = setInterval(() => {
      // Find keys in current workspace to bias traffic
      const workspaceKeys = keys.filter(k => k.environment === workspace);
      const randomKey = workspaceKeys[Math.floor(Math.random() * workspaceKeys.length)] || keys[0];
      
      const newReq = generateRequest({ 
        environment: workspace,
        keyId: randomKey.id,
        teamId: randomKey.teamId
      });
      addRequest(newReq);
    }, 3000);
    return () => clearInterval(interval);
  }, [addRequest, workspace, keys]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView />;
      case 'routing': return <RoutingView />;
      case 'pipeline': return <PipelineView />;
      case 'policies': return <PoliciesView />;
      case 'keys': return <GovernanceView />;
      case 'teams': return <TeamsView />;
      case 'logs': return <LogsView />;
      case 'creators': return <CreatorProgramView />;
      case 'analytics': return <AnalyticsView />;
      case 'forecasting': return <ForecastView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#09090b] text-slate-100 font-sans overflow-hidden antialiased">
      {!onboardingComplete && <ProvisioningWizard />}
      {/* Top Navigation */}
      <nav className="flex items-center justify-between h-14 px-6 border-b border-slate-800 bg-[#0c0c0e] z-50 shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white shadow-lg text-xs leading-none">TL</div>
            <span className="text-lg font-semibold tracking-tight">TokenLens</span>
          </div>
          <div className="h-4 w-[1px] bg-slate-700"></div>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-3 bg-slate-900 px-3 py-1.5 rounded-md border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
              <span className="text-xs text-slate-400">Workspace</span>
              <span className="text-sm font-medium uppercase">{workspace}</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[#0c0c0e] border-slate-800 text-slate-300">
              {(['production', 'staging', 'dev', 'creator-demo'] as Environment[]).map(ws => (
                <DropdownMenuItem 
                  key={ws} 
                  onClick={() => setWorkspace(ws)}
                  className="text-xs uppercase font-bold tracking-wider cursor-pointer hover:bg-slate-800 focus:bg-slate-800"
                >
                  {ws}
                  {workspace === ws && <div className="ml-auto w-1 h-1 rounded-full bg-blue-500" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Gateway: Healthy</span>
          </div>
          
          <div className="flex bg-slate-950 rounded-lg p-0.5 border border-slate-800">
            {(['ADMIN', 'ENGINEERING_MANAGER', 'FINANCE', 'DEVELOPER'] as Role[]).map((r) => (
              <button 
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  "px-2.5 py-1 text-[10px] uppercase tracking-widest font-bold rounded-md transition-all",
                  role === r ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-200"
                )}
              >
                {r.replace('_', ' ')}
              </button>
            ))}
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-400">JD</div>
        </div>
      </nav>

      {/* Workspace Sidebar + Main */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1 overflow-y-auto p-6 bg-[#09090b]">
          <div className="mx-auto max-w-7xl">
            {renderView()}
          </div>
        </main>
      </div>
      
      <Toaster position="bottom-right" />
    </div>
  );
}
