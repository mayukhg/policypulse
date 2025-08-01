import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DocumentTextIcon,
  ServerIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from '@heroicons/react/24/outline';
import { DashboardStats, Policy, ThreatIntelligence, CloudService } from '../types';

// Mock data for demonstration
const mockStats: DashboardStats = {
  totalPolicies: 156,
  activePolicies: 142,
  pendingReviews: 8,
  criticalThreats: 3,
  servicesWithPolicies: 24,
  totalServices: 28,
};

const mockRecentPolicies: Policy[] = [
  {
    id: '1',
    name: 'Lambda Function Security Policy',
    description: 'Security requirements for AWS Lambda functions',
    content: '',
    type: 'service_specific',
    service: 'Lambda',
    status: 'approved',
    version: '2.1.0',
    author: { id: '1', name: 'Sarah Chen', email: 'sarah.chen@company.com', role: 'security_analyst', createdAt: '' },
    reviewers: [],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    tags: ['lambda', 'security', 'serverless'],
  },
  {
    id: '2',
    name: 'S3 Bucket Access Control',
    description: 'Standardized access controls for S3 buckets',
    content: '',
    type: 'service_specific',
    service: 'S3',
    status: 'review',
    version: '1.5.2',
    author: { id: '2', name: 'Mike Johnson', email: 'mike.johnson@company.com', role: 'security_analyst', createdAt: '' },
    reviewers: [],
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-14T14:20:00Z',
    tags: ['s3', 'access-control', 'storage'],
  },
];

const mockRecentThreats: ThreatIntelligence[] = [
  {
    id: '1',
    title: 'New AWS Lambda Runtime Vulnerability',
    description: 'Critical vulnerability discovered in AWS Lambda runtime environment',
    severity: 'critical',
    category: 'Runtime Security',
    source: 'AWS Security Advisory',
    publishedAt: '2024-01-15T08:00:00Z',
    affectedServices: ['Lambda'],
    recommendations: ['Update Lambda runtime versions', 'Implement additional monitoring'],
  },
  {
    id: '2',
    title: 'S3 Bucket Misconfiguration Risk',
    description: 'Increased reports of S3 bucket misconfigurations leading to data exposure',
    severity: 'high',
    category: 'Data Security',
    source: 'Security Research',
    publishedAt: '2024-01-14T12:00:00Z',
    affectedServices: ['S3'],
    recommendations: ['Review bucket policies', 'Enable access logging'],
  },
];

const mockServices: CloudService[] = [
  { id: '1', name: 'Lambda', category: 'Compute', description: 'Serverless compute', status: 'approved', usageCount: 45, riskScore: 3, policies: [] },
  { id: '2', name: 'S3', category: 'Storage', description: 'Object storage', status: 'approved', usageCount: 128, riskScore: 7, policies: [] },
  { id: '3', name: 'EC2', category: 'Compute', description: 'Virtual servers', status: 'approved', usageCount: 89, riskScore: 5, policies: [] },
];

export default function Dashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-danger-100 text-danger-800';
      case 'high': return 'bg-warning-100 text-warning-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-success-100 text-success-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-success-100 text-success-800';
      case 'review': return 'bg-warning-100 text-warning-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'deprecated': return 'bg-danger-100 text-danger-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Monitor your cloud security policies and threats</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="input-field w-32"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DocumentTextIcon className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Policies</p>
              <p className="text-2xl font-semibold text-gray-900">{mockStats.totalPolicies}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <ArrowUpIcon className="h-4 w-4 text-success-500" />
            <span className="text-success-600 font-medium">+12%</span>
            <span className="text-gray-500 ml-1">from last month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircleIcon className="h-8 w-8 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Policies</p>
              <p className="text-2xl font-semibold text-gray-900">{mockStats.activePolicies}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <ArrowUpIcon className="h-4 w-4 text-success-500" />
            <span className="text-success-600 font-medium">+8%</span>
            <span className="text-gray-500 ml-1">from last month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ClockIcon className="h-8 w-8 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending Reviews</p>
              <p className="text-2xl font-semibold text-gray-900">{mockStats.pendingReviews}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <ArrowDownIcon className="h-4 w-4 text-danger-500" />
            <span className="text-danger-600 font-medium">-3</span>
            <span className="text-gray-500 ml-1">from last week</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className="h-8 w-8 text-danger-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Critical Threats</p>
              <p className="text-2xl font-semibold text-gray-900">{mockStats.criticalThreats}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <ArrowUpIcon className="h-4 w-4 text-danger-500" />
            <span className="text-danger-600 font-medium">+2</span>
            <span className="text-gray-500 ml-1">from yesterday</span>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Policies */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Recent Policies</h3>
            <Link to="/policies" className="text-sm text-primary-600 hover:text-primary-700">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {mockRecentPolicies.map((policy) => (
              <div key={policy.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900">{policy.name}</h4>
                  <p className="text-xs text-gray-500">{policy.description}</p>
                  <div className="flex items-center mt-1 space-x-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                      {policy.status}
                    </span>
                    <span className="text-xs text-gray-500">v{policy.version}</span>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(policy.updatedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Threats */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Recent Threats</h3>
            <Link to="/threats" className="text-sm text-primary-600 hover:text-primary-700">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {mockRecentThreats.map((threat) => (
              <div key={threat.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">{threat.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{threat.description}</p>
                    <div className="flex items-center mt-2 space-x-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(threat.severity)}`}>
                        {threat.severity}
                      </span>
                      <span className="text-xs text-gray-500">{threat.category}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(threat.publishedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Cloud Services Overview</h3>
          <Link to="/services" className="text-sm text-primary-600 hover:text-primary-700">
            View all services
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockServices.map((service) => (
            <div key={service.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">{service.name}</h4>
                  <p className="text-xs text-gray-500">{service.description}</p>
                </div>
                <ServerIcon className="h-5 w-5 text-gray-400" />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-gray-500">{service.usageCount} instances</span>
                <span className={`px-2 py-1 rounded-full ${
                  service.riskScore <= 3 ? 'bg-success-100 text-success-800' :
                  service.riskScore <= 6 ? 'bg-warning-100 text-warning-800' :
                  'bg-danger-100 text-danger-800'
                }`}>
                  Risk: {service.riskScore}/10
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 