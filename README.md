# Blockchain IRA Platform - Website

A modern, responsive website for the Blockchain IRA Platform built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Inspired by Solana Breakpoint with dark theme and gradient accents
- **Responsive**: Fully responsive design for mobile, tablet, and desktop
- **Animations**: Smooth animations using Framer Motion
- **Modular Architecture**: Built with expansion in mind - easy to add new pages and sections
- **TypeScript**: Full type safety throughout
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
Website/
├── app/
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Navigation header
│   │   └── Footer.tsx      # Footer component
│   └── sections/
│       ├── Hero.tsx         # Hero section
│       ├── WhyChooseUs.tsx # Benefits section
│       ├── Features.tsx     # Features section
│       ├── HowItWorks.tsx   # Process steps
│       ├── Partners.tsx     # Partners & integrations
│       └── FAQ.tsx          # FAQ accordion
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Adding New Pages

To add a new page:

1. Create a new file in `app/` directory (e.g., `app/about/page.tsx`)
2. The page will automatically be available at `/about`
3. Update navigation in `components/layout/Header.tsx` if needed

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:
- `primary`: Main brand color (indigo)
- `accent`: Accent color (purple)

### Content

Update content in individual section components:
- `components/sections/Hero.tsx` - Hero section
- `components/sections/WhyChooseUs.tsx` - Benefits
- `components/sections/Features.tsx` - Features list
- `components/sections/HowItWorks.tsx` - Process steps
- `components/sections/Partners.tsx` - Partners & blockchains
- `components/sections/FAQ.tsx` - FAQ items

## Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS
- **Framer Motion**: Animation library

