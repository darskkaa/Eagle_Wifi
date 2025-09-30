# Design Guidelines: Eduroam Signal Heatmap Mapper

## Design Approach: Utility-First Data Visualization

**Selected Framework:** Material Design principles adapted for data visualization
**Rationale:** This is a utility-focused application where clarity, usability, and quick data comprehension are paramount. The design prioritizes functional excellence over decorative elements.

## Core Design Principles

1. **Data-First Hierarchy:** Map and metrics are the hero elements
2. **Minimal Cognitive Load:** Clear information architecture with instant comprehension
3. **Mobile-Optimized:** Touch-friendly controls, readable data on small screens
4. **Performance Visual Feedback:** Color-coded signals that communicate quality at a glance

---

## Color Palette

### Primary Colors (Dark Mode Default)
- **Background Base:** 222 47% 11% (deep navy-charcoal)
- **Surface Elevated:** 222 47% 15% (slightly lighter panels)
- **Primary Brand:** 210 100% 56% (vibrant sky blue - represents good signal)
- **Primary Variant:** 210 100% 45% (deeper blue for active states)

### Signal Quality Gradient
- **Excellent Signal:** 142 76% 45% (emerald green)
- **Good Signal:** 160 84% 39% (teal)
- **Fair Signal:** 38 92% 50% (amber/gold)
- **Weak Signal:** 25 95% 53% (orange)
- **Poor Signal:** 0 84% 60% (coral red)

### UI Accents
- **Text Primary:** 210 40% 98% (near white)
- **Text Secondary:** 217 19% 60% (muted blue-gray)
- **Border/Divider:** 215 28% 17% (subtle dark borders)
- **Success:** 142 76% 45% (matches excellent signal)
- **Warning:** 38 92% 50% (matches fair signal)

---

## Typography

**Font Stack:** System font stack for performance
- Primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

**Type Scale:**
- **Display (Map Title):** text-2xl md:text-3xl, font-bold, tracking-tight
- **Headings:** text-xl md:text-2xl, font-semibold
- **Body:** text-base, font-normal, leading-relaxed
- **Data Labels:** text-sm, font-medium, tracking-wide
- **Metrics (Speed Test):** text-3xl md:text-4xl, font-bold, tabular-nums
- **Caption/Metadata:** text-xs, font-normal, text-secondary

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4 (16px)
- Section spacing: p-6, gap-6 (24px)
- Major spacing: p-8, gap-8 (32px)

**Container Strategy:**
- Map Container: Full viewport height minus header (h-[calc(100vh-64px)])
- Control Panels: Fixed width sidebars (w-80 on desktop, full width on mobile)
- Data Cards: max-w-sm for readability
- Forms: max-w-md centered for focused input

**Grid System:**
- Speed Test Results: grid-cols-3 (Download, Upload, Ping)
- Filter Controls: grid-cols-2 md:grid-cols-4
- Historical Data: Single column on mobile, grid-cols-2 on tablet+

---

## Component Library

### Navigation & Controls
- **Top Header:** Sticky bar with app title, location indicator, and primary actions
  - Height: h-16
  - Background: surface elevated with backdrop-blur
  - Shadow: shadow-lg for depth separation from map
  
- **Filter Panel:** Collapsible sidebar (mobile: bottom sheet)
  - Time range selector (segmented button group)
  - Metric toggle (Rating vs Speed)
  - Rounded corners: rounded-xl
  - Padding: p-6

### Map Interface
- **Leaflet Map:** Full-height interactive map centered on Holmes Hall
  - Custom markers with signal quality color coding
  - Cluster groups for dense data points
  - Zoom controls: Bottom-right position
  
- **Data Point Popups:**
  - Compact card design: rounded-lg, p-4
  - Metric grid showing averages
  - Mini chart.js visualization for historical trend
  - Dark theme with semi-transparent backdrop

### Data Submission
- **Speed Test Card:** Prominent floating action button (FAB) or bottom drawer
  - Primary CTA: "Run Speed Test" button (bg-primary, hover:bg-primary-variant)
  - Progress indicators during test (circular progress with percentage)
  - Results display: Large numbers with unit labels
  
- **Submission Form:**
  - Auto-populated GPS coordinates (read-only display)
  - Star rating input (1-5, large touch targets)
  - Submit button: Full-width on mobile, auto-width on desktop
  - Success feedback: Toast notification with green check

### Data Visualization
- **Heatmap Layer:** Leaflet.heat with custom gradient matching signal quality colors
- **Metric Cards:** 
  - Rounded: rounded-2xl
  - Padding: p-6
  - Background: surface elevated
  - Border: border border-divider
  
- **Chart.js Integration:**
  - Line charts for historical trends (transparent fill, bold line)
  - Bar charts for comparative metrics
  - Dark theme with grid lines at 20% opacity

### Buttons & Actions
- **Primary:** bg-primary text-white rounded-lg px-6 py-3 font-medium
- **Secondary:** bg-surface border border-primary text-primary rounded-lg px-6 py-3
- **Ghost/Icon:** p-2 rounded-lg hover:bg-surface transition-colors
- **FAB (Floating Action):** Fixed bottom-right, rounded-full, w-14 h-14, shadow-2xl

### Forms & Inputs
- **Text Inputs:** Dark bg-surface, border border-divider, rounded-lg, p-3
- **Focus State:** ring-2 ring-primary border-transparent
- **Labels:** text-sm font-medium mb-2 text-secondary
- **Radio/Checkboxes:** Custom styled with primary color
- **Star Rating:** Large interactive stars (text-2xl), hover and selected states with amber/gold

---

## Interactive States

- **Hover:** Subtle scale (scale-105) or background opacity change (opacity-80)
- **Active:** Slight scale down (scale-95) or deeper color variant
- **Focus:** 2px ring in primary color with offset
- **Loading:** Pulsing skeleton screens or spinner in primary color
- **Disabled:** opacity-40 with cursor-not-allowed

---

## Responsive Breakpoints

- **Mobile First:** Base styles for mobile (< 768px)
- **Tablet:** md: breakpoint for 2-column layouts
- **Desktop:** lg: breakpoint for full sidebar + map layout
- **Map Controls:** Stack vertically on mobile, horizontal on desktop

---

## Accessibility

- **Color Contrast:** All text meets WCAG AA standards (4.5:1 minimum)
- **Focus Indicators:** Visible 2px rings on all interactive elements
- **Touch Targets:** Minimum 44x44px for all buttons/controls
- **Screen Reader:** Semantic HTML, ARIA labels on map markers and charts
- **Keyboard Navigation:** Full keyboard access to filters, submission form, and map controls

---

## Performance Considerations

- **Map Loading:** Skeleton screen with subtle pulse animation
- **Data Points:** Cluster markers for >50 points to prevent lag
- **Speed Test:** Clear progress indicators (percentage + animation)
- **Image Usage:** Minimal - only for logo/branding if needed (no hero image)
- **Animations:** Subtle fade-ins and scale transforms only, no excessive motion