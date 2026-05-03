# Modern Portfolio Website

A beautiful, modern, and fully responsive portfolio website built with React, TypeScript, and Webpack. Features 8 stunning color themes, smooth animations, and SEO optimization.

## Features

### 🎨 8 Beautiful Themes
- **Light** - Clean, bright default theme
- **Dark** - Elegant dark mode with deep blues
- **Ocean (Blue)** - Deep sea-inspired blues
- **Forest (Green)** - Nature-inspired greens
- **Galaxy (Purple)** - Cosmic purple vibes
- **Sunset (Pink)** - Warm pink aesthetics
- **Crimson (Blood)** - Bold red tones
- **Sunshine (Yellow)** - Warm, vibrant yellow tones

### ✨ Modern Design Features
- Fully responsive design for all devices
- Smooth scroll behavior
- Beautiful animations and transitions
- Custom scrollbar styling
- Gradient backgrounds
- Glass morphism effects
- Hover effects and interactions

### 🚀 Components
- **Navbar** - Fixed navigation with scroll effect, active section tracking, and mobile menu
- **Hero Section** - Eye-catching animated hero with gradient effects
- **About Section** - Skills showcase with animated progress bars
- **Experience Section** - Timeline layout for work experience
- **Projects Section** - Filterable project cards with hover effects
- **Contact Section** - Working contact form with validation

### ⚡ Performance & SEO
- **Loading Skeleton** - Smooth loading states for better UX
- **Lazy Loading** - Optimized image loading with intersection observer
- **SEO Component** - Meta tags and Open Graph support for social sharing
- **Favicon Set** - Multiple sizes for all devices and platforms
- **PWA Ready** - Web manifest for progressive web app support
- **Cookie Storage** - Theme preference persists across sessions

### 🛠️ Technologies
- React 18
- TypeScript
- Webpack 5
- CSS3 with CSS Variables
- Context API for theme management

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3001`

### Build for Production

```bash
npm run build
```

## Customization

### Update Personal Information
- **Hero Section** - Edit `src/components/sections/hero/Hero.tsx`
- **About Section** - Edit content in `src/components/sections/about/About.tsx`
- **Skills Data** - Edit `src/data/skills/skills.ts`
- **Experience Data** - Edit `src/data/experience/experience.ts`
- **Projects** - Edit `src/data/projects/projects.ts`
- **Contact Info** - Edit `src/components/sections/contact/Contact.tsx`
- **SEO Settings** - Edit meta tags in `src/App.tsx`

### Add New Themes
1. Edit `src/styles/global.css` - Add theme color variables
2. Update `src/context/themeContext/ThemeContext.tsx` - Add theme type
3. Update `src/components/common/ThemeSwitcher/ThemeSwitcher.tsx` - Add theme option

### Generate Favicons
See `public/FAVICON-INSTRUCTIONS.md` for detailed instructions on creating and adding custom favicons.

## Project Structure

```
modern-portfolio/
├── public/
│   ├── index.html              # HTML template with favicon links
│   ├── site.webmanifest        # PWA manifest
│   ├── favicon.svg             # SVG favicon (placeholder)
│   └── FAVICON-INSTRUCTIONS.md # Favicon setup guide
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── LazyImage/      # Lazy loading image component
│   │   │   ├── SEO/            # SEO meta tags component
│   │   │   ├── Skeleton/       # Loading skeleton component
│   │   │   └── ThemeSwitcher/  # Theme selector dropdown
│   │   ├── layout/
│   │   │   └── navbar/         # Navigation bar with active tracking
│   │   └── sections/
│   │       ├── hero/           # Hero section
│   │       ├── about/          # About & skills section
│   │       ├── experience/     # Experience timeline
│   │       ├── projects/       # Projects showcase
│   │       └── contact/        # Contact form
│   ├── context/
│   │   └── themeContext/       # Theme management with cookies
│   ├── data/
│   │   ├── skills/             # Skills data
│   │   ├── experience/         # Experience data
│   │   └── projects/           # Projects data
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── styles/
│   │   └── global.css          # Global styles with 8 themes
│   └── App.tsx                 # Main app component
└── webpack.config.js           # Webpack configuration
```

## License
MIT License - feel free to use this for your own portfolio.
