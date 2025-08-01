# PolicyPulse Architecture Documentation

## Table of Contents
1. [Project Structure](#project-structure)
2. [Tech Stack](#tech-stack)
3. [Microservices Architecture](#microservices-architecture)
4. [User Journey Flow Diagrams](#user-journey-flow-diagrams)
5. [Service Interactions](#service-interactions)
6. [Data Flow](#data-flow)
7. [Security Architecture](#security-architecture)
8. [Deployment Architecture](#deployment-architecture)
9. [Development Setup](#development-setup)

## Project Structure

```
policypulse/
├── frontend/                          # React TypeScript Application
│   ├── src/
│   │   ├── components/               # Reusable UI components
│   │   │   ├── Layout.tsx           # Main layout with sidebar
│   │   │   └── ProtectedRoute.tsx   # Authentication guard
│   │   ├── contexts/                 # React contexts
│   │   │   ├── AuthContext.tsx      # Authentication state
│   │   │   └── NotificationContext.tsx # Notifications
│   │   ├── pages/                   # Page components
│   │   │   ├── Intro.tsx            # Landing page
│   │   │   ├── Login.tsx            # Authentication
│   │   │   ├── Dashboard.tsx        # Main dashboard
│   │   │   ├── Policies.tsx         # Policy management
│   │   │   ├── PolicyEditor.tsx     # Policy creation/editing
│   │   │   ├── Services.tsx         # Cloud services
│   │   │   ├── Threats.tsx          # Threat intelligence
│   │   │   ├── Settings.tsx         # User settings
│   │   │   └── Onboarding.tsx       # First-time user flow
│   │   ├── types/                   # TypeScript definitions
│   │   │   └── index.ts             # Shared types
│   │   ├── App.tsx                  # Main application
│   │   └── index.css                # Global styles
│   ├── package.json                  # Dependencies
│   ├── tailwind.config.js           # Tailwind configuration
│   └── postcss.config.js            # PostCSS configuration
├── backend/                          # FastAPI Python Application
│   ├── app/
│   │   ├── api/v1/                  # API endpoints
│   │   │   ├── api.py               # Main router
│   │   │   └── endpoints/           # Route handlers
│   │   │       ├── policies.py      # Policy CRUD
│   │   │       ├── services.py      # Cloud services
│   │   │       ├── threats.py       # Threat intelligence
│   │   │       ├── users.py         # User management
│   │   │       └── ai.py            # AI integration
│   │   ├── core/                    # Core configuration
│   │   │   ├── config.py            # Settings management
│   │   │   └── database.py          # Database connection
│   │   ├── models/                  # SQLAlchemy models
│   │   │   ├── user.py              # User model
│   │   │   ├── policy.py            # Policy model
│   │   │   ├── threat.py            # Threat model
│   │   │   └── service.py           # Service model
│   │   ├── schemas/                 # Pydantic schemas
│   │   │   └── policy.py            # Data validation
│   │   └── services/                # Business logic
│   │       └── policy_service.py    # Policy operations
│   ├── main.py                      # Application entry point
│   └── requirements.txt             # Python dependencies
├── shared/                          # Shared utilities
├── docs/                            # Documentation
├── infrastructure/                   # AWS infrastructure
├── README.md                        # Project overview
├── ARCHITECTURE.md                  # This file
├── start.sh                         # Development startup
└── PROJECT_SUMMARY.md               # Feature summary
```

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| TypeScript | 5.2.2 | Type Safety |
| Tailwind CSS | 3.3.5 | Styling |
| React Router | 6.20.1 | Client-side routing |
| React Query | 5.8.4 | Server state management |
| Supabase | 2.38.4 | Authentication |
| Framer Motion | 10.16.5 | Animations |
| Headless UI | 1.7.17 | Accessible components |
| Heroicons | 2.0.18 | Icons |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| FastAPI | 0.104.1 | Web framework |
| Python | 3.11+ | Runtime |
| SQLAlchemy | 2.0.23 | ORM |
| PostgreSQL | Latest | Primary database |
| Redis | 5.0.1 | Caching & queues |
| Celery | 5.3.4 | Background tasks |
| OpenAI | 1.3.7 | AI integration |
| Boto3 | 1.34.0 | AWS SDK |
| Pydantic | 2.5.0 | Data validation |

### Infrastructure
| Service | Purpose |
|---------|---------|
| AWS Lambda | Serverless functions |
| Aurora Serverless | Database |
| S3 | File storage |
| EventBridge | Workflow orchestration |
| CloudWatch | Monitoring |
| API Gateway | API management |

## Microservices Architecture

### Service Breakdown

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[React Frontend]
    end
    
    subgraph "API Gateway"
        API[FastAPI Gateway]
    end
    
    subgraph "Core Services"
        AUTH[Authentication Service]
        POLICY[Policy Management Service]
        THREAT[Threat Intelligence Service]
        AI[AI Integration Service]
        CLOUD[Cloud Services Service]
    end
    
    subgraph "External Services"
        SUPABASE[Supabase Auth]
        OPENAI[OpenAI GPT-4]
        AWS[AWS Services]
        GITHUB[GitHub API]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL)]
        CACHE[(Redis)]
        STORAGE[(S3)]
    end
    
    UI --> API
    API --> AUTH
    API --> POLICY
    API --> THREAT
    API --> AI
    API --> CLOUD
    
    AUTH --> SUPABASE
    AI --> OPENAI
    CLOUD --> AWS
    POLICY --> GITHUB
    
    AUTH --> DB
    POLICY --> DB
    THREAT --> DB
    CLOUD --> DB
    
    AI --> CACHE
    POLICY --> CACHE
```

### Service Responsibilities

#### 1. Authentication Service
- **Purpose**: User authentication and authorization
- **Technologies**: Supabase Auth, JWT tokens
- **Responsibilities**:
  - User registration and login
  - Role-based access control
  - Session management
  - Password reset functionality

#### 2. Policy Management Service
- **Purpose**: CRUD operations for security policies
- **Technologies**: FastAPI, SQLAlchemy, PostgreSQL
- **Responsibilities**:
  - Policy creation and editing
  - Version control
  - Review workflows
  - CloudFormation template generation

#### 3. Threat Intelligence Service
- **Purpose**: Threat monitoring and analysis
- **Technologies**: FastAPI, external threat feeds
- **Responsibilities**:
  - Threat data ingestion
  - Threat correlation
  - Alert generation
  - Risk scoring

#### 4. AI Integration Service
- **Purpose**: AI-powered features
- **Technologies**: OpenAI GPT-4, FastAPI
- **Responsibilities**:
  - Policy generation
  - Threat analysis
  - Compliance checking
  - Risk assessment

#### 5. Cloud Services Service
- **Purpose**: Cloud infrastructure monitoring
- **Technologies**: AWS SDK, FastAPI
- **Responsibilities**:
  - Service discovery
  - Usage monitoring
  - Risk assessment
  - Compliance tracking

## User Journey Flow Diagrams

### 1. New User Onboarding Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as Auth Service
    participant D as Database
    
    U->>F: Visit landing page
    F->>U: Show intro page
    U->>F: Click "Get Started"
    F->>U: Show login page
    U->>F: Enter credentials
    F->>A: Authenticate user
    A->>D: Check user exists
    D->>A: Return user data
    A->>F: Return auth token
    F->>U: Redirect to onboarding
    U->>F: Complete onboarding steps
    F->>U: Show dashboard
```

### 2. Policy Creation Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant P as Policy Service
    participant AI as AI Service
    participant D as Database
    
    U->>F: Navigate to policies
    F->>U: Show policy list
    U->>F: Click "New Policy"
    F->>U: Show policy editor
    U->>F: Fill basic info
    U->>F: Click "Generate with AI"
    F->>AI: Request policy generation
    AI->>AI: Analyze requirements
    AI->>F: Return generated policy
    F->>U: Show generated content
    U->>F: Edit and refine
    U->>F: Click "Save"
    F->>P: Save policy
    P->>D: Store in database
    D->>P: Confirm save
    P->>F: Return success
    F->>U: Show confirmation
```

### 3. Threat Response Flow

```mermaid
sequenceDiagram
    participant T as Threat Feed
    participant TS as Threat Service
    participant AI as AI Service
    participant P as Policy Service
    participant N as Notification Service
    participant U as User
    
    T->>TS: New threat detected
    TS->>TS: Analyze threat
    TS->>AI: Request threat analysis
    AI->>AI: Assess impact
    AI->>TS: Return analysis
    TS->>P: Check affected policies
    P->>P: Identify policies
    P->>TS: Return policy list
    TS->>N: Send alert
    N->>U: Notify security team
    U->>P: Review affected policies
    P->>AI: Generate policy updates
    AI->>P: Return updates
    P->>U: Show recommendations
```

## Service Interactions

### API Communication Flow

```mermaid
graph LR
    subgraph "Client Layer"
        WEB[Web Browser]
        MOBILE[Mobile App]
    end
    
    subgraph "Load Balancer"
        LB[Application Load Balancer]
    end
    
    subgraph "API Gateway"
        GW[API Gateway]
        AUTH[Auth Middleware]
    end
    
    subgraph "Service Layer"
        USERS[User Service]
        POLICIES[Policy Service]
        THREATS[Threat Service]
        AI[AI Service]
        CLOUD[Cloud Service]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL)]
        CACHE[(Redis)]
        STORAGE[(S3)]
    end
    
    WEB --> LB
    MOBILE --> LB
    LB --> GW
    GW --> AUTH
    AUTH --> USERS
    AUTH --> POLICIES
    AUTH --> THREATS
    AUTH --> AI
    AUTH --> CLOUD
    
    USERS --> DB
    POLICIES --> DB
    THREATS --> DB
    AI --> CACHE
    CLOUD --> STORAGE
```

### Data Flow Architecture

```mermaid
graph TB
    subgraph "Data Sources"
        THREAT[Threat Feeds]
        CLOUD[Cloud APIs]
        USAGE[Usage Data]
    end
    
    subgraph "Processing Layer"
        INGEST[Data Ingestion]
        TRANSFORM[Data Transformation]
        ANALYZE[AI Analysis]
    end
    
    subgraph "Storage Layer"
        RAW[(Raw Data)]
        PROCESSED[(Processed Data)]
        CACHE[(Cache)]
    end
    
    subgraph "Application Layer"
        API[API Services]
        DASHBOARD[Dashboard]
        REPORTS[Reports]
    end
    
    THREAT --> INGEST
    CLOUD --> INGEST
    USAGE --> INGEST
    
    INGEST --> RAW
    RAW --> TRANSFORM
    TRANSFORM --> PROCESSED
    PROCESSED --> ANALYZE
    ANALYZE --> CACHE
    
    CACHE --> API
    API --> DASHBOARD
    API --> REPORTS
```

## Security Architecture

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant S as Supabase
    participant B as Backend
    participant D as Database
    
    U->>F: Login request
    F->>S: Authenticate with Supabase
    S->>S: Validate credentials
    S->>F: Return JWT token
    F->>B: API request with token
    B->>B: Validate JWT
    B->>D: Query user data
    D->>B: Return user info
    B->>F: Return response
    F->>U: Show authenticated content
```

### Authorization Matrix

| Role | Policies | Services | Threats | Settings | Admin |
|------|----------|----------|---------|----------|-------|
| Security Analyst | Read/Write | Read | Read | Read | No |
| Security Engineer | Read/Write | Read/Write | Read/Write | Read/Write | No |
| Security Manager | Read/Write | Read/Write | Read/Write | Read/Write | Partial |
| Admin | Full Access | Full Access | Full Access | Full Access | Yes |

## Deployment Architecture

### Development Environment

```mermaid
graph LR
    subgraph "Local Development"
        FE[Frontend:3000]
        BE[Backend:8000]
        DB[(PostgreSQL)]
        REDIS[(Redis)]
    end
    
    FE --> BE
    BE --> DB
    BE --> REDIS
```

### Production Environment

```mermaid
graph TB
    subgraph "CDN"
        CF[CloudFront]
    end
    
    subgraph "Load Balancer"
        ALB[Application Load Balancer]
    end
    
    subgraph "ECS Cluster"
        FE[Frontend Container]
        BE[Backend Container]
    end
    
    subgraph "Database"
        AURORA[Aurora Serverless]
    end
    
    subgraph "Cache"
        ELASTICACHE[ElastiCache Redis]
    end
    
    subgraph "Storage"
        S3[S3 Bucket]
    end
    
    CF --> ALB
    ALB --> FE
    ALB --> BE
    BE --> AURORA
    BE --> ELASTICACHE
    BE --> S3
```

## Development Setup

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL
- Redis (optional)

### Quick Start
```bash
# Clone repository
git clone <repository-url>
cd policypulse

# Start development environment
./start.sh

# Access applications
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Environment Variables

#### Frontend (.env)
```bash
VITE_API_URL=http://localhost:8000
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### Backend (.env)
```bash
DATABASE_URL=postgresql://user:password@localhost/policypulse
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
```

## Key Features Overview

### 1. AI-Powered Policy Generation
- Uses OpenAI GPT-4 for intelligent policy creation
- Analyzes threat intelligence and usage patterns
- Generates compliant security policies
- Creates CloudFormation templates

### 2. Threat Intelligence Integration
- Real-time threat feed monitoring
- AI-powered threat analysis
- Automated policy updates
- Risk scoring and prioritization

### 3. Cloud Service Management
- Multi-cloud service monitoring
- Usage pattern analysis
- Risk assessment
- Compliance tracking

### 4. Enterprise Integrations
- GitHub/GitLab repository integration
- AWS service monitoring
- Slack/Teams notifications
- SSO authentication

### 5. Advanced Analytics
- Policy effectiveness metrics
- Compliance reporting
- Risk trend analysis
- Performance dashboards

## Performance Considerations

### Frontend Optimization
- Code splitting with React Router
- Lazy loading of components
- Optimized bundle size
- CDN for static assets

### Backend Optimization
- Database connection pooling
- Redis caching for frequent queries
- Async processing with Celery
- API response compression

### Scalability
- Horizontal scaling with containers
- Database read replicas
- CDN for global distribution
- Auto-scaling based on load

---

*This architecture documentation provides a comprehensive overview of the PolicyPulse application structure, helping developers understand the system design and implementation details.* 