# AarogyaSevaRajkot Platform

A scalable, multi-tenant HealthTech platform built with Next.js, PostgreSQL (via Prisma), and React Native.

## Tech Stack
- **Web**: Next.js 14, Tailwind CSS, TypeScript
- **Mobile**: React Native (Expo)
- **Database**: SQLite (Dev) / PostgreSQL (Prod), Prisma ORM
- **Monorepo**: npm workspaces

## Project Structure
- `apps/web`: Next.js Application (Website + API)
- `apps/mobile`: Expo React Native App
- `packages/database`: Shared Prisma Schema & Client
- `packages/ui`: Shared React Components

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Database (SQLite)**
   ```bash
   # Create tables
   npx prisma db push --schema=packages/database/prisma/schema.prisma
   
   # Generate Client
   npx prisma generate --schema=packages/database/prisma/schema.prisma
   
   # Seed Data (Optional - requires ts-node)
   npx ts-node packages/database/seed.ts
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   - Web: [http://localhost:3000](http://localhost:3000)
   - API: [http://localhost:3000/api/labs](http://localhost:3000/api/labs)

## Domain Simulation
- The app simulates multi-tenancy based on the domain.
- Default demo domain: `aarogyasevarajkot.in` (Rajkot City).
