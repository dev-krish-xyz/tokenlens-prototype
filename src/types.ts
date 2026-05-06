
export type Role = 'ADMIN' | 'ENGINEERING_MANAGER' | 'DEVELOPER' | 'FINANCE';

export type Environment = 'dev' | 'staging' | 'production' | 'creator-demo';

export interface Team {
  id: string;
  name: string;
  budget: number;
  spent: number;
  environmentIds: Environment[];
  adminIds: string[];
}

export interface CreatorProgram {
  id: string;
  name: string;
  creatorCount: number;
  totalLimit: number;
  spent: number;
  status: 'active' | 'paused';
  expirationDate: string;
  environment: Environment;
}

export interface VirtualKey {
  id: string;
  name: string;
  key: string;
  teamId: string;
  environment: Environment;
  status: 'active' | 'paused';
  monthlyBudget: number;
  currentSpend: number;
  modelRestrictions: string[];
  policies: {
    rateLimit: number;
    securityGuard: boolean;
    killSwitch: boolean;
  };
}

export interface AIRequest {
  id: string;
  timestamp: string;
  provider: 'OpenAI' | 'Anthropic' | 'Google' | 'Meta';
  model: string;
  latency: number;
  tokens: {
    input: number;
    output: number;
  };
  cost: number;
  environment: Environment;
  teamId: string;
  keyId: string;
  status: 'success' | 'filtered' | 'error';
  optimizationTip?: string;
}

export interface WorkspaceState {
  role: Role;
  requests: AIRequest[];
  teams: Team[];
  keys: VirtualKey[];
  totalBudget: number;
  totalSpent: number;
  onboardingComplete: boolean;
  activeStep: 'workspace' | 'teams' | 'keys' | 'policies' | 'complete';
}
