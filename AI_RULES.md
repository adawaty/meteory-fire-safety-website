# AI Rules for Meteory Fire Safety Website

## Tech Stack Overview

• **React 18** with TypeScript for component development and type safety
• **Tailwind CSS** for all styling - no inline styles or custom CSS files unless absolutely necessary
• **shadcn/ui** components library for consistent UI elements - do not modify existing shadcn files
• **Vite** for fast development and building with hot module replacement
• **wouter** for client-side routing with minimal bundle size
• **i18next** for multilingual support (English, Arabic, Spanish, Italian)
• **Lucide React** for all icons - comprehensive icon library
• **Framer Motion** for animations and transitions
• **Sonner** for toast notifications and user feedback

## Library Usage Rules

### UI Components
- **Always use shadcn/ui components** - Button, Card, Badge, Dialog, etc.
- **Never modify shadcn/ui source files** - create new components if customization needed
- **Use Tailwind classes exclusively** for styling shadcn components
- **Follow existing component patterns** in the codebase for consistency

### Styling
- **Tailwind CSS only** - no CSS modules, styled-components, or inline styles
- **Use theme colors** from the design system (primary, secondary, accent, etc.)
- **Responsive design first** - mobile, tablet, desktop breakpoints
- **Dark mode support** - use proper color variables for theme switching

### Routing & Navigation
- **wouter for routing** - use Link component and useLocation hook
- **Keep routes in App.tsx** - centralize all route definitions
- **Use proper route structure** - /products, /industries, /about, /contact

### Internationalization
- **i18next for translations** - use useTranslation hook in components
- **Translation files in /locales** - en.json, ar.json, es.json, it.json
- **RTL support for Arabic** - use dir="rtl" attribute when language is Arabic
- **Keep navigation order** same in RTL - only translate text content

### Icons & Assets
- **Lucide React for all icons** - comprehensive and consistent icon set
- **Optimize images** - use proper formats (WebP preferred) and sizes
- **Organize assets logically** - /images/products, /images/showcase, /images/company

### State Management
- **React hooks for local state** - useState, useEffect, useContext
- **Props drilling is acceptable** for small to medium applications
- **Avoid external state libraries** unless absolutely necessary

### Forms & Validation
- **React Hook Form** for complex forms with validation
- **Zod for schema validation** - type-safe form validation
- **Use existing form components** from shadcn/ui (Input, Textarea, Select)

### Animations
- **Framer Motion for animations** - smooth, performant animations
- **Keep animations subtle** - fade-in, slide-up, hover effects
- **Optimize for performance** - use will-change and GPU acceleration

### Development Practices
- **TypeScript strict mode** - maintain type safety throughout
- **Component files under 100 lines** - break down large components
- **One component per file** - maintain clean file structure
- **Use proper imports** - @/ for client/src, @shared/ for shared utilities

### Performance & SEO
- **Lazy loading for images** - use proper loading attributes
- **Meta tags for SEO** - title, description, OpenGraph tags
- **Mobile-first responsive design** - test on all screen sizes
- **Fast loading times** - optimize bundles and assets

### Error Handling
- **Error boundaries** - use existing ErrorBoundary component
- **Toast notifications** - use Sonner for user feedback
- **Graceful degradation** - handle missing data and API failures
- **Console errors are acceptable** - let them bubble up for debugging

### Code Organization
- **Pages in /pages** - main route components
- **Components in /components** - reusable UI components
- **Hooks in /hooks** - custom React hooks
- **Utilities in /lib** - helper functions and utilities
- **Types in component files** - keep types close to usage