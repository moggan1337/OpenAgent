# OpenAgent

> 🤖 Autonomous AI coding agent - plans, executes, and ships code independently

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)](package.json)
[![TypeScript](https://img.shields.io/badge/typescript-5.0-blue.svg)](package.json)
[![Stars](https://img.shields.io/github/stars/moggan1337/OpenAgent)](https://github.com/moggan1337/OpenAgent/stargazers)
[![Last Commit](https://img.shields.io/github/last-commit/moggan1337/OpenAgent)](https://github.com/moggan1337/OpenAgent/commits)

## 🚀 Overview

OpenAgent is a fully autonomous AI coding agent that goes beyond assistance - it **plans, executes, and ships code independently**. Given a high-level task, it breaks it down, implements it, tests it, and can even deploy it without human intervention.

### Why OpenAgent?

| Traditional Workflow | OpenAgent |
|---------------------|-----------|
| Human writes code | Agent writes code |
| Manual testing | Automated testing |
| Human deployment | Agent deployment |
| Multiple tools | Single agent |
| Slow iteration | Fast autonomous iteration |

## ✨ Features

### 🧠 Autonomous Planning

- **Task Decomposition** - Breaks complex tasks into executable steps
- **Dependency Analysis** - Understands what needs to change
- **Risk Assessment** - Evaluates impact and potential issues
- **Execution Planning** - Creates optimal implementation plan

### ⚡ Autonomous Execution

- **Code Generation** - Writes complete, working code
- **File Operations** - Creates, modifies, deletes files
- **Terminal Commands** - Runs build tools, tests, linters
- **Git Operations** - Commits, branches, merges

### 🔄 Self-Correction

- **Error Recovery** - Detects failures and retries intelligently
- **Test-Driven** - Writes and runs tests automatically
- **Validation** - Validates output before proceeding
- **Rollback** - Can revert changes if needed

### 🚀 Deployment

- **Docker** - Builds and pushes containers
- **CI/CD** - Creates GitHub Actions workflows
- **Cloud Deploy** - AWS, GCP, Azure integration
- **Health Checks** - Verifies deployment success

## 📦 Installation

### Prerequisites

- Node.js 18+
- Git
- Docker (optional, for containerization)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/moggan1337/OpenAgent.git
cd OpenAgent

# Install dependencies
npm install

# Build
npm run build

# Run autonomously
npm start -- "Create a REST API for a todo app with Express"
```

## 💻 Usage

### CLI

```bash
# Basic task
openagent "Create a React login form"

# Complex task
openagent "Build a full-stack blog with authentication, markdown support, and comments"

# With deployment
openagent "Create a Dockerized Node.js API and deploy to AWS" --deploy aws

# Interactive mode
openagent --interactive
```

### Programmatic

```typescript
import { OpenAgent, Task } from 'openagent';

const agent = new OpenAgent({
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
});

const task = new Task({
  description: 'Create a REST API for user management',
  requirements: [
    'User CRUD operations',
    'JWT authentication',
    'PostgreSQL database'
  ],
  deploy: true
});

const result = await agent.execute(task);

console.log(result.success);      // true
console.log(result.artifacts);    // Generated files
console.log(result.deployment);   // Deployment info
```

## 🎯 How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                    USER REQUEST                              │
│         "Build a user authentication system"                │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    PLANNING PHASE                           │
│  1. Analyze request                                        │
│  2. Decompose into subtasks                                 │
│  3. Identify dependencies                                   │
│  4. Create execution plan                                   │
│  5. Assess risks and requirements                          │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   EXECUTION PHASE                          │
│                                                              │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐                │
│   │ Planner  │→ │ Executor │→ │ Validator │                │
│   │  Agent  │  │  Agent   │  │  Agent   │                │
│   └──────────┘  └──────────┘  └──────────┘                │
│        ↑              │              │                       │
│        └──────────────┴──────────────┘                       │
│                   (Self-Correction Loop)                     │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT PHASE                         │
│  1. Build artifacts                                        │
│  2. Create Docker/CI configs                              │
│  3. Deploy to target                                       │
│  4. Verify deployment                                     │
│  5. Report results                                       │
└─────────────────────────────────────────────────────────────┘
```

## 🏗️ Architecture

```
OpenAgent/
├── src/
│   ├── core/           # Core agent logic
│   │   ├── agent.ts    # Main agent orchestration
│   │   ├── planner.ts  # Task planning
│   │   ├── executor.ts  # Command execution
│   │   └── validator.ts # Output validation
│   ├── brain/          # AI integration
│   │   ├── mind.ts     # AI brain
│   │   ├── planner.ts  # Planning engine
│   │   └── critic.ts   # Self-critique
│   ├── tools/          # Tool system
│   │   ├── file.ts     # File operations
│   │   ├── bash.ts     # Terminal commands
│   │   ├── git.ts      # Git operations
│   │   ├── docker.ts   # Docker operations
│   │   └── deploy.ts   # Deployment tools
│   ├── memory/         # Memory system
│   │   ├── context.ts  # Context management
│   │   └── history.ts  # Task history
│   ├── skills/         # Built-in skills
│   └── utils/          # Utilities
├── config/             # Configuration
└── tests/              # Tests
```

## 🔧 Configuration

### Environment Variables

```bash
# AI Provider (required)
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
MINIMAX_API_KEY=sk-...

# Deployment
DOCKER_USERNAME=user
DOCKER_PASSWORD=pass
AWS_ACCESS_KEY=xxx
AWS_SECRET_KEY=xxx

# OpenAgent
OPENAGENT_VERBOSE=true
OPENAGENT_MAX_ITERATIONS=50
OPENAGENT_TIMEOUT=300000
```

### Configuration File

```json
{
  "agent": {
    "provider": "anthropic",
    "model": "claude-opus-4-20250514",
    "temperature": 0.7,
    "maxTokens": 8192
  },
  "execution": {
    "maxIterations": 50,
    "timeout": 300000,
    "selfCorrect": true,
    "verbose": true
  },
  "deployment": {
    "defaultTarget": "docker",
    "verifyHealth": true,
    "rollbackOnFailure": true
  },
  "safety": {
    "confirmDestructive": true,
    "allowDelete": false,
    "maxFileChanges": 100
  }
}
```

## 🤖 Agents

### Planner Agent

Breaks down complex tasks into executable steps:

```typescript
const plan = await planner.createPlan(task);

// Output:
// [
//   { step: 1, action: 'create', target: 'src/models/User.ts', deps: [] },
//   { step: 2, action: 'create', target: 'src/routes/auth.ts', deps: [1] },
//   { step: 3, action: 'create', target: 'src/middleware/auth.ts', deps: [1] },
//   { step: 4, action: 'update', target: 'src/app.ts', deps: [2, 3] },
//   { step: 5, action: 'test', target: 'auth.test.ts', deps: [4] }
// ]
```

### Executor Agent

Executes each step:

```typescript
const result = await executor.execute(step);

// Handles:
// - File creation/modification
// - Terminal commands
// - Git operations
// - Package installations
```

### Validator Agent

Validates output and self-corrects:

```typescript
const validation = await validator.validate(step, result);

// Checks:
// - Syntax correctness
// - Test pass/fail
// - Type checking
// - Linting
```

### Critic Agent

Reviews and suggests improvements:

```typescript
const critique = await critic.review(code);

// Provides:
// - Security concerns
// - Performance suggestions
// - Best practice recommendations
```

## 📋 Task Examples

### Example 1: Simple Feature

```bash
openagent "Add user avatar upload to the profile page"
```

**Agent will:**
1. Find relevant files
2. Add upload component
3. Create backend endpoint
4. Update database schema
5. Add tests
6. Commit changes

### Example 2: Complex System

```bash
openagent "Build a real-time chat application with WebSockets"
```

**Agent will:**
1. Create project structure
2. Set up WebSocket server
3. Build frontend components
4. Implement room management
5. Add authentication
6. Create CI/CD pipeline
7. Deploy to cloud

### Example 3: Full Deployment

```bash
openagent "Containerize and deploy the API to Kubernetes"
```

**Agent will:**
1. Create Dockerfile
2. Write Kubernetes manifests
3. Set up Helm chart
4. Configure ingress
5. Deploy to cluster
6. Run health checks
7. Report endpoints

## 🔒 Safety Features

| Feature | Description |
|---------|-------------|
| **Confirmation** | Prompts before destructive actions |
| **Dry Run** | Preview changes without executing |
| **Rollback** | Revert failed deployments |
| **Limits** | Cap on file changes per task |
| **Auditing** | Log all actions taken |

## 🧪 Development

### Build

```bash
npm run build
```

### Test

```bash
npm test
```

### Run Locally

```bash
npm start -- "Your task here"
```

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Add tests for new features
4. Ensure tests pass
5. Submit a Pull Request

## 📋 Roadmap

### v1.0 (Current)
- [x] Core agent architecture
- [x] Basic task execution
- [x] Self-correction loop
- [ ] Complex task support

### v1.1
- [ ] Multi-agent collaboration
- [ ] Vision/coding combined
- [ ] Advanced deployment

### v2.0
- [ ] Fully autonomous feature development
- [ ] Team coordination
- [ ] Self-improving capabilities

## 🐛 Troubleshooting

### Agent Not Responding

```bash
# Check API key
echo $ANTHROPIC_API_KEY

# Increase timeout
OPENAGENT_TIMEOUT=600000 npm start -- "task"
```

### Execution Failures

```bash
# Enable verbose mode
OPENAGENT_VERBOSE=true npm start -- "task"
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Built with TypeScript + Node.js
- Powered by Claude and GPT models
- Inspired by autonomous agents research

## 🔗 Related Projects

- [ArtisanCode](https://github.com/moggan1337/ArtisanCode) - AI coding assistant
- [SwarmCoder](https://github.com/moggan1337/SwarmCoder) - Multi-agent code generation
- [DevMind](https://github.com/moggan1337/DevMind) - Self-hostable AI IDE
- [CodeForge](https://github.com/moggan1337/CodeForge) - Code review platform

---

<p align="center">
  Built with ❤️ for the developer community<br>
  <a href="https://github.com/moggan1337">@moggan1337</a>
</p>
