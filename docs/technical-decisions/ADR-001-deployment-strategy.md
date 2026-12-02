
# ADR-001: Deployment Strategy

- Status: Accepted
- Last updated: 2026-12-02
- Scope: Backend Infrastructure

## Context

The Financial Analytics API is a NestJS application
designed to support an Angular-based financial analytics
and market simulation platform.

The project must operate within the existing Hostinger
Premium hosting plan without additional infrastructure
costs.

The initial deployment strategy assumed that automatic
deployment was unavailable.

During the infrastructure Technical Spike, Hostinger
successfully deployed the application through its native
GitHub integration.

## Decision

Adopt a CI/CD strategy based on GitHub Actions and
Hostinger's native GitHub integration.

GitHub Actions is responsible for:

- Dependency installation.
- Formatting validation.
- Static code analysis.
- TypeScript validation.
- Unit testing.
- E2E testing.
- Production compilation.

Hostinger is responsible for:

- Repository integration.
- Dependency installation.
- Application compilation.
- Production runtime management.
- Environment configuration.
- HTTPS availability.

Automatic deployment from the protected main branch
has been successfully validated.

Hostinger automatically detects repository changes
and deploys the application without manual intervention.

Manual ZIP deployment remains a fallback option.

## Production Configuration

| Setting | Value |
| --- | --- |
| Hosting | Hostinger Premium |
| Framework | NestJS |
| Runtime | Node.js 24.x |
| Package manager | pnpm |
| Source branch | main |
| Build command | pnpm run build |
| Output directory | dist |

## Quality Controls

Every change intended for production must:

1. Be developed in a separate branch.
2. Be submitted through a pull request.
3. Pass all required CI checks.
4. Be merged into the protected main branch.
5. Pass production smoke tests after deployment.

## Known Limitations

Hostinger may initiate deployment immediately after
a merge into main.

Deployment is not explicitly gated by the post-merge
GitHub Actions execution.

The required pre-merge quality gate mitigates this risk.

- Automatic deployment may experience a delay between
  the GitHub merge and deployment initialization.
- GitHub Actions and Hostinger deployment executions
  are independent.
- Deployment artifacts are no longer generated during
  regular CI executions.

## Alternatives Considered

### Manual ZIP Deployment

Retained as a fallback strategy.

### External Hosting Provider

Render and Koyeb remain infrastructure alternatives
if Hostinger limitations affect future requirements.

## Consequences

### Positive

- Automated code quality validation.
- Reduced deployment overhead.
- Protected production source branch.
- Independent deployment artifacts.
- No additional hosting costs within current limits.

### Negative

- Dependency on Hostinger's deployment integration.
- Limited infrastructure customization.
- Potential timing differences between CI and deployment.

## Validation Status

- [x] NestJS production deployment.
- [x] HTTPS availability.
- [x] Health API.
- [x] Swagger UI.
- [x] OpenAPI specification.
- [x] Production environment configuration.
- [x] CORS validation.
- [x] Automatic redeployment after merging into main.

## Future Considerations

- Versioned GitHub Releases.
- Deployment rollback strategy.
- Application monitoring.
- Explicit release promotion.
- Deployment observability.
- On-demand deployment artifact generation.
- Versioned release packages.
