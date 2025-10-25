# Design Guidelines for Project V8 Payment Platform

## Design Approach
**System-Based Approach**: Following Material Design principles adapted for a modern payment platform, prioritizing clarity, trust, and efficient transaction flows. This utility-focused application requires clean information hierarchy and straightforward user journeys.

## Core Brand Identity (User-Specified Requirements)

**Brand Typography Treatment**:
- Homepage: "Project V8" - "Project" in white, "V8" in red (primary brand accent)
- Tagline: "Made By DriftV8" - "Drift" in white, "V8" in red
- Red accent color for all "V8" references throughout the platform

**Navigation Structure**:
- Home
- Orders
- Custom Order
- Contact

## Typography System

**Font Families** (via Google Fonts):
- Primary: Inter (clean, professional, excellent for UI)
- Accent: Outfit (modern, bold for headings and brand elements)

**Type Scale**:
- Hero Brand: 4xl to 6xl (Outfit, bold) - "Project V8"
- Tagline: xl to 2xl (Outfit, medium) - "Made By DriftV8"
- Page Headings: 3xl to 4xl (Outfit, semibold)
- Section Headings: xl to 2xl (Outfit, medium)
- Body Text: base to lg (Inter, regular)
- Labels/Meta: sm to base (Inter, medium)
- Buttons: base to lg (Inter, semibold)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-24
- Card gaps: gap-4 to gap-6
- Container max-width: max-w-7xl

**Grid Structure**:
- Orders display: 1 column mobile, 2-3 columns desktop
- Custom order form: Single column with logical grouping
- Payment method selection: 2-3 column grid

## Component Library

### Navigation
- Fixed top navigation bar with logo left, menu items right
- Mobile: Hamburger menu revealing slide-in navigation
- Active state indicator for current page
- Height: h-16 to h-20

### Homepage Hero Section
**No hero image** - Focus on clean, bold typography and immediate CTA
- Centered layout with generous vertical spacing (py-20 to py-32)
- Brand name prominence with color treatment as specified
- Tagline positioned directly below with reduced opacity for hierarchy
- Single prominent "Order Now" button (large, rounded, with subtle shadow)
- Optional: Trust indicators below CTA (payment method icons, security badge)

### Order History Cards
Each order displays:
- Order ID and date (header row)
- Product/service description
- Customer name (if available)
- Payment method with icon
- Amount paid
- "Reorder & Edit" button
- Card structure: Bordered, slight shadow, rounded corners, p-6

### Custom Order Form
**Multi-section form with clear progression**:

Section 1 - Category Selection:
- Pre-defined categories as large clickable cards (Discord Bots, Discord Servers, Web Development, Design Services, etc.)
- "Custom Category" input field
- Grid layout: 2-3 columns on desktop

Section 2 - Project Details:
- Category-specific fields (conditional display)
- "Describe Your Requirements" - Large textarea (min-h-32)
- File upload zone with drag-and-drop (bordered dashed, p-8, with upload icon)
- Shows uploaded file previews with remove option

Section 3 - Automatic Price Estimation:
- Prominent display of estimated cost
- Breakdown tooltip (time estimate, complexity factors)
- Clear disclaimer text about estimate nature
- Shows price WITHOUT VAT/BTW label

Section 4 - Payment Selection:
- Payment method cards (PayPal, CashApp, Crypto options)
- Each card shows icon, name, and selection state
- Selected state: border accent, background tint

### Payment Method Cards
- Icon + label layout
- Hover state: slight scale and shadow
- Selected state: border emphasis
- Size: Consistent height, flexible width (min-w-32)

### Contact Form
Simple, clean form:
- Name field
- Email field
- Subject field
- Message textarea
- Submit button
- Sends to: contact.driftV8.xyz (backend handling)
- Success/error message display

### Buttons
**Primary Button** (Order Now, Submit, Pay):
- Rounded (rounded-lg)
- Substantial padding (px-8 py-3)
- Prominent shadow
- Red accent for primary CTAs

**Secondary Button** (Reorder, Edit):
- Outlined style
- Same size as primary
- Subtle hover state

### Form Inputs
- Height: h-12
- Rounded: rounded-md
- Border: Subtle, increases on focus
- Padding: px-4
- Clear focus states with ring

### Icons
Use Heroicons (via CDN) throughout:
- Payment method icons
- Upload icon
- Navigation icons
- Status indicators
- Chevrons for expandable sections

## Page-Specific Layouts

### Homepage
- Full-width hero section (min-h-screen centered content)
- Brand display with color treatment
- Tagline
- Single CTA button
- Optional: Brief service highlights below fold (3-column feature grid)

### Orders Page
- Page header with title and filter options
- Orders grid/list (responsive columns)
- Empty state messaging if no orders
- Pagination if needed

### Custom Order Page
- Page title
- Progressive form with clear visual sections
- Sticky price estimation sidebar on desktop (optional)
- Form validation with inline error messages

### Contact Page  
- Split layout: Form (60%) + Info (40%) on desktop
- Info section: Email address, response time expectation
- Mobile: Stacked layout

## Animation Strategy
**Minimal, purposeful animations**:
- Smooth page transitions (fade-in on load)
- Button hover states (subtle scale)
- Form field focus transitions
- Price update animation (when estimation changes)
- Success confirmation (subtle bounce or checkmark)

Avoid: Auto-playing animations, parallax effects, decorative animations

## Accessibility
- Proper heading hierarchy (h1, h2, h3)
- Form labels associated with inputs
- ARIA labels for icon buttons
- Keyboard navigation support
- Focus visible states
- Color contrast meeting WCAG AA standards
- Error messages with clear guidance

## Images
**No large hero images** - This platform prioritizes clean UI and quick task completion. Any imagery should be:
- Payment method logos (small, icon-sized)
- Trust badges/security indicators (if used)
- User-uploaded previews in custom order form
- Placeholder icons for empty states

Focus is on typography, clean forms, and efficient user flows rather than visual storytelling through imagery.