import { useState } from 'react';
import { ServerIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const mockServices = [
  { id: '1', name: 'Lambda', category: 'Compute', description: 'Serverless compute', status: 'approved', usageCount: 45, riskScore: 3, policies: 2 },
  { id: '2', name: 'S3', category: 'Storage', description: 'Object storage', status: 'approved', usageCount: 128, riskScore: 7, policies: 3 },
  { id: '3', name: 'EC2', category: 'Compute', description: 'Virtual servers', status: 'approved', usageCount: 89, riskScore: 5, policies: 1 },
  { id: '4', name: 'RDS', category: 'Database', description: 'Managed databases', status: 'pending', usageCount: 23, riskScore: 8, policies: 0 },
  { id: '5', name: 'CloudFront', category: 'CDN', description: 'Content delivery', status: 'approved', usageCount: 12, riskScore: 2, policies: 1 },
];

export default function Services() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-success-100 text-success-800';
      case 'pending': return 'bg-warning-100 text-warning-800';
      case 'deprecated': return 'bg-danger-100 text-danger-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (score: number) => {
    if (score <= 3) return 'bg-success-100 text-success-800';
    if (score <= 6) return 'bg-warning-100 text-warning-800';
    return 'bg-danger-100 text-danger-800';
  };

  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || service.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cloud Services</h1>
        <p className="text-gray-600">Monitor and manage your cloud service security</p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="deprecated">Deprecated</option>
          </select>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div key={service.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <ServerIcon className="h-8 w-8 text-primary-600" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{service.name}</h3>
                  <p className="text-sm text-gray-500">{service.category}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                {service.status}
              </span>
            </div>
            
            <p className="text-gray-600 mb-4">{service.description}</p>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Usage</span>
                <span className="font-medium">{service.usageCount} instances</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Risk Score</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(service.riskScore)}`}>
                  {service.riskScore}/10
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Policies</span>
                <span className="font-medium">{service.policies}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <button className="flex-1 btn-secondary text-sm">
                  View Details
                </button>
                <button className="flex-1 btn-primary text-sm">
                  Manage Policies
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <ServerIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No services found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filters.
          </p>
        </div>
      )}
    </div>
  );
} 