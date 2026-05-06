
import { create } from 'zustand';
import { Environment, Role, AIRequest, Team, VirtualKey, CreatorProgram } from '../types';
import { INITIAL_TEAMS, INITIAL_KEYS, generateInitialRequests, generateRequest } from '../lib/mock-data';

interface AppState {
  role: Role;
  setRole: (role: Role) => void;
  workspace: Environment;
  setWorkspace: (ws: Environment) => void;
  requests: AIRequest[];
  teams: Team[];
  keys: VirtualKey[];
  creatorPrograms: CreatorProgram[];
  addRequest: (req: AIRequest) => void;
  togglePolicy: (keyId: string, policy: keyof VirtualKey['policies']) => void;
  updateKeyStatus: (keyId: string, status: VirtualKey['status']) => void;
  clearLogs: () => void;
  onboardingComplete: boolean;
  provisioningStep: 'workspace' | 'providers' | 'teams' | 'environments' | 'budgets' | 'keys' | 'policies' | 'activation' | 'complete';
  setProvisioningStep: (step: AppState['provisioningStep']) => void;
  completeOnboarding: () => void;
}

export const useStore = create<AppState>((set) => ({
  role: 'ADMIN',
  setRole: (role) => set({ role }),
  workspace: 'production',
  setWorkspace: (workspace) => set({ workspace }),
  requests: generateInitialRequests(100),
  teams: INITIAL_TEAMS,
  keys: INITIAL_KEYS,
  creatorPrograms: [
    { id: 'cp1', name: 'Alpha Creators', creatorCount: 12, totalLimit: 5000, spent: 1200, status: 'active', expirationDate: '2024-12-31', environment: 'creator-demo' },
    { id: 'cp2', name: 'Tier 1 Affiliates', creatorCount: 45, totalLimit: 25000, spent: 18000, status: 'active', expirationDate: '2025-06-30', environment: 'production' },
  ],
  onboardingComplete: false,
  provisioningStep: 'workspace',
  setProvisioningStep: (provisioningStep) => set({ provisioningStep }),
  completeOnboarding: () => set({ onboardingComplete: true }),
  addRequest: (req) => set((state) => {
    const key = state.keys.find(k => k.id === req.keyId);
    let finalReq = { ...req };
    
    if (key) {
      if (key.policies.killSwitch) {
        finalReq.status = 'error';
        finalReq.optimizationTip = 'Gateway Kill Switch Active';
      } else if (key.policies.securityGuard && Math.random() > 0.8) {
        finalReq.status = 'filtered';
        finalReq.optimizationTip = 'PII Leak Detected & Masked';
      }
    }
    
    return { 
      requests: [finalReq, ...state.requests].slice(0, 500) 
    };
  }),
  togglePolicy: (keyId, policy) => set((state) => ({
    keys: state.keys.map(k => k.id === keyId ? {
      ...k,
      policies: { ...k.policies, [policy]: !k.policies[policy] }
    } : k)
  })),
  updateKeyStatus: (keyId, status) => set((state) => ({
    keys: state.keys.map(k => k.id === keyId ? { ...k, status } : k)
  })),
  clearLogs: () => set({ requests: [] }),
}));
