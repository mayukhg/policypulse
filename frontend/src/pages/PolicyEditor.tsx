import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { SparklesIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

export default function PolicyEditor() {
  const { id } = useParams();
  const isNew = id === 'new';
  
  const [policy, setPolicy] = useState({
    name: '',
    description: '',
    content: '',
    type: 'general' as 'general' | 'service_specific',
    service: '',
    tags: [] as string[],
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateWithAI = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setPolicy(prev => ({
        ...prev,
        content: `# Security Policy Template

## Overview
This policy defines security requirements for cloud services.

## Requirements
- All resources must be encrypted at rest
- Access must be logged and monitored
- Regular security assessments must be performed

## Compliance
- Follows industry best practices
- Meets regulatory requirements
- Aligns with organizational standards`,
      }));
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isNew ? 'Create New Policy' : 'Edit Policy'}
          </h1>
          <p className="text-gray-600">
            {isNew ? 'Create a new security policy with AI assistance' : 'Update existing policy'}
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary">Save Draft</button>
          <button className="btn-primary">Publish Policy</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Policy Name
                </label>
                <input
                  type="text"
                  value={policy.name}
                  onChange={(e) => setPolicy(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field"
                  placeholder="Enter policy name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={policy.description}
                  onChange={(e) => setPolicy(prev => ({ ...prev, description: e.target.value }))}
                  className="input-field"
                  rows={3}
                  placeholder="Describe the purpose and scope of this policy"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Policy Type
                  </label>
                  <select
                    value={policy.type}
                    onChange={(e) => setPolicy(prev => ({ ...prev, type: e.target.value as any }))}
                    className="input-field"
                  >
                    <option value="general">General</option>
                    <option value="service_specific">Service Specific</option>
                  </select>
                </div>
                {policy.type === 'service_specific' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cloud Service
                    </label>
                    <select
                      value={policy.service}
                      onChange={(e) => setPolicy(prev => ({ ...prev, service: e.target.value }))}
                      className="input-field"
                    >
                      <option value="">Select service</option>
                      <option value="Lambda">AWS Lambda</option>
                      <option value="S3">AWS S3</option>
                      <option value="EC2">AWS EC2</option>
                      <option value="RDS">AWS RDS</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Policy Content */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Policy Content</h3>
              <button
                onClick={handleGenerateWithAI}
                disabled={isGenerating}
                className="btn-primary flex items-center space-x-2"
              >
                <SparklesIcon className="h-4 w-4" />
                <span>{isGenerating ? 'Generating...' : 'Generate with AI'}</span>
              </button>
            </div>
            <textarea
              value={policy.content}
              onChange={(e) => setPolicy(prev => ({ ...prev, content: e.target.value }))}
              className="input-field font-mono text-sm"
              rows={20}
              placeholder="Enter policy content or use AI to generate..."
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* AI Assistant */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">AI Assistant</h3>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-left">
                <SparklesIcon className="h-4 w-4 inline mr-2" />
                Generate policy from threat intel
              </button>
              <button className="w-full btn-secondary text-left">
                <DocumentTextIcon className="h-4 w-4 inline mr-2" />
                Create CloudFormation template
              </button>
              <button className="w-full btn-secondary text-left">
                <SparklesIcon className="h-4 w-4 inline mr-2" />
                Review for compliance
              </button>
            </div>
          </div>

          {/* Tags */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Tags</h3>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Add tags..."
                className="input-field"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    const tag = e.currentTarget.value.trim();
                    if (tag && !policy.tags.includes(tag)) {
                      setPolicy(prev => ({ ...prev, tags: [...prev.tags, tag] }));
                      e.currentTarget.value = '';
                    }
                  }
                }}
              />
              <div className="flex flex-wrap gap-2">
                {policy.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-sm flex items-center"
                  >
                    {tag}
                    <button
                      onClick={() => setPolicy(prev => ({ 
                        ...prev, 
                        tags: prev.tags.filter((_, i) => i !== index) 
                      }))}
                      className="ml-1 text-primary-600 hover:text-primary-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Version History */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Version History</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>v2.1.0</span>
                <span className="text-gray-500">2 days ago</span>
              </div>
              <div className="flex justify-between">
                <span>v2.0.0</span>
                <span className="text-gray-500">1 week ago</span>
              </div>
              <div className="flex justify-between">
                <span>v1.5.2</span>
                <span className="text-gray-500">2 weeks ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 