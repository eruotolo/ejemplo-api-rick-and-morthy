# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Astro-based Rick and Morty themed web application built with Tailwind CSS v4 and configured with both Biome (for linting) and Prettier (for formatting).

## Development Commands

```bash
# Start development server (runs at localhost:4321)
npm run dev

# Build production site to ./dist/
npm run build

# Preview production build locally
npm run preview

# Run Astro CLI commands
npm run astro [command]
```

## Code Quality Tools

### Formatting (Prettier)
- Prettier is the primary formatter (configured via `.prettierrc`)
- **Key formatting rules:**
  - 4 spaces for indentation (no tabs)
  - Double quotes
  - Semicolons required
  - 100 character line width
  - Trailing commas everywhere
  - Uses `prettier-plugin-astro` and `prettier-plugin-tailwindcss`

### Linting (Biome)
- Biome is configured for linting only (formatter disabled in favor of Prettier)
- **Important rules:**
  - `useConst` is an error (always use const when possible)
  - Console statements are warnings (only `console.warn` and `console.error` allowed)
  - Unused variables are warnings
  - No parameter reassignment (error)
  - Template literals required over string concatenation

## Architecture

### Component Structure
```
src/
├── components/        # Reusable Astro components
│   ├── Header.astro  # Main header (contains Logo + Navbar)
│   ├── Footer.astro  # Site footer
│   ├── Logo.astro    # Site logo component
│   └── Navbar.astro  # Navigation menu
├── layouts/
│   └── Layout.astro  # Base layout (includes Header/Footer wrapper)
├── pages/            # File-based routing
│   ├── index.astro   # Homepage
│   └── about.astro   # About page
└── styles/
    └── global.css    # Global styles with Tailwind and theme variables
```

### Layout Pattern
All pages use the `Layout.astro` wrapper which provides:
- Global CSS imports
- Header component
- Footer component
- HTML structure with Spanish language (`lang="es"`)

### Styling System

**Tailwind CSS v4** is configured via Vite plugin (not PostCSS). Custom theme variables are defined in `src/styles/global.css` using the `@theme` directive:

```css
@theme {
    --font-open: 'Open Sans Variable', sans-serif;
    --font-roboto: 'Roboto Variable', sans-serif;
    --font-sans: var(--font-open);

    /* Color system */
    --color-blanco: #ffffff;
    --color-azul-oscuro: #002D3C;
    --color-verde-neon: #8EE000;
    --color-morado: #6B2A8C;
    --color-gris-claro: #E0E0E0;
    --color-gris-oscuro: #333333;
    --color-rojo: #E53935;
    --color-amarillo: #FFB300;
}
```

**Available fonts:**
- `@fontsource-variable/open-sans` (default)
- `@fontsource-variable/roboto`

### Key Configuration Details

**Tailwind Integration:**
- Uses Tailwind v4 via `@tailwindcss/vite` plugin (configured in `astro.config.mjs`)
- Import Tailwind via `@import "tailwindcss"` in CSS files (v4 pattern)
- Use theme variables with bracket notation: `bg-[#002D3C]` or define them in the theme

**Astro Configuration:**
- Tailwind is integrated through Vite plugins, not as an Astro integration
- No additional Astro integrations configured

## Coding Conventions

- **Language:** UI labels and content are in Spanish (`lang="es"`)
- **Component naming:** PascalCase for Astro components
- **Class naming:** Use Tailwind utility classes; custom colors via bracket notation or theme variables
- **Imports:** Import fonts via `@fontsource-variable` packages
