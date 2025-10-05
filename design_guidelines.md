# WasteWise Design Guidelines

## Design Approach
**Selected System:** Custom Glassmorphic Design System with Dark Green Theme
**Philosophy:** "Clean Green Glass" - Transparency in governance through glass layers, environmental consciousness through green palette, and efficient civic action through smooth interactions.

## Core Design Elements

### A. Color Palette

**Primary Colors (Dark Mode):**
- Brand Primary: `142 71% 45%` (Emerald-500) 
- Primary CTA: `158 64% 52%` (Emerald-400)
- Primary Hover: `160 84% 39%` (Emerald-600)
- Success/Low Priority: `142 71% 45%` (Emerald-500)

**Background Colors:**
- Primary BG: `150 38% 3%` (Almost black with green tint)
- Secondary BG: `150 26% 7%` (Card backgrounds)
- Elevated Surface: `150 20% 12%`

**Glass Layer Backgrounds:**
- Dark Glass: `rgba(6, 78, 59, 0.4)` - Main glass cards
- Darker Glass: `rgba(6, 78, 59, 0.6)` - Navigation, modals
- Light Glass: `rgba(16, 185, 129, 0.1)` - Subtle overlays

**Status Colors:**
- Critical Priority: `0 84% 60%` (Red)
- High Priority: `38 92% 50%` (Amber)
- Medium Priority: `48 96% 53%` (Yellow)
- Completed/Low: `142 71% 45%` (Green)

**Text Colors:**
- Primary Text: `152 88% 96%` (Emerald-50)
- Secondary Text: `149 80% 90%` (Emerald-200)
- Muted Text: `220 9% 46%` (Gray-500)

### B. Typography

**Font Families:**
- Primary: 'Inter' (body text, UI elements)
- Display: 'Outfit' (headings, logo)
- Monospace: 'JetBrains Mono' (IDs, codes)

**Type Scale:**
- Hero/H1: 48px, weight 700, gradient text (emerald-50 to emerald-500)
- H2: 36px, weight 600
- H3: 24px, weight 600
- Body: 16px, line-height 1.6
- Small: 14px
- Labels: 12px, uppercase, tracking-wide, weight 600

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 8, 12, 16, 20, 24, 32
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-20
- Gap between elements: gap-4 to gap-8

**Container Widths:**
- Full sections: max-w-7xl
- Content sections: max-w-6xl
- Forms: max-w-2xl

**Border Radius:**
- Cards: 24px (rounded-3xl)
- Buttons: 16px (rounded-2xl)
- Inputs: 12px (rounded-xl)
- Modals: 32px (rounded-[32px])

### D. Glassmorphism Implementation

**Glass Card Properties:**
- Background: Linear gradient from `rgba(6, 78, 59, 0.4)` to `rgba(16, 185, 129, 0.2)`
- Backdrop filter: blur(20px) saturate(180%)
- Border: 1px solid `rgba(16, 185, 129, 0.2)`
- Shadow: `0 8px 32px rgba(0, 0, 0, 0.37)` + inset highlight
- Hover: Lift 4px, increase border opacity to 0.4, add emerald glow

**Glass Buttons:**
- Primary: Gradient `rgba(16, 185, 129, 0.6)` to `rgba(5, 150, 105, 0.6)`, backdrop blur 12px
- Ghost: Background `rgba(16, 185, 129, 0.1)`, border `rgba(16, 185, 129, 0.3)`
- Hover: Scale 1.02, increase opacity, enhance shadow
- Active: Scale 0.98

**Glass Inputs:**
- Background: `rgba(6, 78, 59, 0.3)`, backdrop blur 10px
- Border: `rgba(16, 185, 129, 0.2)`
- Focus: Border `rgba(16, 185, 129, 0.6)`, ring effect with emerald glow
- Placeholder: 50% opacity emerald-200

### E. Component Library

**Navigation Bar:**
- Fixed floating nav (top on desktop, bottom on mobile)
- Glass background with blur(20px)
- Logo with animated leaf/recycle icon in emerald gradient
- Active states with emerald glow
- Mobile: Icon-only with bottom bar layout

**Report Cards:**
- Glass card with status badge (pulsing dot for active)
- Privacy badge overlay on images
- Priority bar with gradient fill
- Hazard tags with contextual colors
- Location with map pin icon
- Hover: Lift and glow effect

**Map Components:**
- Leaflet integration with custom markers
- Color-coded pins: Red (critical 80+), Orange (high 50-80), Yellow (medium 30-50), Green (completed)
- Cluster markers with emerald glass styling
- Heatmap layer for density visualization
- Glass info cards on marker click

**Forms:**
- Glass container with emerald border
- Floating labels with emerald-300 color
- File upload with drag-drop zone (dashed emerald border)
- Camera preview with privacy indicator
- GPS accuracy badge
- Submit button with primary glass styling

**Dashboard Cards:**
- Metric cards with large numbers in gradient text
- Sparkline charts in emerald tones
- Status indicators with pulsing animations
- Glass background with stat icons

**Modals:**
- Dark overlay with blur(8px)
- Glass modal container with 32px radius
- Close button in top-right with glass styling
- Primary action buttons in emerald

### F. Animations

**Minimal Animation Strategy:**
- Hover transitions: 0.2s ease
- Card lifts: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- Status badges: Pulsing dot animation (2s infinite)
- Loading states: Shimmer effect in emerald tones
- Page transitions: Fade 0.2s
- NO scroll-triggered animations
- NO complex page animations

## Images

**Hero Section Image:**
- Full-width hero with gradient overlay (emerald-900/80 to transparent)
- Image: Urban cleanup scene or environmental action shot
- Overlaid glass card with CTA
- Height: 70vh on desktop, 50vh on mobile

**Report Card Images:**
- Square/landscape waste pile photos with rounded corners (12px)
- Privacy blur overlay indicators
- Before/after comparison sliders for completed reports

**Dashboard Illustrations:**
- Icon library: Use Heroicons in emerald-400 color
- Status icons: Shield (hazard), Truck (crew), MapPin (location), Clock (time)
- Achievement badges: Custom SVG with emerald gradient fills

**Trust Elements:**
- Blurred privacy demonstrations
- GPS accuracy indicators
- Verified checkmarks in emerald-500

## Key Experience Principles

1. **Transparency First:** Glass effects reinforce trust and openness
2. **Environmental Identity:** Emerald green throughout, avoiding typical civic blues
3. **Mobile-First:** Bottom navigation, touch-friendly targets (44px min)
4. **Dark Mode Native:** No light mode toggle - consistent dark experience
5. **Performance:** Minimal animations, optimized images, efficient blur usage
6. **Accessibility:** WCAG AA contrast, focus indicators, screen reader labels
7. **PWA Ready:** App-like experience with offline capability indicators