import { useState } from 'react';
import { ExclamationTriangleIcon, ClockIcon, InformationCircleIcon } from '@heroicons/react/24/outline';

const mockThreats = [
  {
    id: '1',
    title: 'New AWS Lambda Runtime Vulnerability',
    description: 'Critical vulnerability discovered in AWS Lambda runtime environment affecting multiple regions',
    severity: 'critical' as const,
    category: 'Runtime Security',
    source: 'AWS Security Advisory',
    publishedAt: '2024-01-15T08:00:00Z',
    affectedServices: ['Lambda'],
    recommendations: ['Update Lambda runtime versions', 'Implement additional monitoring', 'Review access controls'],
    status: 'active',
  },
  {
    id: '2',
    title: 'S3 Bucket Misconfiguration Risk',
    description: 'Increased reports of S3 bucket misconfigurations leading to data exposure',
    severity: 'high' as const,
    category: 'Data Security',
    source: 'Security Research',
    publishedAt: '2024-01-14T12:00:00Z',
    affectedServices: ['S3'],
    recommendations: ['Review bucket policies', 'Enable access logging', 'Implement bucket versioning'],
    status: 'active',
  },
  {
    id: '3',
    title: 'EC2 Instance Credential Exposure',
    description: 'Potential exposure of EC2 instance credentials through metadata service',
    severity: 'medium' as const,
    category: 'Access Control',
    source: 'Security Bulletin',
    publishedAt: '2024-01-13T15:30:00Z',
    affectedServices: ['EC2'],
    recommendations: ['Use IAM roles instead of access keys', 'Implement least privilege access'],
    status: 'resolved',
  },
];

export default function Threats() {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-danger-100 text-danger-800 border-danger-200';
      case 'high': return 'bg-warning-100 text-warning-800 border-warning-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-success-100 text-success-800 border-success-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const filteredThreats = mockThreats.filter(threat => {
    const matchesSeverity = severityFilter === 'all' || threat.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || threat.status === statusFilter;
    return matchesSeverity && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Threat Intelligence</h1>
        <p className="text-gray-600">Monitor security threats and vulnerabilities affecting your cloud infrastructure</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-danger-600">3</div>
          <div className="text-sm text-gray-600">Critical Threats</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-warning-600">7</div>
          <div className="text-sm text-gray-600">High Priority</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-600">12</div>
          <div className="text-sm text-gray-600">Medium Risk</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-success-600">5</div>
          <div className="text-sm text-gray-600">Resolved</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="input-field"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="resolved">Resolved</option>
            <option value="investigating">Investigating</option>
          </select>
        </div>
      </div>

      {/* Threats List */}
      <div className="space-y-4">
        {filteredThreats.map((threat) => (
          <div key={threat.id} className="card border-l-4 border-l-danger-500">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-xl">{getSeverityIcon(threat.severity)}</span>
                  <h3 className="text-lg font-medium text-gray-900">{threat.title}</h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(threat.severity)}`}>
                    {threat.severity}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{threat.description}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <span>Source: {threat.source}</span>
                  <span>•</span>
                  <span>Category: {threat.category}</span>
                  <span>•</span>
                  <span>{new Date(threat.publishedAt).toLocaleDateString()}</span>
                </div>

                <div className="mb-3">
                  <span className="text-sm font-medium text-gray-700">Affected Services: </span>
                  {threat.affectedServices.map((service, index) => (
                    <span key={service} className="inline-flex items-center">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mr-2">
                        {service}
                      </span>
                      {index < threat.affectedServices.length - 1 && <span className="text-gray-400">,</span>}
                    </span>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Recommendations:</h4>
                  <ul className="space-y-1">
                    {threat.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 ml-4">
                <button className="btn-primary text-sm">
                  View Details
                </button>
                <button className="btn-secondary text-sm">
                  Generate Policy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredThreats.length === 0 && (
        <div className="text-center py-12">
          <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No threats found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your filters or check back later for updates.
          </p>
        </div>
      )}
    </div>
  );
} 