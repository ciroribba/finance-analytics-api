
# Financial Analytics API

A modular REST API designed to support a financial analytics
and market simulation platform.

The project focuses on software architecture, API contract
design, financial data simulation, and engineering quality.

> Current status: Infrastructure validation (Technical Spike).
> Financial data simulation is planned for upcoming releases.

## Technology Stack

- NestJS 11
- TypeScript (Strict Mode)
- Node.js 24 LTS
- pnpm
- Swagger / OpenAPI
- Jest
- Supertest
- ESLint
- Prettier

## Architecture

The application follows a modular architecture based on:

- Separation of concerns
- Dependency injection
- Typed API contracts
- Environment-based configuration
- API versioning
- Automated testing

## Getting Started

### Requirements

- Node.js 24.x
- pnpm 10.15.0

### Installation

```bash
pnpm install --frozen-lockfile
cp .env.example .env
```

### Development

```bash
pnpm start:dev
```

The API is available at:

http://localhost:3000/api/v1

## API Documentation

- Swagger UI: http://localhost:3000/docs
- OpenAPI JSON: http://localhost:3000/docs-json

### Available Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/v1/health | API health status |

## Quality Engineering

```bash
pnpm test
pnpm test:e2e
pnpm test:cov
pnpm lint:check
pnpm typecheck
pnpm quality
```

The quality gate validates formatting, linting, TypeScript
types, unit tests, E2E tests, and production compilation.

## Environment Variables

See `.env.example` for the required configuration.

Environment-specific values must not be committed
to the repository.

## Production Build

```bash
pnpm build
pnpm start:prod
```

## Production Environment

The API is deployed on Hostinger Premium using
a Node.js 24 runtime.

### Public Endpoints

| Resource | URL |
| --- | --- |
| Health API | https://api-finance.cirodaniel.com/api/v1/health |
| Swagger UI | https://api-finance.cirodaniel.com/docs |
| OpenAPI JSON | https://api-finance.cirodaniel.com/docs-json |

### Engineering Workflow

The project uses a protected main branch and a
pull request-based development workflow.

All changes must pass the automated quality gate
before integration.

GitHub Actions validates code quality and production
compilation, while Hostinger manages application
deployment through its native GitHub integration.

Manual deployment packages remain a fallback option.

Architecture decisions are documented in
`docs/technical-decisions/`.


## Roadmap

- [x] NestJS application foundation
- [x] Environment configuration
- [x] Health API
- [x] Swagger / OpenAPI
- [x] Unit testing
- [x] E2E testing
- [x] Quality gate
- [x] GitHub repository rulesets
- [x] Pull request-based workflow
- [x] Continuous integration
- [x] Production deployment
- [x] HTTPS configuration
- [x] CORS configuration and validation
- [x] Production smoke testing
- [x] Continuous deployment
- [ ] Angular integration
- [ ] Financial simulation engine
- [ ] Historical market data
- [ ] Portfolio analytics
- [ ] Risk metrics
- [ ] Market scenario simulation


## Data Disclaimer

This project is intended for educational purposes and
technical demonstration.

Future financial datasets will be synthetic and must not
be interpreted as real market information or investment advice.
