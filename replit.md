# EduCore Platform

## Overview

EduCore Platform is a complete educational activity system built on a Core-Template architecture that enables scalable, interactive learning experiences. The platform separates core functionality from individual activity templates, allowing templates to be independently developed, deployed, and experimented with while maintaining security and performance standards.

**Current Status:** MVP Complete and Functional
- Teacher Console with full CRUD operations for templates, activities, and experiments
- Secure template sandbox with iframe isolation and PostMessage communication
- Google Drive integration for dynamic resource management with version-based caching
- A/B experimentation framework with traffic splitting and confidence scoring
- Diagnostics dashboard for performance monitoring
- Material Design 3 aesthetic with educational focus

The system supports dual interfaces for teachers and students, A/B experimentation for optimization, and integration with Google Drive for dynamic resource management. It's designed for low-spec devices and mobile WebView environments with a focus on accessibility and performance.

**Recent Changes (October 20, 2025):**
- Implemented secure PostMessage communication with origin validation
- Added environment-aware CSP middleware (strict in production, relaxed in dev)
- Created activity detail page with template sandbox
- Added 5 sample activities and comprehensive mock data
- Fixed template file serving from server/public/templates
- Completed end-to-end testing with successful verification

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React + TypeScript** with Vite for fast development and builds
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query** for server state management and caching
- **Shadcn/ui + Radix UI** for accessible, composable components
- **Tailwind CSS** with custom design tokens following Material Design 3 principles

**Design System:**
- Material Design 3-inspired color palette with educational focus
- Light/dark theme support with WCAG AAA contrast compliance (7:1)
- Custom CSS variables for consistent theming across templates
- Inter font family for UI, optimized for readability on low-spec devices

**Component Organization:**
- Atomic design pattern with reusable UI components in `/client/src/components/ui`
- Feature-specific components for activities, templates, experiments, diagnostics
- Path aliases (`@/`, `@shared/`, `@assets/`) for clean imports

### Backend Architecture

**Technology Stack:**
- **Express.js** server with TypeScript
- **Drizzle ORM** with PostgreSQL (via Neon serverless)
- Session-based storage using `connect-pg-simple`

**API Design:**
- RESTful endpoints under `/api/*` namespace
- Resource-based routes for templates, activities, experiments, attempts
- Standardized error handling middleware
- Request/response logging for debugging

**Core Services:**
- **Storage Layer:** Abstracted database operations through `IStorage` interface
- **Cache Service:** In-memory caching with version tracking for resource manifests
- **Drive Service:** Google Drive integration for dynamic resource loading

### Core-Template Contract

**Isolation Model:**
- Templates loaded in sandboxed iframes with strict CSP policies
- PostMessage API for secure cross-origin communication
- Four-method contract: `init()`, `render()`, `onEvent()`, `dispose()`

**Template Lifecycle:**
1. Template signals readiness via `template:ready` message
2. Core initializes with activity data via `core:init` message
3. Template emits events via `template:event` for user interactions
4. Core handles cleanup on unmount via `dispose()`

**Security Guardrails:**
- Sandbox attributes on iframes prevent unsafe operations
- CSP allows `unsafe-inline` and `unsafe-eval` only for templates (isolated from core)
- Origin validation on all PostMessage events
- Templates cannot access parent window or other templates

### Database Schema

**Core Tables:**
- **users:** Authentication (id, username, password)
- **templates:** Template definitions (id, name, version, status, bundleUrl, contractVersion)
- **activities:** Template instances with specific data (id, templateId, title, difficulty, duration, data)
- **experiments:** A/B test configurations (id, name, description, enabled, confidence, variants)
- **attempts:** User interaction records (id, activityId, userId, score, completed, startedAt, completedAt)

**Resource Management:**
- **resourceManifest:** JSON structure mapping logical IDs to Google Drive files with versioning

### Resource Management System

**Google Drive Integration:**
- OAuth2 authentication via Replit Connectors
- Dynamic resource manifest linking Drive fileIds to logical resource IDs
- Automatic cache invalidation when manifest version changes
- Support for images, audio, and text resources with language variants

**Caching Strategy:**
- Version-based cache keys prevent stale data
- TTL of 1 hour for manifest entries
- Manual cache invalidation endpoint for immediate updates
- Fallback to last known good version on network failures

### A/B Experimentation Framework

**Features:**
- Per-experiment enable/disable toggles
- Traffic splitting between variants
- Confidence scoring for statistical significance
- Template-level and activity-level experiment support

**Data Collection:**
- Attempt records track completion rates, scores, and timing
- Diagnostics track error rates, load times, and dropout rates per template

## External Dependencies

### Database
- **Neon Serverless PostgreSQL:** Cloud-hosted database accessed via `@neondatabase/serverless`
- Connection managed through `DATABASE_URL` environment variable
- Schema migrations via Drizzle Kit

### Google Services
- **Google Drive API v3:** Resource storage and retrieval
- **Google Fonts:** Inter, Lexend, and JetBrains Mono fonts via CDN
- **OAuth2 via Replit Connectors:** Simplified authentication flow

### UI Component Library
- **Radix UI Primitives:** Accessible headless components (dialogs, popovers, dropdowns, etc.)
- **Shadcn/ui:** Pre-styled component collection built on Radix
- **Lucide React:** Icon library for consistent iconography

### Development Tools
- **Replit-specific plugins:** Runtime error overlay, cartographer, dev banner
- **Vite:** Build tool and dev server
- **ESBuild:** Production server bundling
- **Drizzle Kit:** Database schema management and migrations

### Supporting Libraries
- **date-fns:** Date manipulation and formatting
- **react-hook-form + zod:** Form validation with type safety
- **embla-carousel:** Touch-friendly carousels
- **cmdk:** Command palette/search interface
- **vaul:** Drawer/bottom sheet component
- **input-otp:** One-time password input component