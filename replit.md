# Overview

This is a React-based space salvage game where players travel between planets, collect orbital debris, and manufacture products for profit. The game features a 2D canvas-based rendering system with HTML5 Canvas, multiple game phases including planet selection and manufacturing, and a comprehensive inventory and scoring system. The application uses a full-stack architecture with Express.js backend, PostgreSQL database integration via Drizzle ORM, and modern React frontend with TypeScript.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with React 18 and TypeScript, using Vite as the build tool. The application employs a component-based architecture with game-specific components for different phases (StartScreen, PlanetSelection, GameCanvas, GameUI, ManufacturingPanel). State management is handled through Zustand stores with subscriptions, providing reactive state updates for game logic, audio controls, and inventory management.

The rendering system uses HTML5 Canvas for 2D graphics with a custom GameRenderer class that handles entity rendering (player, debris, planets) and background effects. Input handling is managed through custom React hooks for keyboard controls, enabling real-time player movement and interaction.

UI components are built using Radix UI primitives with custom styling via Tailwind CSS, following a design system approach with consistent theming and responsive layouts. The interface includes comprehensive game HUD elements, manufacturing panels, and navigation controls.

## Backend Architecture

The server uses Express.js with TypeScript in ESM format, implementing a REST API architecture. The codebase follows a modular structure with separate files for routes, storage abstraction, and Vite development integration. Currently implements an in-memory storage solution with an interface-based approach for easy database migration.

The storage layer uses an abstraction pattern with an IStorage interface, allowing for flexible backend implementations. The current MemStorage class provides CRUD operations for users with plans for PostgreSQL integration via Drizzle ORM.

## Data Storage Solutions

Database configuration is set up for PostgreSQL using Drizzle ORM with migrations support. The schema defines user tables with validation through Zod schemas. The application is configured for Neon Database hosting with environment-based connection strings.

Game state is managed client-side through Zustand stores, handling inventory tracking, scoring systems, and game phase management. Audio state and game progress are persisted in the browser session.

## Authentication and Authorization

Basic user schema is implemented with username/password fields and unique constraints. The storage interface includes methods for user creation and retrieval by username and ID. Session management infrastructure is prepared but not yet fully implemented.

## External Dependencies

The application integrates with Neon Database for PostgreSQL hosting. Audio assets are loaded from the public directory with support for MP3, OGG, and WAV formats. The game includes support for 3D graphics libraries (Three.js ecosystem) though currently using 2D canvas rendering.

Font loading uses Fontsource with Inter font family. The UI framework relies heavily on Radix UI components for accessibility and functionality. Build tools include ESBuild for production bundling and various PostCSS plugins for CSS processing.

Development features include hot module replacement via Vite, TypeScript compilation checking, and runtime error overlay for debugging. The application supports both development and production environments with different asset serving strategies.