
# ADR-001: Deployment Strategy

- Status: Accepted
- Date: 2026-12-01
- Scope: Backend Infrastructure

## Context

The Financial Analytics API is a NestJS application
designed to support an Angular-based financial analytics
and market simulation platform.

The project must operate within the existing Hostinger
Premium hosting plan without additional infrastructure
costs.

Automatic deployment is not available under the current
hosting configuration.

## Decision

Adopt a Continuous Integration and Continuous Delivery
strategy with manual production deployment.

GitHub Actions will be responsible for:

- Dependency installation.
- Formatting validation.
- Static code analysis.
- TypeScript validation.
- Unit testing.
- E2E testing.
- Production compilation.
- Deployment package generation.

Production deployment will be performed manually
using the validated deployment artifact.

## Alternatives Considered

### Automatic Deployment to Hostinger

Rejected because it is not available under the
current hosting configuration.

### External Hosting Provider

Render and Koyeb remain potential alternatives
if Hostinger cannot support the application runtime.

### Manual Deployment with Automated Quality Gates

Accepted because it balances engineering quality,
infrastructure constraints, and operational costs.

## Consequences

### Positive

- Automated quality validation.
- Explicit production release control.
- Reproducible deployment packages.
- Independent infrastructure strategy.
- No additional hosting costs within current limits.

### Negative

- Manual production deployment.
- Additional release verification steps.
- Potential human error during deployment.

## Quality Controls

Every production release must:

1. Originate from the protected main branch.
2. Pass all required CI checks.
3. Be associated with an identifiable commit.
4. Use a validated deployment package.
5. Pass production smoke tests.

## Validation Status

The production deployment process must be verified
through the infrastructure Technical Spike.

## Future Considerations

- Automated deployment when supported.
- Versioned GitHub Releases.
- Deployment rollback strategy.
- Infrastructure monitoring.
