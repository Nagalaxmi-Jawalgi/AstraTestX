# AstraTestX: Autonomous AI-Powered Self-Healing TestOps Platform

AstraTestX is a next-generation software testing platform that utilizes AI to automate test case generation, heal broken test scripts, and orchestrate distributed executions.

## Modules

- **Requirement-to-Test Generator**: NLP-based test case generation.
- **Self-Healing Engine**: Automatic fix suggestion for broken element locators.
- **Execution Orchestrator**: Manages parallel test runs directly or via grid.
- **Analytics Dashboard**: Real-time insights and predictive analytics.

## Getting Started

1. **Prerequisites**: Docker & Docker Compose.
2. **Run Infrastructure**:
   ```bash
   docker-compose up -d
   ```

## Tech Stack
- **Backend**: FastAPI (Python), Node.js
- **Frontend**: React, TailwindCSS
- **Database**: PostgreSQL, Redis
- **AI**: OpenAI / Hugging Face Transformers
