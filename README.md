# PolicyPulse 🛡️

An AI-powered web application that helps security teams automate the creation, implementation, and maintenance of cloud security policies by synthesizing threat intelligence, cloud service metadata, and usage data.

## 🚀 Features

### Core Functionality
- **Dashboard**: Threat landscape and usage insights
- **Policy Creation Workspace**: AI-assisted policy drafting
- **CloudFormation Generator**: Automated template creation
- **Repository Integration**: GitHub/GitLab connectivity
- **Version Control**: Policy document management
- **Collaboration**: Inline comments and reviewer tagging

### AI Agents
- **Threat Summarization**: Analyze and summarize security threats
- **Policy Drafting**: Generate security policies based on context
- **CloudFormation Generation**: Create infrastructure templates

### User Flows
1. **General Cloud Security Policies**: Review threats → Generate policies → Publish
2. **Service-Specific Policies**: Select service → Generate tailored policy → Deploy
3. **Ongoing Policy Review**: Scheduled reviews → AI-assisted updates → Republish

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- React Query for data fetching
- Framer Motion for animations

### Backend
- Python FastAPI
- Supabase for authentication
- PostgreSQL (Aurora Serverless)
- OpenAI GPT-4 for AI features

### Infrastructure
- AWS Lambda for serverless functions
- S3 for file storage
- EventBridge for workflow orchestration
- CloudWatch for logging

## 🏗️ Project Structure

```
policypulse/
├── frontend/                 # React application
├── backend/                  # FastAPI server
├── shared/                   # Shared types and utilities
├── docs/                     # Documentation
└── infrastructure/           # AWS infrastructure code
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker (optional)

### Development Setup

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd policypulse

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
pip install -r requirements.txt
```

2. **Environment Setup:**
```bash
# Copy environment templates
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

# Configure your environment variables
```

3. **Start Development Servers:**
```bash
# Start backend (from backend directory)
uvicorn main:app --reload --port 8000

# Start frontend (from frontend directory)
npm run dev
```

## 📋 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Backend (.env)
```
DATABASE_URL=your_database_url
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
```

## 🎨 Design Principles

- **Enterprise-grade**: Professional, clean interface
- **Minimalist**: Intuitive and uncluttered UI
- **GitHub/Wiz-inspired**: Familiar patterns for technical users
- **Accessible**: WCAG 2.1 AA compliance
- **Responsive**: Works on all device sizes

## 🔮 Roadmap

### Phase 1 (Current)
- [x] Basic application structure
- [x] Authentication system
- [x] Dashboard layout
- [ ] Policy creation workspace
- [ ] AI integration

### Phase 2
- [ ] CloudFormation template generator
- [ ] Repository integration
- [ ] Version control system
- [ ] Collaboration features

### Phase 3
- [ ] Risk scoring engine
- [ ] Slack/Teams notifications
- [ ] AWS Config integration
- [ ] Multi-cloud support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary software for internal use.

---

Built with ❤️ for Security Teams 