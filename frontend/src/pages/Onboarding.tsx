import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  ServerIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';

const steps = [
  {
    id: 1,
    title: 'Welcome to PolicyPulse',
    description: 'Your AI-powered cloud security policy management platform',
    icon: ShieldCheckIcon,
    content: (
      <div className="space-y-4">
        <p className="text-gray-600">
          PolicyPulse helps security teams automate the creation, implementation, and maintenance 
          of cloud security policies by synthesizing threat intelligence, cloud service metadata, and usage data.
        </p>
        <div className="bg-primary-50 p-4 rounded-lg">
          <h4 className="font-medium text-primary-900 mb-2">Key Benefits:</h4>
          <ul className="text-sm text-primary-800 space-y-1">
            <li>• AI-assisted policy creation and review</li>
            <li>• Automated CloudFormation template generation</li>
            <li>• Real-time threat intelligence integration</li>
            <li>• Centralized policy repository management</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: 'Policy Management',
    description: 'Create and manage security policies with AI assistance',
    icon: DocumentTextIcon,
    content: (
      <div className="space-y-4">
        <p className="text-gray-600">
          Create comprehensive security policies for your cloud services with the help of AI agents 
          that understand your organization's security requirements and current threat landscape.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <h5 className="font-medium text-gray-900 mb-1">General Policies</h5>
            <p className="text-xs text-gray-600">Cross-service security requirements</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <h5 className="font-medium text-gray-900 mb-1">Service-Specific</h5>
            <p className="text-xs text-gray-600">Tailored policies for individual services</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: 'Cloud Services',
    description: 'Monitor and manage your cloud service security',
    icon: ServerIcon,
    content: (
      <div className="space-y-4">
        <p className="text-gray-600">
          Track your cloud services, their usage patterns, and associated security policies. 
          Get insights into service-specific risks and compliance requirements.
        </p>
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Service Overview:</h4>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium text-blue-900">28</div>
              <div className="text-blue-700">Total Services</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-blue-900">24</div>
              <div className="text-blue-700">With Policies</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-blue-900">4</div>
              <div className="text-blue-700">Needs Review</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: 'Threat Intelligence',
    description: 'Stay informed about emerging security threats',
    icon: ExclamationTriangleIcon,
    content: (
      <div className="space-y-4">
        <p className="text-gray-600">
          Receive real-time updates on security threats that affect your cloud infrastructure. 
          AI agents analyze threats and suggest policy updates to mitigate risks.
        </p>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-red-50 rounded">
            <span className="text-sm font-medium text-red-900">Critical Threats</span>
            <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded">3</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
            <span className="text-sm font-medium text-yellow-900">High Priority</span>
            <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">7</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: 'AI-Powered Features',
    description: 'Leverage artificial intelligence for enhanced security',
    icon: SparklesIcon,
    content: (
      <div className="space-y-4">
        <p className="text-gray-600">
          Our AI agents help you create, review, and maintain security policies by analyzing 
          threat intelligence, usage patterns, and compliance requirements.
        </p>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
            <span className="text-sm text-gray-700">Threat summarization and analysis</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
            <span className="text-sm text-gray-700">Automated policy drafting</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
            <span className="text-sm text-gray-700">CloudFormation template generation</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
            <span className="text-sm text-gray-700">Risk assessment and scoring</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/app/dashboard');
    }
  };

  const handleSkip = () => {
    navigate('/app/dashboard');
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckIcon className="w-5 h-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      index < currentStep ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="card">
          <div className="text-center mb-8">
            <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-primary-100 mb-4">
              <currentStepData.icon className="h-8 w-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {currentStepData.title}
            </h2>
            <p className="text-gray-600">{currentStepData.description}</p>
          </div>

          <div className="mb-8">{currentStepData.content}</div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleSkip}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Skip onboarding
            </button>
            <div className="flex space-x-3">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="btn-secondary"
                >
                  Previous
                </button>
              )}
              <button onClick={handleNext} className="btn-primary">
                {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      </div>
    </div>
  );
} 