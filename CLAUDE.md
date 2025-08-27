# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the "Kıvılcım Akıllı Mentor Eşleştirme Platformu" (Spark Smart Mentor Matching Platform) - a Next.js web application designed to connect women seeking career mentorship (mentees) with experienced women leaders (mentors) using AI-powered matching.

## Development Commands

- `npm run dev` - Start development server (runs on http://localhost:3000)
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint to check code quality

## Tech Stack & Architecture

- **Framework**: Next.js 15.5.2 with React 19.1.0
- **Language**: TypeScript with strict mode enabled
- **Styling**: CSS Modules (see `src/app/page.module.css`)
- **Fonts**: Geist Sans and Geist Mono from Google Fonts
- **Linting**: ESLint with Next.js recommended config
- **Planned Additions** (from PRD):
  - UI Library: Chakra UI
  - Backend: Node.js with Express.js
  - Database: Firebase (Authentication + Firestore)
  - AI: Google Gemini API for mentor-mentee matching
  - Hosting: Firebase Hosting

## Project Structure

```
src/app/                    # Next.js App Router
├── layout.tsx             # Root layout with fonts and metadata
├── page.tsx               # Homepage component
├── globals.css            # Global styles
└── page.module.css        # Homepage-specific styles
```

## Key Features (From PRD)

The platform will include:
1. User registration and profile creation for mentors/mentees
2. AI-powered mentor matching based on career goals and skills
3. Request system for mentorship connections
4. Contact information sharing after successful matches

## Design Guidelines

- Color palette: Cream (Soft White), Navy Blue, and Teal tones
- Modern, minimal design approach
- Fully responsive (mobile and desktop)
- Focus on accessibility and intuitive user flows

## Configuration Notes

- TypeScript configured with Next.js plugin and path aliases (`@/*` maps to `./src/*`)
- ESLint extends Next.js core web vitals and TypeScript configurations
- Project uses ES2017 target with modern module resolution