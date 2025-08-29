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

- **Framework**: Next.js 15.5.2 with React 19.1.0 (App Router)
- **Language**: TypeScript with strict mode enabled
- **UI Library**: Chakra UI v2.8.2 (fully implemented)
- **Styling**: Chakra UI theming system with custom theme (`src/styles/theme.ts`)
- **Icons**: React Icons v5.5.0
- **Forms**: React Hook Form v7.62.0 with Yup validation
- **Auth**: Firebase Authentication v12.1.0
- **Database**: Firebase Firestore
- **AI**: Google Gemini API for mentor-mentee matching
- **Fonts**: Inter font family via @fontsource/inter
- **Animation**: Framer Motion v12.23.12

## Architecture Overview

### Core Application Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page with hero, features, how-it-works
│   ├── auth/page.tsx      # Authentication flow (login/register/role selection)
│   ├── dashboard/page.tsx # User dashboard (mentor/mentee specific)
│   ├── profile/           # Profile setup and management
│   └── api/               # API routes for matching and requests
├── components/
│   ├── auth/              # Authentication forms and role selection
│   ├── dashboard/         # Dashboard components (separate for mentor/mentee)
│   ├── layout/            # Navigation and layout components
│   ├── matching/          # Mentor suggestion and matching UI
│   ├── profile/           # Multi-step profile creation forms
│   └── providers/         # Chakra UI provider setup
├── hooks/
│   └── useAuth.tsx        # Authentication context and logic
├── services/
│   ├── firebase.ts        # Firebase configuration and initialization
│   ├── gemini.ts          # AI matching service with Google Gemini
│   ├── matching.ts        # Mentor-mentee matching algorithms
│   └── requests.ts        # Mentorship request management
├── types/                 # TypeScript interfaces and types
└── constants/             # Application constants and enums
```

### Authentication & User Flow
- **Mock Mode**: App runs in mock mode when Firebase is not configured
- **User Roles**: `mentor` | `mentee` defined in profile setup
- **Multi-step Registration**: Basic info → Role selection → Profile completion
- **Protected Routes**: Dashboard and profile pages require authentication

### Data Architecture
- **User Types**: Defined in `src/types/index.ts`
  - `User`: Base user with auth info and role
  - `MentorProfile`: Extended with expertise, mentorship areas, availability
  - `MenteeProfile`: Extended with skills needed, mentorship goals
- **Matching System**: AI-powered via Gemini API analyzing compatibility
- **Request System**: Structured workflow for mentorship connections

## Key Features

### Implemented Features
1. **Landing Page**: Hero section, features showcase, how-it-works, CTA sections
2. **Authentication System**: Login, registration, password reset with Firebase integration
3. **Role-based User System**: Separate mentor and mentee user flows
4. **Multi-step Profile Creation**: Basic info, education, career, skills forms
5. **AI-Powered Matching**: Gemini API integration for mentor-mentee compatibility
6. **Dashboard System**: Separate interfaces for mentors and mentees
7. **Request Management**: Structured mentorship request workflow

### Component Architecture Patterns
- **Form Components**: Use React Hook Form + Yup validation
- **Protected Routes**: Wrap with `ProtectedRoute` component
- **Authentication Context**: Access via `useAuth()` hook
- **Theming**: All components use Chakra UI theme tokens
- **Responsive Design**: Mobile-first with Chakra breakpoints

## Design System & UI Standards

> 📖 **Complete Design System**: For detailed design guidelines, color palettes, component examples, and usage patterns, see `DESIGN_SYSTEM.md`

### Quick Reference

**Primary Colors:**
- `navy.500` (#0f4c75) - Primary actions, headers
- `teal.500` (#26b9ad) - Accents, icons, success states  
- `gray.600` (#4b5563) - Primary text
- `cream.50` (#fefdfb) - Background

**Typography:**
- Font: Inter family
- Body: `fontSize="md"` `fontWeight="medium"`
- Headers: `fontSize="2xl"` `fontWeight="bold"` 
- Responsive: `fontSize={{ base: 'lg', md: 'xl' }}`

**Spacing:**
- Standard: `spacing={4}` (16px)
- Components: `spacing={6}` (24px)  
- Sections: `spacing={8}` (32px)
- Container: `px={{ base: 4, md: 8 }}`

**Responsive:**
- Mobile-first approach
- Breakpoints: base(0px), sm(480px), md(768px), lg(992px), xl(1280px)
- Grid: `columns={{ base: 1, sm: 2, md: 3 }}`

### Essential Patterns

**Primary Button:**
```jsx
<Button bg="navy.500" color="white" size="md" borderRadius="xl"
  _hover={{ bg: "navy.600", transform: "translateY(-2px)" }}>
```

**Standard Card:**  
```jsx
<Card bg="white" borderRadius="2xl" boxShadow="lg"
  _hover={{ boxShadow: "xl", transform: "translateY(-2px)" }}>
```

**Always Use:**
- Theme colors (never hardcoded hex)
- Standard spacing values
- Responsive breakpoint objects
- Consistent hover states

## Development Practices

### Authentication Development
- **Mock Mode**: App automatically falls back to mock auth when Firebase is not configured
- **Testing Auth**: Use mock credentials in development for quick testing
- **User Roles**: Always check `user.role` before rendering role-specific content

### Component Development
- **Import Patterns**: Use Chakra UI imports from specific packages (e.g., `@chakra-ui/react`)
- **Form Validation**: Always use Yup schemas with React Hook Form
- **Error Handling**: Implement proper error states and loading states
- **TypeScript**: Use proper typing from `src/types/index.ts`

### API Development
- **Environment Variables**: Gemini API key required for AI matching
- **Firebase Config**: Optional - app runs in mock mode without it
- **Error Responses**: Return structured error objects with proper HTTP codes

### Styling Guidelines
- **Responsive First**: Always use Chakra breakpoint objects
- **Theme Consistency**: Use theme tokens instead of hardcoded values
- **Animation Standards**: Follow established transition patterns
- **Component Spacing**: Use consistent padding/margin patterns

### Troubleshooting
- **Cache Issues**: Clear `.next` folder if experiencing 404 errors
- **TypeScript Errors**: Check `src/types/index.ts` for type definitions
- **Build Failures**: Ensure all environment variables are properly configured
- **Mock Data**: Use mock authentication when Firebase is not available

## Configuration Notes

- **TypeScript**: Configured with Next.js plugin and path aliases (`@/*` maps to `./src/*`)
- **ESLint**: Extends Next.js core web vitals and TypeScript configurations
- **Build Target**: ES2017 with modern module resolution
- **Environment**: Supports both production Firebase and development mock modes