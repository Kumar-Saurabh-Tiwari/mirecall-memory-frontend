# UI Design Documentation

## Design System

### Color Palette

#### Primary Colors
- **Teal 600** (`#0f766e`) - Primary actions, active states
- **Teal 700** (`#0d5d54`) - Hover states, gradients
- **Teal 50** (`#f0fdfa`) - Active tab backgrounds, subtle highlights

#### Neutral Colors
- **Stone 50** (`#fafaf9`) - Page background
- **Stone 100** (`#f5f5f4`) - Card hover states, secondary backgrounds
- **Stone 200** (`#e7e5e4`) - Borders, dividers
- **Stone 600** (`#78716c`) - Secondary text
- **Stone 900** (`#1c1917`) - Primary text

#### Semantic Colors
- **Amber** - Warnings, loose ends, pending items
- **Blue** - Information, snoozed items
- **Green** - Success, receipts
- **Purple** - Photos, memories

### Typography

#### Font Stack
```css
font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

#### Scale
- **H1**: `text-3xl` (30px) - Page titles
- **H2**: `text-2xl` (24px) - Section titles
- **H3**: `text-xl` (20px) - Card titles
- **Body**: `text-base` (16px) - Regular text
- **Small**: `text-sm` (14px) - Metadata, labels
- **Tiny**: `text-xs` (12px) - Badges, chips

#### Weights
- **Semibold** (600) - Headings, important labels
- **Medium** (500) - Action buttons, emphasis
- **Regular** (400) - Body text

### Spacing

- **Card padding**: `p-6` (24px)
- **Section gaps**: `space-y-6` to `space-y-8`
- **Element gaps**: `space-x-3` to `space-x-4`
- **Page margins**: `px-6` (24px), `py-12` (48px)

### Borders & Shadows

#### Border Radius
- **Cards**: `rounded-xl` (12px) - Main content cards
- **Large cards**: `rounded-2xl` (16px) - Feature cards, modals
- **Buttons**: `rounded-lg` (8px) - Interactive elements
- **Pills**: `rounded-full` - Badges, tags

#### Shadows
- **Subtle**: `shadow-sm` - Default cards
- **Medium**: `shadow-md` - Hover states
- **Large**: `shadow-lg` - Modals, important elements
- **Extra Large**: `shadow-2xl` - Action sheets, overlays

### Animation Guidelines

#### Transitions
- **Duration**: 200ms for color changes
- **Spring animations**: For layout shifts (tabs, modals)
  - `damping: 30`
  - `stiffness: 300`

#### Micro-interactions
- **Hover**: Slight scale (1.02-1.05) or translate
- **Tap**: Scale down (0.95-0.98)
- **Entry**: Fade + slide from below
- **Exit**: Fade + slide down

#### Framer Motion Patterns
```jsx
// Card entry
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: index * 0.1 }}

// Hover scale
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Modal backdrop
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}

// Slide up modal
initial={{ y: '100%' }}
animate={{ y: 0 }}
transition={{ type: 'spring', damping: 30, stiffness: 300 }}
```

## Component Patterns

### File Card
- 12px icon/preview
- 24px padding
- Category badge with semantic colors
- Hover: Lift 2px with shadow
- Truncate long file names

### Action Buttons
- **Primary**: Teal gradient background
- **Secondary**: Stone background
- **Destructive**: Red/Stone combination
- Include icon + text for clarity
- Full width on mobile

### Empty States
- Centered layout
- 64px icon in stone background
- Short, friendly copy
- Encouraging tone

### Navigation
- Fixed top bar with backdrop blur
- Active state with animated background
- Icons + labels for clarity
- Smooth layout transitions

### Modal Patterns
- Action Sheet: Slide from bottom
- Handle at top (12px wide pill)
- Semi-transparent backdrop
- Close on backdrop click

## Page-Specific Guidelines

### Inbox
- Focus on recent activity
- Clear CTAs for each item
- Floating upload always accessible
- Drag-and-drop full screen overlay

### File Detail
- Large preview centered
- Expandable summary
- Grouped extracted info
- Action panel at bottom

### Timeline
- Vertical timeline with dots
- Event cards with photo grids
- Hover to preview more photos
- Date and location chips

### Reminders
- Tab-based filtering
- Color-coded by status
- Clear due dates/snooze info
- Multiple quick actions per item

### Digest
- Category grouping
- Calm, reassuring tone
- Bulk actions per category
- File previews within groups

### Vault
- Locked/unlocked states
- Security messaging prominent
- Encryption indicators
- Password field with show/hide

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus states on interactive elements
- Sufficient color contrast (WCAG AA)

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile Adaptations
- Single column layouts
- Full-width buttons
- Larger touch targets (44px minimum)
- Simplified navigation

## UI Principles

1. **Calm First**: Avoid aggressive colors, sudden movements
2. **Trust Through Transparency**: Show what's happening
3. **Reassurance**: Security messaging, gentle confirmations
4. **Clarity**: One primary action per screen
5. **Progressive Disclosure**: Show details on demand
6. **Emotional Design**: Personal, caring language

## Icon Usage

Use Lucide Icons consistently:
- **Inbox**: Inbox icon
- **Timeline**: Calendar
- **Reminders**: Bell
- **Vault**: Lock/Shield
- **Upload**: Upload/Plus
- **Actions**: ChevronRight for CTAs
- **Status**: CheckCircle, AlertCircle, Clock

## Do's and Don'ts

### Do
✓ Use soft shadows and rounded corners
✓ Provide gentle feedback for all actions
✓ Show loading states immediately
✓ Use reassuring language
✓ Maintain consistent spacing

### Don't
✗ Use harsh red or bright colors
✗ Show technical error messages
✗ Leave users waiting without feedback
✗ Use complex navigation
✗ Overwhelm with too many options

---

This design system creates a calm, trustworthy experience that makes users feel confident managing their important memories and documents.
