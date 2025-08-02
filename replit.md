# Overview

This is a professional portfolio website for a full-stack developer built as a modern single-page application. The site showcases the developer's skills, projects, and experience through an elegant, responsive design. It features a complete contact form with backend processing, smooth navigation between sections, and a modern tech stack including React, TypeScript, and Tailwind CSS. The application demonstrates best practices in web development with a clean component architecture and integrated UI framework.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for type safety and modern component development
- **Single-page application** using Wouter for client-side routing
- **Component-based architecture** with reusable UI components organized in a clean structure
- **Shadcn/ui component library** providing consistent, accessible UI elements with Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom CSS variables for theming
- **TanStack Query** for server state management and API request handling

## Backend Architecture
- **Express.js server** providing RESTful API endpoints
- **TypeScript** throughout the entire application for consistent type safety
- **In-memory storage** using a simple Map-based implementation for development/demo purposes
- **Structured error handling** with proper HTTP status codes and user-friendly messages
- **Request logging middleware** for API monitoring and debugging

## Build and Development Setup
- **Vite** as the build tool and development server for fast hot module replacement
- **ESBuild** for production bundling of the server code
- **Replit-specific plugins** for error overlay and cartographer integration
- **Path aliases** configured for clean imports (@/, @shared/, @assets/)

## Database and Schema Design
- **Drizzle ORM** configured for PostgreSQL with type-safe database operations
- **Shared schema definitions** using Zod for runtime validation and TypeScript types
- **Contact messages table** with proper constraints and validation rules
- **Migration support** through Drizzle Kit for database schema management

## Styling and UI Framework
- **Tailwind CSS** with custom configuration for consistent design system
- **CSS custom properties** for theme variables supporting light/dark modes
- **Responsive design** with mobile-first approach
- **Inter font family** loaded from Google Fonts for professional typography
- **Component variants** using class-variance-authority for consistent styling patterns

## Form Handling and Validation
- **React Hook Form** with Zod resolvers for type-safe form validation
- **Shared validation schemas** between frontend and backend using Drizzle-Zod
- **Real-time form validation** with proper error messaging
- **Toast notifications** for user feedback on form submissions

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless** - PostgreSQL database driver optimized for serverless environments
- **drizzle-orm** and **drizzle-kit** - Type-safe ORM with migration support
- **@tanstack/react-query** - Server state management and data fetching
- **wouter** - Lightweight client-side routing for React

## UI and Component Libraries
- **@radix-ui/* components** - Comprehensive set of accessible, unstyled UI primitives
- **tailwindcss** - Utility-first CSS framework for rapid UI development
- **class-variance-authority** - Runtime type-safe component variants
- **cmdk** - Command palette component for enhanced UX

## Form and Validation
- **react-hook-form** with **@hookform/resolvers** - Performant form library
- **zod** - Runtime type validation and schema definition
- **drizzle-zod** - Integration between Drizzle ORM and Zod validation

## Development and Build Tools
- **vite** with **@vitejs/plugin-react** - Fast build tool and development server
- **typescript** - Static type checking throughout the application
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error display for Replit environment
- **@replit/vite-plugin-cartographer** - Development tools integration

## Utility Libraries
- **date-fns** - Modern JavaScript date utility library
- **clsx** and **tailwind-merge** - Conditional CSS class management
- **lucide-react** - Consistent icon library for React applications
- **nanoid** - Secure URL-friendly unique string ID generator