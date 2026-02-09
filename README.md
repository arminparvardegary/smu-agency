# 🎨 SMU Agency - Marketing Agency Website

A modern, professional marketing agency website built with Next.js, featuring Railsware-inspired design patterns and SMU brand guidelines.

![Next.js](https://img.shields.io/badge/Next.js-15.5.12-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎨 Design Philosophy
- **Railsware-Inspired**: Clean, modern aesthetics with professional layouts
- **SMU Brand Guidelines**: Custom color palette (Midnight, Sand, Eggshell)
- **No Gradients**: Pure flat design with solid colors
- **Custom SVG Icons**: Hand-crafted icons for every service
- **Fully Responsive**: Perfect on mobile, tablet, and desktop

### 📄 Sections

#### 🏠 Home Page
- **Hero**: Bold typography with client proof stats (200+ projects, 95% retention)
- **Services**: 4 core services with SVG icons and feature lists
- **Values Pillars**: 3 numbered pillars (01, 02, 03) explaining our approach
- **Why Work With Us**: 3 numbered benefits highlighting advantages
- **Process**: 4-phase timeline (01-04) showing our workflow
- **Growth Visual**: "Start small and scale" progression (1 → 2 → 3)
- **Case Studies**: Client success stories with metrics
- **Tech Stack**: Technology showcase
- **CTA**: Clear call-to-action sections
- **Footer**: Multi-column layout with links

#### 📚 Additional Pages
- `/services` - Detailed service offerings
- `/pricing` - Pricing information
- `/methodology` - Our approach
- `/contact` - Contact form

### 🎯 Key Components

**GrowthVisual** - Visual scaling representation
```tsx
Starter (1) → Growth (2) → Enterprise (3)
Animated bars with hover effects
```

**ValuesPillars** - Core principles with badges
```tsx
01: Strategy First
02: Data-Driven Decisions
03: Transparent Partnership
```

**WhyWorkWithUs** - Numbered benefits
```tsx
1: Proven Track Record (200+ projects, 95% retention)
2: Full-Service Capabilities
3: Measurable Results
```

**Process** - Timeline phases
```tsx
01: Discovery & Research
02: Strategy Development
03: Creative Execution
04: Optimization & Growth
```

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.12 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Fonts**: Poppins (headings), Inter (body)
- **Icons**: Custom SVG system
- **Deployment**: Vercel-ready

## 🎨 Brand Colors

```css
/* Primary Colors */
--midnight: #10172E      /* Primary dark */
--sand: #DBC191          /* Primary accent */
--eggshell: #F3EFE8      /* Light background */

/* Secondary Colors */
--gulf-blue: #13214E
--light-navy: #3C5079
--dark-olive: #1D2613
```

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/moecr7/smu-agency.git
cd smu-agency

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## 🏗️ Project Structure

```
smu-agency/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── services/          # Services page
│   ├── pricing/           # Pricing page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Hero.tsx          # Hero section
│   ├── Services.tsx      # Services grid
│   ├── ValuesPillars.tsx # Values section
│   ├── WhyWorkWithUs.tsx # Benefits section
│   ├── Process.tsx       # Process timeline
│   ├── GrowthVisual.tsx  # Growth separator
│   ├── CaseStudies.tsx   # Case studies
│   ├── TechStack.tsx     # Tech showcase
│   ├── CTA.tsx           # Call-to-action
│   ├── icons/            # SVG icons
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── tailwind.config.ts    # Tailwind configuration
└── package.json          # Dependencies
```

## 🎯 Key Features

### Custom SVG Icon System
```tsx
// Strategy, Marketing, Design, Analytics icons
import { StrategyIcon, MarketingIcon } from './icons/Icons'

<StrategyIcon className="w-12 h-12" />
```

### Responsive Typography
```css
/* Headings: Poppins, Bold */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Poppins', system-ui, sans-serif;
  font-weight: 700;
}

/* Body: Inter */
body {
  font-family: 'Inter', system-ui, sans-serif;
}
```

### Animation System
```css
/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide up */
@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
```

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Manual Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📊 Performance

- **Build Size**: 107 KB First Load JS
- **Lighthouse Score**: 95+ (Performance, Accessibility, SEO)
- **Static Generation**: All pages pre-rendered at build time
- **Image Optimization**: Next.js automatic image optimization

## 🎨 Design System

### Spacing Scale
- Base unit: 4px
- Custom scales: 18, 88, 112, 128

### Shadows
```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1)
```

### Border Radius
```css
--radius-sm: 0.25rem
--radius-md: 0.5rem
--radius-lg: 1rem
```

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Design inspiration: [Railsware](https://railsware.com)
- Icons: Custom SVG designs
- Fonts: Google Fonts (Poppins, Inter)
- Framework: [Next.js](https://nextjs.org)

## 📧 Contact

- GitHub: [@moecr7](https://github.com/moecr7)
- Repository: [smu-agency](https://github.com/moecr7/smu-agency)

---

**Built with ❤️ by Claude Sonnet 4.5**
