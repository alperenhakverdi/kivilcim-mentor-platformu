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

## Design System & UI Standards

### Color Palette
**Primary Colors:**
- **Navy**: `#0f4c75` (navy.500) - Primary brand color, buttons, headings
- **Teal**: `#26b9ad` (teal.500) - Accent color, icons, highlights
- **Cream**: `#fefdfb` (cream.50) - Background color

**Extended Palette:**
- **Navy Variants**: 
  - Light: `#f0f3f7` (navy.50), `#dde4ed` (navy.100)
  - Medium: `#6b7e93` (navy.400), `#0c3e5f` (navy.600)
  - Dark: `#0a334f` (navy.700), `#082942` (navy.800)
- **Teal Variants**:
  - Light: `#e6f7f5` (teal.50), `#c2ebe7` (teal.100)
  - Medium: `#4dc4b9` (teal.400), `#20a69b` (teal.600)
  - Dark: `#1a9186` (teal.700), `#147d71` (teal.800)
- **Neutral Grays**:
  - White: `#ffffff`, Light Gray: `#f9fafb` (gray.50)
  - Text Gray: `#4b5563` (gray.600), Dark Gray: `#1f2937` (gray.800)

### Typography
**Font Family**: Inter (Primary font for all text)
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif
```

**Font Hierarchy:**
- **Hero Title**: `fontSize: { base: '5xl', md: '7xl' }` (80px-128px)
- **Section Titles**: `fontSize: { base: '4xl', md: '5xl' }` (56px-72px)  
- **Card Titles**: `fontSize: '2xl'` (24px)
- **Body Text**: `fontSize: { base: 'lg', md: 'xl' }` (18px-20px)
- **Small Text**: `fontSize: 'md'` (16px)

**Font Weights:**
- Headers: `fontWeight: 'bold'` (700)
- Subheaders: `fontWeight: 'semibold'` (600)
- Body: `fontWeight: 'medium'` (500)

### Button Styles
**Primary Button:**
```jsx
<Button
  bg="navy.500"
  color="white"
  size="xl"
  px={16}
  py={6}
  borderRadius="lg"
  fontWeight="bold"
  _hover={{
    bg: 'navy.600',
    transform: 'translateY(-2px)',
  }}
  transition="all 0.2s ease"
>
  Button Text
</Button>
```

**Secondary Button:**
```jsx
<Button
  variant="outline"
  borderColor="navy.300"
  color="navy.600"
  _hover={{
    bg: 'navy.50',
    borderColor: 'navy.500',
  }}
>
  Button Text
</Button>
```

### Icon System
**Style**: Modern line + fill SVG icons
**Size**: Standard 24x24px, Large 28x28px
**Color**: Consistent with brand palette (teal.500 primary)
**Background**: Light backgrounds (teal.50) for better contrast

### Card Components
**Standard Card:**
```jsx
<Card 
  bg="white"
  borderRadius="3xl"
  boxShadow="lg"
  border="1px"
  borderColor="gray.100"
  _hover={{
    boxShadow: 'xl',
    borderColor: 'teal.200',
    transform: 'translateY(-4px)',
    bg: 'teal.25',
  }}
  transition="all 0.3s ease"
>
  <CardBody p={10}>
    {/* Content */}
  </CardBody>
</Card>
```

### Spacing & Layout
**Container**: `maxW="1200px"` (Standard page width)
**Padding**: 
- Desktop: `px={{ base: 4, md: 8 }}`
- Vertical: `py={{ base: 20, md: 28 }}`
**Grid Spacing**: `spacing={{ base: 6, md: 8 }}`
**Section Spacing**: `spacing={{ base: 12, md: 16 }}`

### Responsive Breakpoints
- **base**: 0px (mobile)
- **sm**: 480px (small tablet)
- **md**: 768px (tablet)
- **lg**: 992px (desktop)
- **xl**: 1280px (large desktop)

**Grid Patterns:**
- **Features**: `columns={{ base: 1, sm: 2, md: 3 }}`
- **Footer**: `columns={{ base: 1, sm: 2, md: 3 }}`
- **Steps**: `columns={{ base: 1, md: 3 }}`

### Background Patterns
- **Hero Section**: White background (`bg="white"`)
- **Features Section**: Cream background (`bg="cream.50"`)
- **Steps Section**: White background (`bg="white"`)
- **CTA Section**: Navy background (`bg="navy.500"`)
- **Footer**: Dark navy (`bg="navy.800"`)

### Animation Standards
**Hover Effects:**
- Cards: `transform: 'translateY(-4px)'`
- Buttons: `transform: 'translateY(-2px)'`
- Icons: `transform: 'scale(1.1)'`
**Transitions**: `transition="all 0.2s ease"` (standard)

### Accessibility Guidelines
- Minimum contrast ratio: 4.5:1 for text
- Touch targets: Minimum 44px height for buttons
- Focus states: `boxShadow: '0 0 0 3px rgba(15, 76, 117, 0.15)'`
- Semantic HTML structure with proper heading hierarchy

### Usage Examples
**Consistent Implementation:**
1. Always use theme colors instead of hardcoded hex values
2. Follow responsive patterns for all new components
3. Apply standard spacing and typography scales
4. Use consistent hover states and transitions
5. Maintain icon style consistency (line + fill SVG)

This design system ensures consistency across the platform and provides clear guidelines for future development.

## Configuration Notes

- TypeScript configured with Next.js plugin and path aliases (`@/*` maps to `./src/*`)
- ESLint extends Next.js core web vitals and TypeScript configurations
- Project uses ES2017 target with modern module resolution