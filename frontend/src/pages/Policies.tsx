import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

const mockPolicies = [
  {
    id: '1',
    name: 'Lambda Function Security Policy',
    description: 'Security requirements for AWS Lambda functions',
    type: 'service_specific' as const,
    service: 'Lambda',
    status: 'approved' as const,
    version: '2.1.0',
    author: { name: 'Sarah Chen', email: 'sarah.chen@company.com' },
    updatedAt: '2024-01-15T10:30:00Z',
    tags: ['lambda', 'security', 'serverless'],
  },
  {
    id: '2',
    name: 'S3 Bucket Access Control',
    description: 'Standardized access controls for S3 buckets',
    type: 'service_specific' as const,
    service: 'S3',
    status: 'review' as const,
    version: '1.5.2',
    author: { name: 'Mike Johnson', email: 'mike.johnson@company.com' },
    updatedAt: '2024-01-14T14:20:00Z',
    tags: ['s3', 'access-control', 'storage'],
  },
  {
    id: '3',
    name: 'General Data Protection Policy',
    description: 'Cross-service data protection requirements',
    type: 'general' as const,
    service: undefined,
    status: 'approved' as const,
    version: '3.0.1',
    author: { name: 'Emma Wilson', email: 'emma.wilson@company.com' },
    updatedAt: '2024-01-13T09:15:00Z',
    tags: ['data-protection', 'compliance', 'general'],
  },
];

export default function Policies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-success-100 text-success-800';
      case 'review': return 'bg-warning-100 text-warning-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'deprecated': return 'bg-danger-100 text-danger-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPolicies = mockPolicies.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || policy.status === statusFilter;
    const matchesType = typeFilter === 'all' || policy.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Policies</h1>
          <p className="text-gray-600">Manage your cloud security policies</p>
        </div>
        <Link
          to="/policies/new"
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>New Policy</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search policies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="review">Review</option>
              <option value="approved">Approved</option>
              <option value="deprecated">Deprecated</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Types</option>
              <option value="general">General</option>
              <option value="service_specific">Service Specific</option>
            </select>
          </div>
        </div>
      </div>

      {/* Policies List */}
      <div className="space-y-4">
        {filteredPolicies.map((policy) => (
          <div key={policy.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <DocumentTextIcon className="h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-medium text-gray-900">
                    <Link to={`/policies/${policy.id}`} className="hover:text-primary-600">
                      {policy.name}
                    </Link>
                  </h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                    {policy.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{policy.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>v{policy.version}</span>
                  <span>•</span>
                  <span>{policy.author.name}</span>
                  <span>•</span>
                  <span>{new Date(policy.updatedAt).toLocaleDateString()}</span>
                  {policy.service && (
                    <>
                      <span>•</span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                        {policy.service}
                      </span>
                    </>
                  )}
                </div>
                <div className="flex items-center space-x-2 mt-3">
                  {policy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="text-sm text-primary-600 hover:text-primary-700">
                  Edit
                </button>
                <button className="text-sm text-gray-500 hover:text-gray-700">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPolicies.length === 0 && (
        <div className="text-center py-12">
          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No policies found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
              ? 'Try adjusting your search or filters.'
              : 'Get started by creating a new policy.'}
          </p>
          {!searchTerm && statusFilter === 'all' && typeFilter === 'all' && (
            <div className="mt-6">
              <Link to="/policies/new" className="btn-primary">
                <PlusIcon className="h-5 w-5 mr-2" />
                New Policy
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
} 