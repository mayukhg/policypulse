import { Link } from 'react-router-dom';
import {
  ShieldCheckIcon,
  SparklesIcon,
  ServerIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  CogIcon,
  ArrowRightIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: ShieldCheckIcon,
    title: 'AI-Powered Policy Generation',
    description: 'Automatically create comprehensive security policies using advanced AI that understands your organization\'s requirements and current threat landscape.',
    color: 'text-primary-600',
    bgColor: 'bg-primary-50',
  },
  {
    icon: ServerIcon,
    title: 'Cloud Service Management',
    description: 'Monitor and manage security across all your cloud services with real-time insights into usage patterns and risk assessments.',
    color: 'text-success-600',
    bgColor: 'bg-success-50',
  },
  {
    icon: ExclamationTriangleIcon,
    title: 'Threat Intelligence Integration',
    description: 'Stay ahead of emerging threats with real-time threat intelligence feeds and AI-powered analysis of security vulnerabilities.',
    color: 'text-warning-600',
    bgColor: 'bg-warning-50',
  },
  {
    icon: DocumentTextIcon,
    title: 'Automated CloudFormation',
    description: 'Generate infrastructure-as-code templates automatically from your security policies for seamless deployment and compliance.',
    color: 'text-info-600',
    bgColor: 'bg-info-50',
  },
  {
    icon: ChartBarIcon,
    title: 'Advanced Analytics',
    description: 'Comprehensive dashboards and reporting to track policy effectiveness, compliance status, and security posture over time.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: CogIcon,
    title: 'Enterprise Integrations',
    description: 'Connect with your existing tools and workflows through GitHub, GitLab, AWS, and other enterprise platforms.',
    color: 'text-gray-600',
    bgColor: 'bg-gray-50',
  },
];

const benefits = [
  'Reduce policy creation time by 80% with AI assistance',
  'Automatically detect and respond to new security threats',
  'Ensure compliance across all cloud services',
  'Centralize security policy management',
  'Generate audit-ready documentation',
  'Scale security operations efficiently',
];

const useCases = [
  {
    title: 'General Cloud Security Policies',
    description: 'Create cross-service security requirements that apply to your entire cloud infrastructure.',
    steps: [
      'Review threat intelligence and usage patterns',
      'Generate policy with AI suggestions',
      'Edit and refine policy content',
      'Submit for review and approval',
      'Publish to central repository',
    ],
  },
  {
    title: 'Service-Specific Policies',
    description: 'Develop tailored security policies for individual cloud services like AWS Lambda, S3, or EC2.',
    steps: [
      'Select cloud service from approved list',
      'Analyze service usage and risks',
      'Generate tailored policy with AI',
      'Create CloudFormation template',
      'Deploy and monitor compliance',
    ],
  },
  {
    title: 'Ongoing Policy Review',
    description: 'Continuously monitor and update policies based on new threats and changing requirements.',
    steps: [
      'Scheduled policy reviews',
      'Threat correlation analysis',
      'AI-assisted policy updates',
      'Version control and rollback',
      'Automated compliance checks',
    ],
  },
];

export default function Intro() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <ShieldCheckIcon className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">PolicyPulse</h1>
            </div>
            <div className="flex space-x-4">
              <Link
                to="/login"
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Sign In
              </Link>
              <Link
                to="/login"
                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Secure Your Cloud with
            <span className="text-primary-600"> AI-Powered</span> Policies
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            PolicyPulse helps security teams automate the creation, implementation, and maintenance 
            of cloud security policies by synthesizing threat intelligence, cloud service metadata, and usage data.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-medium flex items-center justify-center"
            >
              Start Free Trial
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <button className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3 rounded-lg text-lg font-medium">
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything You Need for Cloud Security
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From AI-powered policy generation to automated compliance monitoring, 
            PolicyPulse provides all the tools your security team needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose PolicyPulse?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join hundreds of security teams who trust PolicyPulse to protect their cloud infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckIcon className="h-6 w-6 text-success-600 mt-0.5" />
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Use Cases Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How Teams Use PolicyPulse
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how security teams are transforming their cloud security operations.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {useCase.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {useCase.description}
              </p>
              <div className="space-y-2">
                {useCase.steps.map((step, stepIndex) => (
                  <div key={stepIndex} className="flex items-start space-x-2">
                    <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2 py-1 rounded-full">
                      {stepIndex + 1}
                    </span>
                    <span className="text-sm text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Cloud Security?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join security teams worldwide who trust PolicyPulse to protect their cloud infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-white text-primary-600 hover:bg-gray-50 px-8 py-3 rounded-lg text-lg font-medium flex items-center justify-center"
            >
              Start Free Trial
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <button className="border border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 rounded-lg text-lg font-medium">
              Contact Sales
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <ShieldCheckIcon className="h-5 w-5 text-white" />
              </div>
              <span className="text-white font-semibold">PolicyPulse</span>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Support</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 PolicyPulse. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
} 