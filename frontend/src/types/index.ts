export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'security_analyst' | 'reviewer';
  avatar?: string;
  createdAt: string;
}

export interface Policy {
  id: string;
  name: string;
  description: string;
  content: string;
  type: 'general' | 'service_specific';
  service?: string;
  status: 'draft' | 'review' | 'approved' | 'deprecated';
  version: string;
  author: User;
  reviewers: User[];
  createdAt: string;
  updatedAt: string;
  cloudFormationTemplate?: string;
  tags: string[];
  riskScore?: number;
}

export interface ThreatIntelligence {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  source: string;
  publishedAt: string;
  affectedServices: string[];
  recommendations: string[];
}

export interface CloudService {
  id: string;
  name: string;
  category: string;
  description: string;
  status: 'approved' | 'pending' | 'deprecated';
  usageCount: number;
  riskScore: number;
  policies: Policy[];
}

export interface DashboardStats {
  totalPolicies: number;
  activePolicies: number;
  pendingReviews: number;
  criticalThreats: number;
  servicesWithPolicies: number;
  totalServices: number;
}

export interface Notification {
  id: string;
  type: 'policy_review' | 'threat_alert' | 'service_approval' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: string;
  policyId: string;
  parentId?: string;
  replies: Comment[];
}

export interface Repository {
  id: string;
  name: string;
  url: string;
  type: 'github' | 'gitlab';
  branch: string;
  lastSync: string;
  status: 'connected' | 'disconnected' | 'error';
}

export interface AIAgent {
  id: string;
  name: string;
  description: string;
  type: 'threat_summarization' | 'policy_drafting' | 'cloudformation_generation';
  status: 'idle' | 'running' | 'completed' | 'error';
  lastRun: string;
  config: Record<string, any>;
} 