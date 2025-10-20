# Design Guidelines: Educational Activity Platform

## Design Approach

**Selected Approach:** Design System-Based with Educational Focus
- **Primary System:** Material Design 3 (optimized for educational content with strong accessibility)
- **Rationale:** Provides robust component patterns for complex data displays, clear hierarchy for teacher/student interfaces, and proven performance on mobile WebView
- **Key References:** Khan Academy (learning engagement), Duolingo (activity patterns), Google Classroom (content management)

## Core Design Principles

1. **Clarity Over Complexity:** Every element serves learning or teaching objectives
2. **Performance First:** Design optimized for low-spec devices and slow connections
3. **Dual Interface Harmony:** Teacher and student experiences share visual language but serve different goals
4. **Template Consistency:** Strict design tokens prevent individual template divergence

---

## Color Palette

### Light Mode
- **Primary:** 210 95% 45% (Educational Blue - trust, focus)
- **Primary Container:** 210 95% 92%
- **Secondary:** 155 45% 45% (Success Green - achievement)
- **Secondary Container:** 155 45% 92%
- **Surface:** 0 0% 98%
- **Surface Variant:** 210 15% 95%
- **Error:** 0 72% 51%
- **On Surface:** 210 15% 15%
- **On Surface Variant:** 210 10% 40%

### Dark Mode
- **Primary:** 210 90% 70%
- **Primary Container:** 210 80% 25%
- **Secondary:** 155 40% 65%
- **Secondary Container:** 155 35% 25%
- **Surface:** 210 10% 10%
- **Surface Variant:** 210 10% 15%
- **Error:** 0 65% 60%
- **On Surface:** 210 5% 95%
- **On Surface Variant:** 210 5% 70%

**Critical:** Maintain WCAG AAA contrast (7:1) for all text on learning activity screens

---

## Typography

### Font Families
- **Primary (UI):** Inter (Google Fonts) - weights: 400, 500, 600, 700
- **Learning Content:** Lexend (Google Fonts) - optimized for readability - weights: 400, 600
- **Code/Data:** JetBrains Mono (monospace for technical content) - weight: 400

### Type Scale
- **Display:** text-4xl (2.25rem) font-bold - Hero headings
- **H1:** text-3xl (1.875rem) font-semibold - Page titles
- **H2:** text-2xl (1.5rem) font-semibold - Section headers
- **H3:** text-xl (1.25rem) font-medium - Subsection headers
- **Body Large:** text-lg (1.125rem) font-normal - Primary learning content
- **Body:** text-base (1rem) font-normal - Standard UI text
- **Body Small:** text-sm (0.875rem) font-normal - Helper text
- **Caption:** text-xs (0.75rem) font-normal - Labels, metadata

---

## Layout System

### Spacing Primitives (Tailwind)
**Standard Units:** 2, 4, 6, 8, 12, 16, 24 (p-2, p-4, p-6, p-8, p-12, p-16, p-24)
- **Micro spacing:** 2, 4 (component internals, icon gaps)
- **Component spacing:** 6, 8 (between related elements)
- **Section spacing:** 12, 16 (between distinct UI regions)
- **Page spacing:** 24 (major page sections)

### Grid System
- **Teacher Console:** 12-column grid (complex data tables, multi-panel layouts)
- **Student Activities:** 6-column grid (simplified, focused layouts)
- **Container Max-Width:** max-w-7xl (teacher), max-w-4xl (student activities)
- **Responsive Breakpoints:** Mobile-first (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

---

## Component Library

### Navigation
**Teacher Console:**
- Top app bar: Fixed, h-16, shadow-sm, includes breadcrumb navigation
- Side navigation drawer: w-64, collapsible to w-16 icon-only on mobile
- Quick actions toolbar: Floating bottom-right on mobile (new activity, refresh cache)

**Student Interface:**
- Minimal top bar: h-14, progress indicator, back button only
- Bottom navigation: Fixed, 3-5 primary actions (Home, Activities, Progress, Profile)

### Data Display
**Activity Cards:**
- Surface elevation-1, rounded-2xl, p-6
- Thumbnail: 16:9 aspect ratio, rounded-xl
- Title: text-xl font-semibold
- Metadata: Difficulty badge, duration, completion status
- Hover: Lift effect (translate-y-1, shadow-lg transition)

**Progress Tracking:**
- Linear progress bars: h-2, rounded-full, animated fill
- Circular progress: Stroke width 8px, with percentage label
- Achievement badges: 64x64px, subtle glow animation on unlock

**Data Tables (Teacher):**
- Sticky header row: bg-surface-variant
- Row height: h-12, hover:bg-surface-variant/50
- Sortable columns: Arrow indicators
- Action menu: Icon button (3 dots) reveals dropdown

### Forms
**Input Fields:**
- Height: h-12 (touch-friendly)
- Border: 2px, rounded-lg
- Focus state: Ring-2 ring-primary
- Dark mode: bg-surface-variant with lighter border
- Labels: Above field, text-sm font-medium, mb-2
- Helper text: text-xs text-on-surface-variant, mt-1

**Buttons:**
- **Primary:** bg-primary text-white, h-12, px-8, rounded-lg, font-medium
- **Secondary:** bg-secondary text-white (for affirmative actions)
- **Outlined:** border-2 border-primary text-primary bg-transparent (on images: backdrop-blur-md bg-white/20)
- **Text:** No background, text-primary, underline-offset-4
- Minimum touch target: 44x44px (mobile accessibility)

### Activity Templates (Sandboxed)
**Template Container:**
- Full viewport height minus navigation
- bg-surface, rounded-t-3xl (card appearance)
- p-6 (consistent internal padding)
- Shadow-xl (elevated from background)

**Interactive Elements:**
- Touch targets: Minimum 56x56px for primary interactions
- Feedback: Immediate visual response (scale-95 on press)
- Audio sync highlight: bg-primary/20, rounded, transition-all duration-300
- Answer feedback: Checkmark (green) / X-mark (red) with scale-in animation

**Content Display:**
- Text: max-w-prose, line-height relaxed (1.75)
- Images: rounded-xl, max-w-full, loading="lazy"
- Audio controls: Custom styled, minimal (play/pause, progress, 1x/1.5x speed)

### Overlays
**Modal Dialogs:**
- Backdrop: bg-black/50, backdrop-blur-sm
- Container: bg-surface, rounded-2xl, p-8, max-w-md, shadow-2xl
- Header: text-2xl font-semibold, mb-4
- Actions: Flex justify-end, gap-4, mt-6

**Toast Notifications:**
- Fixed bottom-4 right-4, min-w-72
- bg-surface elevation-3, border-l-4 (primary/success/error)
- Auto-dismiss: 4s, slide-in-right animation

**Loading States:**
- Skeleton screens: bg-surface-variant, animate-pulse, rounded matching actual content
- Spinner: Only for < 300ms operations, 40x40px, stroke-4

---

## Performance Optimization Patterns

### Lazy Loading
- Below-fold images: loading="lazy", placeholder blur (LQIP)
- Template bundles: Code-split by route, preload critical templates

### Animation Budget
- **Allowed:** Page transitions (200ms), button feedback (100ms), progress updates (300ms)
- **Prohibited:** Decorative animations, parallax effects, particle systems
- **Technique:** CSS transforms only (translate, scale, opacity), GPU-accelerated

### Resource Loading Priority
1. Critical CSS (inlined)
2. System fonts / Base layout
3. Template code for current activity
4. Activity content (text → images → audio)
5. Prefetch: Next likely activity

---

## Accessibility Requirements

- **Keyboard Navigation:** All interactive elements accessible via Tab, Enter/Space activation
- **Screen Reader:** Semantic HTML, ARIA labels on custom components, live regions for dynamic updates
- **Color Independence:** Never rely solely on color (icons + text for status)
- **Focus Indicators:** Visible 3px ring-primary ring-offset-2
- **Text Scaling:** Support up to 200% zoom without layout breaking
- **Dark Mode:** Consistent implementation across all templates and forms, automatic sync with system preference

---

## Teacher Console Specifics

### Dashboard Layout
- 3-column grid (lg): Activity overview | Recent student performance | Quick actions
- Mobile: Stack vertically with priority (Quick actions → Overview → Performance)

### Content Management
- Drag-and-drop: Visual affordances (dashed borders on drop zones)
- Manifest editor: Monaco-style code editor with JSON schema validation
- Cache invalidation: Prominent button with confirmation modal, shows affected resources

### A/B Testing Interface
- Side-by-side variant preview (split screen on desktop, tabs on mobile)
- Statistical confidence indicator: Progress ring with percentage
- Quick toggle: Switch UI for enabling/disabling experiments

---

## Student Activity Specifics

### Hero Section (Activity Start)
**Layout:** Full viewport, centered content, bg-gradient-to-br from-primary/10 to-secondary/10
- **Image:** 800x600px illustration (learning concept visualization), rounded-2xl, shadow-2xl
- **Title:** text-4xl font-bold, mb-4
- **Description:** text-lg text-on-surface-variant, max-w-prose
- **CTA:** Primary button "Start Activity", h-14, px-12, with arrow-right icon

### Progress Feedback
- Inline after each question: Icon (✓/✗) + brief explanation, slide-in-left animation
- Session summary: Card with score circle, time spent, areas to improve
- Celebration moments: Confetti (canvas-based, 2s duration) on milestone achievements

---

## Images

### Required Images
1. **Hero (Activity Start):** Friendly, diverse students engaging with content - 800x600px - Centered in hero section with subtle shadow
2. **Empty States:** Friendly illustration when no activities available - 400x300px - Centered with text below
3. **Achievement Badges:** SVG icons with gradient fills - 64x64px - Grid display in profile
4. **Activity Thumbnails:** Representative visuals per activity type - 320x180px (16:9) - Card header position

**Style:** Flat illustration style with 2-3 colors max from primary palette, accessible contrast, universal cultural representation

---

## Design Tokens (Template Enforcement)

### Mandated Tokens
- **Colors:** All from defined palette (HSL format), no custom colors
- **Spacing:** Only approved units (2, 4, 6, 8, 12, 16, 24)
- **Typography:** Defined scale only, no arbitrary font sizes
- **Borders:** radius-lg (0.5rem), radius-xl (0.75rem), radius-2xl (1rem)
- **Shadows:** elevation-1 through elevation-3 (Material Design shadow levels)

### Visual Regression Prevention
- Each template includes reference screenshots (light/dark mode)
- CI fails on: Unapproved colors, spacing, or typography deviations
- Storybook playground enforces token usage

---

**Design Philosophy:** Create a calm, focused learning environment where design supports pedagogy without distraction. Every pixel serves either learning effectiveness or teaching efficiency.