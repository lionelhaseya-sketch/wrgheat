# Family Dashboard Design Guidelines

## Design Approach: Reference-Based (Social + Personal Portfolio Hybrid)

**Primary Inspiration**: Instagram's profile card aesthetic + Airbnb's warm, inviting layouts + playful personal portfolio sites

**Core Principle**: Create a warm, engaging family showcase that feels personal and joyful, with each member's personality shining through vibrant visuals and thoughtful details.

---

## Color Palette

**Light Mode**:
- Background: 40 15% 98% (soft warm white)
- Primary Brand: 210 80% 55% (friendly sky blue)
- Accent Colors:
  - Lionel: 140 60% 50% (vibrant green - sports energy)
  - Petra: 330 70% 65% (playful pink)
  - Mom: 25 85% 60% (warm orange - cozy)
  - Dad: 200 70% 50% (calm teal)
- Text: 220 15% 20% (soft charcoal)
- Card Background: 0 0% 100% (pure white)

**Dark Mode**:
- Background: 220 20% 10% (deep navy-grey)
- Primary: 210 75% 60% (lighter sky blue)
- Accent colors: Same hues, adjusted to 65% lightness
- Text: 210 20% 95% (off-white)
- Card Background: 220 15% 15% (elevated dark surface)

---

## Typography

**Font Families**:
- Headings: 'Poppins' (playful, friendly, modern) - 600/700 weights
- Body: 'Inter' (clean, readable) - 400/500 weights

**Scale**:
- Hero Title: text-5xl md:text-6xl lg:text-7xl font-bold
- Section Headers: text-3xl md:text-4xl font-semibold
- Member Names: text-2xl md:text-3xl font-semibold
- Body Text: text-base md:text-lg
- Labels/Meta: text-sm font-medium

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (focus on 8, 16, 24 for consistency)

**Container Strategy**:
- Max width: max-w-7xl mx-auto
- Section padding: py-16 md:py-24
- Card spacing: gap-6 md:gap-8
- Inner padding: p-6 md:p-8

**Grid Layouts**:
- Desktop: 4 columns for member cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Mobile-first stacking with breathing room

---

## Component Library

### Hero Section
- Full-width banner with gradient overlay (from primary color at 20% opacity)
- Centered family title "The [Family Name] Dashboard"
- Subtitle explaining the family showcase
- Height: min-h-[60vh] (not full viewport - purposeful use)
- Include large hero image of family together (placeholder or styled gradient if unavailable)

### Member Profile Cards
**Structure** (each member gets unique accent color):
- Rounded corners (rounded-2xl)
- Elevated shadow (shadow-lg hover:shadow-xl transition)
- Photo section: 200px circular avatar (border-4 with member's accent color)
- Content section:
  - Member name (bold, large)
  - Hobby section with icon + text
  - Favorite food section with icon + text
  - Decorative divider between sections
- Background: White cards in light mode, elevated dark in dark mode
- Hover effect: slight scale transform (hover:scale-105) with smooth transition

### Icon Strategy
**Library**: Heroicons (outline style for consistency)
- Football/sports icon for Lionel
- Toys/blocks icon for Petra
- TV/Netflix icon for Mom & Dad
- Food-specific icons (burger, chips, spaghetti, sandwich)

### Navigation
- Simple header with family name/logo
- Smooth scroll links to each member section
- Dark mode toggle (top-right)
- Sticky positioning on scroll (optional section links)

### Footer
- Simple acknowledgment ("Made with ❤️ for our family")
- Current year
- Minimal, centered design
- Padding: py-12

---

## Images

**Hero Section**:
- Large banner image: Family photo together (warm, candid moment)
- Aspect ratio: 16:9 or wider
- Position: Center-focused with subtle gradient overlay
- Fallback: Warm gradient (from primary to accent colors)

**Member Avatars**:
- Individual photos for Lionel, Dad, Mom, and Petra
- Circular crop (rounded-full)
- High-quality, close-up portraits
- Consistent background or natural lighting
- Border in member's accent color (border-4)

**Supporting Graphics** (if desired):
- Small icons/illustrations next to hobbies (football, toys, Netflix)
- Food emoji or simple icons (🍔 🍟 🍝 🥪)

---

## Layout Structure

1. **Hero Section** (60vh) - Family introduction with large image
2. **About Section** (py-16) - Brief family story or tagline
3. **Member Grid** (py-24) - 4-column grid showcasing all members
4. **Individual Member Details** (py-20 each) - Expanded sections with photos, hobbies, favorites (alternating left/right image layouts)
5. **Footer** (py-12) - Simple closing

---

## Interaction & Animation

**Minimal, Purposeful Animations**:
- Card hover: scale-105 with shadow enhancement (0.3s ease)
- Smooth scroll behavior for navigation
- Fade-in on scroll for member cards (stagger effect)
- NO complex animations, rotating elements, or distracting motion

**Transitions**:
- All transitions: transition-all duration-300 ease-in-out
- Focus states: Clear outline with accent color

---

## Accessibility

- Consistent dark mode across all inputs and text
- Proper heading hierarchy (h1 > h2 > h3)
- Alt text for all images describing family members
- Color contrast ratios meet WCAG AA standards
- Focus indicators visible in both modes
- Semantic HTML throughout

---

## Key Design Decisions

1. **Warm Over Corporate**: Use rounded corners, soft shadows, and friendly colors
2. **Personal Over Generic**: Each member gets unique accent color and personality
3. **Clarity Over Clutter**: Generous whitespace, clear sections, easy navigation
4. **Family-Centric**: Photos and personal details are hero elements
5. **Joyful Experience**: Playful without being childish, professional but warm