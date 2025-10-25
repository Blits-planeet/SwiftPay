# Project V8 Payment Platform

## Overview

Project V8 is a premium payment platform built by DriftV8 for processing custom orders, Discord bots, web development services, and other digital products. The platform provides a secure, user-friendly interface for customers to browse available services, submit custom order requests, and complete payments through PayPal integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript and Vite as the build tool

**UI Component Library**: shadcn/ui (Radix UI primitives) with Tailwind CSS
- Uses the "new-york" style variant
- Material Design-inspired system with custom typography and spacing
- Comprehensive component library including forms, dialogs, cards, navigation, and data display components

**Styling System**:
- Tailwind CSS for utility-first styling
- Custom CSS variables for theme colors (light/dark mode support)
- Two primary typefaces: Inter (UI text) and Outfit (headings and brand)
- Brand-specific color treatment: "V8" always rendered in red accent color

**State Management**: 
- TanStack Query (React Query) for server state and data fetching
- React Hook Form with Zod validation for form management
- No global client state library (uses React context where needed)

**Routing**: Wouter (lightweight client-side routing)

**Key Pages**:
- Home: Landing page with hero section and feature highlights
- Orders: Display order history with filtering capabilities
- Custom Order: Multi-step form for custom service requests
- Contact: Contact form for general inquiries

### Backend Architecture

**Runtime**: Node.js with Express.js

**API Pattern**: RESTful API with JSON responses

**Request Flow**:
1. Express middleware parses JSON and URL-encoded bodies
2. Custom logging middleware tracks API requests and response times
3. Route handlers in `server/routes.ts` process requests
4. Storage layer abstracts data persistence
5. Email service handles notifications

**Storage Strategy**:
- Interface-based storage abstraction (`IStorage`)
- In-memory implementation (`MemStorage`) for development
- Designed to easily swap to database implementation (Drizzle ORM schema prepared for PostgreSQL)
- UUID-based primary keys for all entities

**Data Models**:
- Orders: Completed payment transactions
- Custom Orders: Service requests with status tracking
- Contact Submissions: Customer inquiry forms

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL via Neon serverless driver

**Database Schema** (defined in `shared/schema.ts`):
- `orders`: Stores completed transactions with customer info, amount, payment method
- `customOrders`: Tracks custom service requests with status workflow
- `contactSubmissions`: Stores contact form submissions

**Current Implementation**: In-memory storage with Map-based data structures (development mode)

**Migration Path**: Schema and configuration ready for PostgreSQL deployment with environment variable `DATABASE_URL`

**Session Management**: Connect-pg-simple for PostgreSQL-backed sessions (when database is connected)

### Authentication and Authorization

**Current State**: No authentication system implemented

**Design Considerations**: Application appears designed for public access with potential for admin panel in future
- Contact and order submission are open to all users
- No user accounts or login system currently

### External Dependencies

**Payment Processing**:
- PayPal Server SDK (@paypal/paypal-server-sdk)
- Environment-based configuration (sandbox vs production)
- Three-endpoint integration:
  - `/paypal/setup`: Load PayPal client configuration
  - `/paypal/order`: Create PayPal order
  - `/paypal/order/:orderID/capture`: Capture completed payment
- Critical constraint: PayPal integration code must not be modified (marked with strict comments)

**Email Service**:
- Simulated email service (console logging in development)
- Designed for integration with SendGrid, Mailgun, or similar services
- Two notification types:
  - Contact form submissions
  - Custom order confirmations

**Database Service**:
- Neon serverless PostgreSQL (when DATABASE_URL is configured)
- Connection pooling via @neondatabase/serverless

**Development Tools**:
- Replit integration plugins (cartographer, dev banner, runtime error overlay)
- Only active in development environment with REPL_ID present

**Font Loading**: Google Fonts (Inter and Outfit families)

**Form Validation**: Zod schemas with drizzle-zod integration for type-safe validation

**Date Handling**: date-fns library for formatting and manipulation

**UI Utilities**:
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional class composition
- cmdk for command palette functionality