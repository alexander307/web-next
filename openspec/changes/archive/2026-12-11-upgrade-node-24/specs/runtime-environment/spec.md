# Spec Delta

## Purpose

Определяет требования к версии Node.js в Docker-образах, package.json и CI/CD пайплайне.

## ADDED Requirements

### Requirement: Docker base image
The Docker base image MUST use Node.js 24 or later.

#### Scenario: Dockerfile base image
- **WHEN** `docker build` runs on the Dockerfile
- **THEN** the base stage uses `node:24-slim` or newer

#### Scenario: Docker dev target
- **WHEN** `docker compose up` runs for development
- **THEN** the dev container runs Node.js 24 or later

### Requirement: Package engines field
The `package.json` MUST declare Node.js 24 as the minimum runtime version.

#### Scenario: engines field presence
- **WHEN** `npm install` is executed
- **THEN** npm checks `engines.node` and requires `>=24.0.0`

#### Scenario: engines field value
- **WHEN** `package.json` is parsed
- **THEN** `engines.node` is `">=24.0.0"`

### Requirement: TypeScript type definitions
The `@types/node` package MUST be compatible with Node.js 24.

#### Scenario: @types/node version
- **WHEN** `npm install` is executed
- **THEN** `@types/node` version is `^22` or later

### Requirement: CI/CD compatibility
The CI/CD pipeline MUST build and deploy with Node.js 24.

#### Scenario: GitHub Actions Docker build
- **WHEN** GitHub Actions runs `docker build-push-action`
- **THEN** the built image uses Node.js 24

#### Scenario: Server deployment
- **WHEN** the deployed container starts
- **THEN** the container runs Node.js 24 or later
