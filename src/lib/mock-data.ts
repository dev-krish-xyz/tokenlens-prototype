
import { AIRequest, Team, VirtualKey, Environment } from '../types';

const TEAMS: Team[] = [
  { id: 'team-1', name: 'Agents Team', budget: 50000, spent: 34200, environmentIds: ['production', 'staging'], adminIds: ['admin-1'] },
  { id: 'team-2', name: 'Search Team', budget: 20000, spent: 12500, environmentIds: ['production'], adminIds: ['admin-2'] },
  { id: 'team-3', name: 'Creator Campaign Team', budget: 10000, spent: 8900, environmentIds: ['creator-demo'], adminIds: ['admin-3'] },
];

const MODELS: Record<string, string[]> = {
  OpenAI: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo'],
  Anthropic: ['claude-3-5-sonnet', 'claude-3-opus', 'claude-3-haiku'],
  Google: ['gemini-1.5-pro', 'gemini-1.5-flash'],
  Meta: ['llama-3-70b', 'llama-3-8b'],
};

const PROVIDERS = ['OpenAI', 'Anthropic', 'Google', 'Meta'] as const;
const ENVIRONMENTS: Environment[] = ['dev', 'staging', 'production', 'creator-demo'];

export const generateRequest = (base?: Partial<AIRequest>): AIRequest => {
  const provider = base?.provider || PROVIDERS[Math.floor(Math.random() * PROVIDERS.length)];
  const model = base?.model || MODELS[provider][Math.floor(Math.random() * MODELS[provider].length)];
  const inputTokens = Math.floor(Math.random() * 2000) + 100;
  const outputTokens = Math.floor(Math.random() * 1000) + 50;
  const costPer1k = 0.01; // Mock cost
  const cost = ((inputTokens + outputTokens) / 1000) * costPer1k;
  
  const statusRoll = Math.random();
  const status = statusRoll > 0.95 ? 'error' : statusRoll > 0.85 ? 'filtered' : 'success';

  return {
    id: `req-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    provider,
    model,
    latency: Math.floor(Math.random() * 1500) + 200,
    tokens: { input: inputTokens, output: outputTokens },
    cost,
    environment: ENVIRONMENTS[Math.floor(Math.random() * ENVIRONMENTS.length)],
    teamId: TEAMS[Math.floor(Math.random() * TEAMS.length)].id,
    keyId: `key-${Math.floor(Math.random() * 10)}`,
    status,
    optimizationTip: status === 'success' && Math.random() > 0.8 ? 'Recursive prompt detected. Consider caching.' : undefined,
    ...base
  };
};

export const INITIAL_TEAMS = TEAMS;
export const INITIAL_KEYS: VirtualKey[] = [
  { 
    id: 'key-1', 
    name: 'Production Main', 
    key: 'tk_live_67...89', 
    teamId: 'team-1', 
    environment: 'production', 
    status: 'active', 
    monthlyBudget: 10000, 
    currentSpend: 4500, 
    modelRestrictions: ['gpt-4o', 'claude-3-5-sonnet'],
    policies: { rateLimit: 100, securityGuard: true, killSwitch: false }
  },
  { 
    id: 'key-2', 
    name: 'Staging Bot', 
    key: 'tk_test_12...34', 
    teamId: 'team-1', 
    environment: 'staging', 
    status: 'active', 
    monthlyBudget: 2000, 
    currentSpend: 800, 
    modelRestrictions: [],
    policies: { rateLimit: 50, securityGuard: false, killSwitch: false }
  },
  { 
    id: 'key-3', 
    name: 'Creator API - Alpha', 
    key: 'tk_creator_xy...z1', 
    teamId: 'team-3', 
    environment: 'creator-demo', 
    status: 'active', 
    monthlyBudget: 5000, 
    currentSpend: 4200, 
    modelRestrictions: ['gpt-3.5-turbo', 'gemini-1.5-flash'],
    policies: { rateLimit: 200, securityGuard: true, killSwitch: false }
  },
];

export const generateInitialRequests = (count: number) => {
  return Array.from({ length: count }, () => generateRequest({
    timestamp: new Date(Date.now() - Math.random() * 10000000).toISOString()
  })).sort((a, b) => b.timestamp.localeCompare(a.timestamp));
};
