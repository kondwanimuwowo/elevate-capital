# Elevate Capital - Production Website

A production-ready marketing website for Elevate Capital, built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library

## Features

- Fully responsive design
- Smooth page transitions and animations
- SEO-friendly structure
- Production-optimized build
- Clean, accessible markup
- PDF-derived content (no invented claims)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── SectionHeading.jsx
│   ├── ValueCard.jsx
│   ├── ServiceCard.jsx
│   ├── InvestmentCard.jsx
│   ├── RiskPillar.jsx
│   └── PageHero.jsx
├── layout/              # Layout components
│   ├── Header.jsx
│   └── Footer.jsx
├── pages/               # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Solutions.jsx
│   ├── InvestmentApproach.jsx
│   ├── RiskCompliance.jsx
│   └── Contact.jsx
├── data/                # Content data
│   └── content.js
├── App.jsx              # Main app component with routing
├── main.jsx             # Application entry point
└── index.css            # Global styles and Tailwind directives
```

## Pages

- **Home** - Hero, company overview, services preview, investment models preview
- **About** - Vision, mission, core values, strategic impact, why choose us
- **Solutions** - Service catalogue (funding, development, collateral management)
- **How We Invest** - Investment approach (debt, equity, convertible)
- **Risk & Compliance** - Risk management framework, compliance certificates
- **Contact** - Contact form and company information

## Design System

### Colors

- Navy: `#0A2342` (primary brand color)
- Gold: `#D4AF37` (accent color)
- Neutrals: Grays for text and backgrounds

### Typography

- Font: Inter (Google Fonts)
- Weights: 400 (regular), 600 (semibold), 700 (bold)

### Components

All components follow a consistent design pattern with:
- Generous whitespace
- Gold underline motif for section headings
- Subtle hover animations
- Professional, clean aesthetics

## Content Source

All content is derived from the Elevate Capital Profile 2026 PDF. No services, statistics, partners, or claims have been invented.

## License

© 2026 Elevate Capital. All Rights Reserved.
