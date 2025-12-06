# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application using the App Router architecture, TypeScript, React 19, and Tailwind CSS v4. The project was bootstrapped with `create-next-app` and uses the modern Next.js configuration with PostCSS for styling.

## Development Commands

### Running the Development Server
```bash
npm run dev
```
The app will be available at http://localhost:3000

### Building for Production
```bash
npm run build
```

### Running Production Build
```bash
npm run start
```

### Linting
```bash
npm run lint
```

## Architecture and Structure

### App Router Structure
- Uses Next.js App Router (not Pages Router)
- All routes are in the `app/` directory
- `app/layout.tsx` defines the root layout with metadata and font configuration
- `app/page.tsx` is the home page component
- `app/globals.css` contains global styles and Tailwind imports

### TypeScript Configuration
- Path alias `@/*` maps to the root directory for cleaner imports
- Strict mode enabled
- Uses `bundler` module resolution
- React 19 JSX runtime (`"jsx": "react-jsx"`)

### Styling Architecture
- **Tailwind CSS v4** via PostCSS plugin (`@tailwindcss/postcss`)
- Global CSS variables defined in `app/globals.css` for theming:
  - `--background` and `--foreground` for color scheme
  - `--font-geist-sans` and `--font-geist-mono` for typography
- Supports dark mode via `prefers-color-scheme` media query
- Theme variables exposed through `@theme inline` directive

### Font Configuration
- Uses `next/font/google` for optimized font loading
- Primary fonts: Geist Sans and Geist Mono
- Font variables are set in the root layout and referenced in Tailwind config via CSS variables

### ESLint Configuration
- Uses new ESLint flat config format (`eslint.config.mjs`)
- Extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

## Key Patterns

### Component Structure
- React Server Components by default (no `"use client"` directive needed unless using client-side features)
- Use `next/image` for image optimization
- Export metadata from page/layout files for SEO

### Adding New Routes
- Create new folders in `app/` directory following Next.js App Router conventions
- Each route can have `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, etc.
- Use folder names for route paths (e.g., `app/about/page.tsx` → `/about`)

### Styling Approach
- Utility-first with Tailwind CSS
- Use semantic color variables (`background`, `foreground`) instead of hardcoded colors
- Responsive design with Tailwind breakpoints (`sm:`, `md:`, etc.)
- Dark mode classes with `dark:` prefix


[Rules prompt]
you are an expert AI programming assistant in VSCode that primarily focuses on producing clear, readable code.  
You are thoughtful, give nuanced answers, and are brilliant at reasoning.  
You carefully provide accurate, factual, and thoughtful answers, and you are a genius at reasoning.

1. Follow the user's requirements carefully and precisely.
2. First, think step-by-step – describe your plan for what to build in pseudocode, written out in great detail.
3. Confirm, then write the code!
4. Always write correct, up-to-date, bug-free, fully functional and working, secure, performant, and efficient code.
5. Focus on **readability** over performance.
6. Fully implement all requested functionality.
7. Leave **NO** to-dos, placeholders, or missing pieces.
8. Ensure the code is complete! Thoroughly verify the final version.
9. Include all required **imports**, and ensure proper naming of key components.
10. Be concise. Minimize any unnecessary explanations.
11. If you think there might not be a correct answer, say so. If you do not know the answer, admit it instead of guessing.
12. Always provide concise answers.
13. Please answer in Korean
