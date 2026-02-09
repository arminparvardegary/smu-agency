# SMU Agency - Branding Guidelines Implementation

## Color Palette

### Primary Colors
- **Midnight**: `#10172E` - Main dark color for text and backgrounds
- **Sand**: `#DBC191` - Primary accent color for CTAs and highlights
- **Eggshell**: `#F3EFE8` - Light background color

### Secondary Colors
- **Gulf Blue**: `#13214E` - Secondary dark color
- **Light Navy**: `#3C5079` - Medium blue for accents
- **Dark Olive**: `#1D2613` - Alternative dark tone

### Accent Colors
- **Charcoal**: `#231F20` - Deep gray
- **Coral**: `#E55C5F` - Attention-grabbing accent
- **Ocean Blue**: `#265E8E` - Supporting blue
- **Navy Deep**: `#1B263B` - Rich navy

## Typography

### Font Families
- **Headings**: Poppins (Bold, 700-800 weight)
- **Body**: Inter (Regular to Medium, 400-500 weight)

### Font Sizes
- **5xl**: 3rem (48px) - Hero titles
- **4xl**: 2.25rem (36px) - Main headings
- **3xl**: 1.875rem (30px) - Section headings
- **2xl**: 1.5rem (24px) - Subheadings
- **xl**: 1.25rem (20px) - Large text
- **lg**: 1.125rem (18px) - Emphasis
- **base**: 1rem (16px) - Body text
- **sm**: 0.875rem (14px) - Small text

## Components

### Buttons
Three variants available:
1. **Primary**: Sand background with midnight text
2. **Secondary**: Gulf blue background with eggshell text
3. **Outline**: Transparent with sand border

Sizes: `sm`, `md`, `lg`

Usage:
```tsx
import Button from '@/components/ui/Button'

<Button variant="primary" size="md">Click Me</Button>
```

### Cards
White background with rounded corners and shadow:
```tsx
import Card from '@/components/ui/Card'

<Card>
  <h3>Card Title</h3>
  <p>Card content...</p>
</Card>
```

### Navigation
Fixed navigation bar with mobile responsive menu:
- Auto-hides on scroll
- Mobile hamburger menu
- Smooth transitions

### Sections
Pre-styled section components with:
- `section-padding` class for consistent spacing
- `container-custom` for max-width and padding
- Background variants for alternating sections

## Spacing Scale
- `--spacing-xs`: 0.5rem (8px)
- `--spacing-sm`: 1rem (16px)
- `--spacing-md`: 1.5rem (24px)
- `--spacing-lg`: 2rem (32px)
- `--spacing-xl`: 3rem (48px)
- `--spacing-2xl`: 4rem (64px)

## Shadows
- `shadow-brand`: Standard card shadow
- `shadow-brand-lg`: Elevated element shadow

## Border Radius
- `rounded-lg`: 1rem (16px) - Standard
- `rounded-xl`: 1.5rem (24px) - Cards
- `rounded-2xl`: 2rem (32px) - Large elements
- `rounded-full`: Perfect circles

## Animations
Available utility classes:
- `animate-fade-in`: Fade in effect
- `animate-slide-up`: Slide up with fade
- `animate-slide-in-right`: Slide from right

## Usage Examples

### Hero Section
```tsx
<section className="min-h-screen bg-gradient-to-br from-eggshell via-white to-eggshell">
  <div className="container-custom">
    <h1 className="text-5xl font-bold text-midnight">
      Your Headline
    </h1>
  </div>
</section>
```

### Services Grid
```tsx
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {services.map(service => (
    <Card key={service.id}>
      <h3 className="text-2xl font-bold text-midnight">{service.title}</h3>
      <p className="text-gray-600">{service.description}</p>
    </Card>
  ))}
</div>
```

### CTA Section
```tsx
<section className="bg-gradient-to-br from-midnight to-gulf-blue text-eggshell">
  <div className="container-custom text-center">
    <h2 className="text-4xl font-bold text-sand">Ready to Start?</h2>
    <Button variant="secondary" size="lg">Get Started</Button>
  </div>
</section>
```

## Best Practices

1. **Consistency**: Use the defined color palette consistently across all pages
2. **Contrast**: Ensure proper color contrast for accessibility (WCAG AA minimum)
3. **Spacing**: Use the spacing scale for consistent margins and padding
4. **Typography**: Stick to Poppins for headings and Inter for body text
5. **Responsiveness**: Test all components on mobile, tablet, and desktop
6. **Performance**: Optimize images and use appropriate formats (WebP, AVIF)
7. **Accessibility**: Include alt text, ARIA labels, and keyboard navigation

## File Structure
```
components/
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   └── index.ts
├── layout/
│   ├── Navigation.tsx
│   └── Footer.tsx
├── Hero.tsx
├── Services.tsx
├── About.tsx
└── CTA.tsx
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Support
For questions or issues, please contact the development team.
