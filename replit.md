# Professional Portfolio Website

## Overview

This is a high-end, interactive portfolio website for Boniface Chikwado Onoyima, a professional software developer and backend engineer. The application showcases modern web development skills through a fully responsive, animated design featuring custom cursor interactions, smooth animations, glassmorphism effects, and dynamic theme switching. Built with React, TypeScript, and Express.js, the portfolio demonstrates professional expertise through interactive sections including hero, about, skills, projects, experience, education, contact, and resume download functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React with TypeScript**: Single-page application using React 18 with TypeScript for type safety and component-based architecture. The application uses functional components with hooks for state management and side effects.

**Routing Strategy**: Client-side routing implemented with Wouter, a lightweight routing library. The application follows a single-page structure with smooth scrolling navigation between sections rather than traditional page-based routing.

**State Management**: Local component state using React hooks (useState, useEffect, useContext) with custom hooks for reusable logic. Theme state is managed through React Context with localStorage persistence.

**Styling System**: 
- Tailwind CSS for utility-first styling with custom design tokens
- Shadcn/ui component library for consistent UI components
- Custom CSS animations and glassmorphism effects
- CSS custom properties for theming with dark/light mode support

**Animation Framework**: Custom animation implementations using CSS transforms and transitions, with intersection observer for scroll-triggered animations. Custom cursor implementation with mouse position tracking and hover state management.

### Backend Architecture

**Express.js Server**: Node.js backend using Express.js with TypeScript for API endpoints and static file serving. Middleware includes JSON parsing, URL encoding, and request logging.

**Development Setup**: Vite development server integration for hot module replacement and development tooling. Production builds are served through Express for unified deployment.

**API Design**: RESTful API endpoints for contact form submissions and resume downloads. Error handling middleware for consistent error responses.

**File Structure**: Monorepo structure with separate client and server directories, shared schema definitions, and unified TypeScript configuration.

### Data Storage Solutions

**Database Configuration**: Drizzle ORM configured for PostgreSQL with Neon Database integration. Schema definitions use Drizzle with Zod for type-safe database operations and validation.

**In-Memory Storage**: Development storage implementation using Map-based storage for user data, with interface abstraction for easy database switching.

**Session Management**: PostgreSQL session storage configuration using connect-pg-simple for production session persistence.

### External Dependencies

**UI Component System**: Radix UI primitives for accessible, unstyled components including dialogs, dropdowns, forms, and navigation elements. Provides foundation for custom-styled components.

**Form Management**: React Hook Form with Zod validation for type-safe form handling and validation. Integrated with Shadcn/ui form components for consistent styling.

**Database & ORM**: 
- Neon Database for managed PostgreSQL hosting
- Drizzle ORM for type-safe database queries and migrations
- Drizzle Kit for database schema management and migrations

**Development Tools**: 
- Vite for fast development builds and hot module replacement
- ESBuild for production bundling
- TSX for TypeScript execution in development

**Styling & Animation**: 
- Tailwind CSS for utility-first styling
- AOS (Animate On Scroll) for scroll-triggered animations
- Custom cursor and mouse interaction libraries

**Build & Deployment**: Production build process compiles both client and server code, with static assets served through Express. Replit integration for development environment.