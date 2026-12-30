# TERRAVOYAGE — Beyond the Ordinary

### An immersive travel discovery experience

TERRAVOYAGE is a responsive, interactive travel discovery application designed to make exploring destinations more engaging, intuitive and visually immersive.

Originally developed as a Tourist Information System using HTML, CSS, JavaScript and Bootstrap, the project has evolved into a modern React and TypeScript application featuring cinematic storytelling, interactive destination recommendations, location-based discovery and optimized web performance.

![Version](https://img.shields.io/badge/Version-2.0.0-d4b66a)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Vite](https://img.shields.io/badge/Vite-646CFF)
![GSAP](https://img.shields.io/badge/GSAP-88CE02)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4)

## Live Demo

[Explore TERRAVOYAGE](https://kundansree.github.io/Tourist-Information-System/)

## Project Evolution

TERRAVOYAGE represents the evolution of an academic web development project into a modern, component-based frontend application.

| Feature | V1 — Tourist Information System | V2 — TERRAVOYAGE |
|---|---|---|
| Architecture | Traditional web application | Component-based React application |
| Language | JavaScript | TypeScript |
| Styling | CSS and Bootstrap | Tailwind CSS and custom CSS |
| User Interface | Conventional travel website | Cinematic travel experience |
| Animations | Basic hero animation | GSAP and interactive 3D terrain |
| Destination Discovery | Location-based search | Curated destinations and random recommendations |
| Filtering | Basic search categories | Dynamic destination filtering |
| Images | JPG | Optimized WebP |
| Build System | Static files | Vite |
| Accessibility | Basic implementation | Enhanced keyboard and reduced-motion support |
| SEO | Basic | Optimized metadata and custom favicon |

[Explore the original V1 release](https://github.com/kundansree/Tourist-Information-System/tree/v1.0)

## Key Features

### Cinematic Introduction

- Animated torn-paper opening sequence.
- Vintage newspaper-inspired visual storytelling.
- Smooth transition into the main experience.
- Skip introduction functionality.
- Reduced-motion support.

### Immersive Hero Experience

- Cinematic travel photography.
- Scroll-based parallax.
- Responsive typography and navigation.
- Direct access to destination exploration.

### Interactive Wire Terrain

- Animated three-dimensional wireframe landscape.
- Golden sun and vintage-inspired visual identity.
- Interactive pointer-responsive terrain.
- Three.js-based rendering.

### The Discovery Compass

An interactive destination recommendation feature designed for spontaneous exploration.

- Randomly recommends a curated travel destination.
- Prevents consecutive duplicate recommendations.
- Displays destination photography, descriptions and categories.
- Provides location and recommended visiting seasons.
- Integrates directly with Google Maps.

### Featured Destinations

Explore six curated Indian travel destinations:

| Destination | Experience |
|---|---|
| Ladakh | Mountains |
| Kerala | Nature |
| Rajasthan | Heritage |
| Goa | Beaches |
| Manali | Adventure |
| Varanasi | Culture |

Additional features include dynamic category filtering, interactive 3D drag-tilt cards and direct destination exploration through Google Maps.

### Location-Based Discovery

- Search destinations using city names.
- Discover tourist attractions, hotels and restaurants.
- Detect the user's current location using the browser Geolocation API.
- Access popular city shortcuts.
- Handle location permission failures.
- Open relevant search results directly in Google Maps.

### Responsive Design

- Desktop, tablet and mobile-friendly layouts.
- Responsive navigation menu.
- Reusable interface components.
- Keyboard-accessible interactive elements.
- Reduced-motion support for selected animations.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based frontend architecture |
| TypeScript | Type safety and maintainability |
| Vite | Development server and production bundling |
| Tailwind CSS | Responsive utility-based styling |
| CSS3 | Custom layouts and visual effects |
| GSAP | Animation and scroll interactions |
| Three.js | Interactive 3D terrain rendering |
| OriginKit | Wire Terrain component |
| Lucide React | Interface icons |
| Fontsource | Locally hosted typography |
| Geolocation API | Browser-based location detection |
| Google Maps | External destination and location search |
| ESLint | Code quality and static analysis |
| Git and GitHub | Version control |

## Application Architecture

The application follows a modular frontend architecture with separate layout components, page sections, animation components and centralized destination data.

```text
Tourist-Information-System/
├── public/
│   ├── destinations/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── animations/
│   │   │   ├── TornPaperIntro.tsx
│   │   │   └── DragTilt.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── originkit/
│   │   │   └── ui/
│   │   │       └── wire-terrain.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── FeaturedDestinations.tsx
│   │       ├── SurpriseDestination.tsx
│   │       └── Discover.tsx
│   ├── data/
│   │   └── destinations.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

*Simplified structure showing the primary application components.*

## Performance Optimization

Several optimizations were implemented to improve loading efficiency while preserving the application's cinematic experience.

- Converted destination photography from JPG to WebP.
- Resized images for appropriate display resolutions.
- Implemented lazy loading for recommendation images.
- Hosted typography locally using Fontsource.
- Optimized cinematic introduction timing.
- Eliminated redundant entrance animations.
- Added hero image preloading.
- Implemented SEO metadata and a custom favicon.

### Image Optimization Results

| Metric | Before | After |
|---|---:|---:|
| Total image size | 24.83 MiB | 1.05 MiB |
| Image size reduction | — | 95.79% |

### Lighthouse Development Benchmarks

| Category | Initial | Optimized |
|---|---:|---:|
| Performance | 67 | 75 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 90 | 100 |

These scores were recorded during local mobile Lighthouse testing before the final Discovery Compass integration. Results may vary depending on device, network conditions and deployment environment.

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/kundansree/Tourist-Information-System.git
```

Navigate to the project directory:

```bash
cd Tourist-Information-System
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Quality Check

```bash
npm run lint
```

## Privacy and External Services

TERRAVOYAGE is a frontend-only application that does not require a backend server, database or paid API key.

Location access is requested through the browser only when the user chooses location-based discovery. Location-based searches are passed to Google Maps when the user initiates a search.

The application does not maintain its own persistent database of user locations.

## Version History

### V1.0 — Tourist Information System

- Academic web development project.
- HTML, CSS, JavaScript and Bootstrap.
- Responsive navigation and animated hero.
- Location-based tourist attraction and hotel search.
- Google Maps integration.

### V2.0 — TERRAVOYAGE

- Complete React and TypeScript redesign.
- Modular frontend architecture.
- Cinematic introduction and parallax hero.
- Interactive 3D Wire Terrain.
- Discovery Compass recommendation system.
- Curated destination filtering.
- Interactive destination cards.
- Enhanced location-based discovery.
- Responsive interface and accessibility improvements.
- Image optimization and SEO enhancements.

## Future Roadmap

- Personalized travel recommendations.
- Travel itinerary planning.
- Saved destinations and travel wishlists.
- Interactive embedded maps.
- Expanded destination database.
- Tourist reviews and ratings.

## Developer

**Kundan Sree Dondapati**

- V1 Academic Project Team Lead
- V2 Redesign and Development

[GitHub Profile](https://github.com/kundansree)

## Academic Origins

The original Tourist Information System was developed collaboratively as part of the Web Programming Lab at Chaitanya Bharathi Institute of Technology (CBIT), Department of Computer Science and Engineering.

TERRAVOYAGE V2 is an independent redesign and technical enhancement of the original academic project, demonstrating continued learning in modern frontend development, interactive design, component architecture and web performance optimization.

## Acknowledgements

- Original academic project collaborators.
- OriginKit for the Wire Terrain component.
- React, GSAP, Three.js and other open-source technologies used in the application.

---

**TERRAVOYAGE — Beyond the Ordinary.**

*Stay curious. Explore differently.*