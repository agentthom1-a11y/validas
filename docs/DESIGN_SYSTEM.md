# VALIDA Design System
**Mobile-First | Text-Only | Premium Minimal**

---

## Design Principles

### Core Values
1. **Premium**: Quiet luxury aesthetic, refined details
2. **Elegant**: Minimal, spacious, calm
3. **Minimal**: Remove all unnecessary elements
4. **Modern**: Contemporary patterns, smooth interactions
5. **Calm**: No visual noise, predictable behavior

### Non-Negotiables
- ❌ **NO ICONS** anywhere (no emoji, no symbols)
- ❌ **NO ILLUSTRATIONS** (text and data only)
- ✅ **TEXT-ONLY** navigation and actions
- ✅ **MOBILE-FIRST** design (thumb-friendly)
- ✅ **HIERARCHY** through typography and spacing only

---

## Typography

### Font Family
- **Primary**: System font stack (San Francisco on iOS, Roboto on Android, Segoe UI on Windows)
- **Fallback**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif`
- **Monospace**: For code, IDs, technical data: `'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, monospace`

### Type Scale

| Use Case | Size | Weight | Line Height | Letter Spacing |
|----------|------|--------|-------------|----------------|
| **Large Title** | 28px | 600 | 34px | -0.5px |
| **Title 1** | 24px | 600 | 30px | -0.3px |
| **Title 2** | 20px | 600 | 26px | -0.2px |
| **Headline** | 18px | 600 | 24px | -0.1px |
| **Body Large** | 16px | 400 | 24px | 0 |
| **Body** | 15px | 400 | 22px | 0 |
| **Body Small** | 14px | 400 | 20px | 0 |
| **Caption** | 13px | 400 | 18px | 0 |
| **Micro** | 12px | 400 | 16px | 0.1px |

### Font Weights
- **Regular**: 400 (default body text)
- **Medium**: 500 (subtle emphasis)
- **Semibold**: 600 (headings, labels, buttons)
- **Bold**: 700 (reserved for extreme emphasis only)

### Text Color Hierarchy
- **Primary**: #000000 (main content)
- **Secondary**: #666666 (supporting text)
- **Tertiary**: #999999 (subtle labels, timestamps)
- **Disabled**: #CCCCCC (inactive states)

---

## Color Palette

### Grayscale (Primary)
```
--gray-50:   #FAFAFA  (backgrounds)
--gray-100:  #F5F5F5  (cards, input backgrounds)
--gray-200:  #EEEEEE  (borders, dividers)
--gray-300:  #E0E0E0  (hover states)
--gray-400:  #BDBDBD  (disabled)
--gray-500:  #9E9E9E  (tertiary text)
--gray-600:  #757575  (secondary text)
--gray-700:  #616161  (primary text)
--gray-900:  #212121  (headings, high emphasis)
--black:     #000000  (maximum contrast)
--white:     #FFFFFF  (backgrounds, cards)
```

### Accent Colors (Minimal Use)
```
--primary:   #000000  (primary buttons, active states)
--success:   #059669  (positive feedback, success states)
--warning:   #D97706  (warnings, attention needed)
--error:     #DC2626  (errors, destructive actions)
--info:      #2563EB  (informational messages)
```

### Semantic Colors
```
--background:     #FFFFFF  (main background)
--surface:        #FAFAFA  (card backgrounds)
--border:         #E0E0E0  (default borders)
--divider:        #F5F5F5  (section dividers)
--overlay:        rgba(0, 0, 0, 0.5)  (modal backdrop)
```

---

## Spacing System

### Base Unit: 4px
All spacing must be multiples of 4px for consistency.

| Token | Value | Use Case |
|-------|-------|----------|
| `xs` | 4px | Tight spacing, inline elements |
| `sm` | 8px | Compact spacing, dense lists |
| `md` | 12px | Default gap between related elements |
| `lg` | 16px | Card padding, section gaps |
| `xl` | 20px | Generous spacing, section headers |
| `2xl` | 24px | Large gaps between sections |
| `3xl` | 32px | Major section dividers |
| `4xl` | 40px | Screen-level spacing |
| `5xl` | 48px | Maximum spacing |

### Padding Standards
- **Screen padding**: 16px (horizontal), 20px (vertical)
- **Card padding**: 16px (all sides)
- **Button padding**: 12px (horizontal), 10px (vertical)
- **Input padding**: 12px (horizontal), 10px (vertical)
- **List item padding**: 16px (horizontal), 12px (vertical)

---

## Components

### Buttons

#### Primary Button
```
Background: #000000
Text: #FFFFFF
Font: 15px, semibold
Padding: 12px 20px
Border radius: 8px
Height: 44px (minimum touch target)
Text transform: None (preserve case)

States:
- Hover: Background #1A1A1A
- Active: Background #333333, scale(0.98)
- Disabled: Background #E0E0E0, Text #BDBDBD
```

#### Secondary Button
```
Background: #FFFFFF
Text: #000000
Border: 1px solid #E0E0E0
Font: 15px, semibold
Padding: 12px 20px
Border radius: 8px
Height: 44px

States:
- Hover: Background #FAFAFA
- Active: Background #F5F5F5, scale(0.98)
- Disabled: Border #F5F5F5, Text #BDBDBD
```

#### Ghost Button (Text Only)
```
Background: Transparent
Text: #000000
Font: 15px, medium
Padding: 8px 12px
No border

States:
- Hover: Background #F5F5F5
- Active: Background #EEEEEE
- Disabled: Text #BDBDBD
```

### Cards

#### Default Card
```
Background: #FFFFFF
Border: 1px solid #E0E0E0
Border radius: 12px
Padding: 16px
Shadow: 0 1px 3px rgba(0, 0, 0, 0.04)

States:
- Hover: Border #BDBDBD, Shadow: 0 2px 6px rgba(0, 0, 0, 0.08)
- Active: Background #FAFAFA
```

#### Elevated Card
```
Background: #FFFFFF
Border: None
Border radius: 12px
Padding: 16px
Shadow: 0 2px 8px rgba(0, 0, 0, 0.06)

States:
- Hover: Shadow: 0 4px 12px rgba(0, 0, 0, 0.1)
```

### Input Fields

#### Text Input
```
Background: #FAFAFA
Border: 1px solid #E0E0E0
Border radius: 8px
Padding: 12px
Font: 15px, regular
Height: 44px

States:
- Focus: Border #000000, Background #FFFFFF
- Error: Border #DC2626
- Disabled: Background #F5F5F5, Text #BDBDBD
```

#### Textarea
```
Same as text input, but:
Min height: 88px (2 lines)
Resize: Vertical only
```

#### Choice Chips
```
Background: #F5F5F5
Border: 1px solid transparent
Border radius: 20px
Padding: 8px 16px
Font: 14px, medium
Display: Inline-block
Gap: 8px between chips

States:
- Selected: Background #000000, Text #FFFFFF
- Hover: Border #E0E0E0
```

### Bottom Navigation

#### Tab Bar
```
Background: #FFFFFF
Border top: 1px solid #E0E0E0
Height: 64px
Padding: 8px 0
Shadow: 0 -1px 4px rgba(0, 0, 0, 0.04)

Tab Item:
- Width: Equal distribution (20% each for 5 tabs)
- Text: 11px, medium
- Padding: 8px
- Active: Text #000000, Bold
- Inactive: Text #999999, Regular
- Active indicator: 2px solid bar above tab
```

### Top Bar

```
Background: #FFFFFF
Border bottom: 1px solid #E0E0E0
Height: 56px
Padding: 0 16px
Display: Flex, space-between

Left: Back button (text) or empty
Center: Title (18px, semibold)
Right: Action button (text) or empty
```

### Progress Indicator

#### Linear Progress
```
Background: #F5F5F5
Height: 4px
Border radius: 2px
Fill: #000000
```

#### Step Indicator (Text Only)
```
"Step 2 of 5"
Font: 13px, regular
Color: #999999
```

### Lists

#### List Item
```
Background: #FFFFFF
Border bottom: 1px solid #F5F5F5
Padding: 16px
Min height: 60px

States:
- Hover: Background #FAFAFA
- Active: Background #F5F5F5
```

### Badges

#### Status Badge
```
Background: #F5F5F5
Text: #616161
Font: 12px, medium
Padding: 4px 8px
Border radius: 4px

Variants:
- Success: Background #D1FAE5, Text #065F46
- Warning: Background #FEF3C7, Text #92400E
- Error: Background #FEE2E2, Text #991B1B
```

### Dividers

#### Full Width
```
Border: 1px solid #F5F5F5
Margin: 20px 0
```

#### Inset
```
Border: 1px solid #F5F5F5
Margin: 16px 16px
```

---

## Layout

### Mobile Screen Container
```
Max width: 480px (center on larger screens)
Padding: 16px (horizontal)
Background: #FAFAFA
Min height: 100vh
```

### Content Area
```
Padding: 20px 16px
Background: #FAFAFA or #FFFFFF
Min height: calc(100vh - 120px) /* Account for top + bottom bars */
```

### Grid System
Use simple flex layouts, avoid complex grids:
- **Single column**: Default for mobile
- **Two column**: Only for small cards or chips
- **Gap**: 12px between items

---

## Animations & Transitions

### Timing Functions
```
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
--ease-out: cubic-bezier(0.0, 0, 0.2, 1)
--ease-in: cubic-bezier(0.4, 0, 1, 1)
```

### Duration
```
--duration-fast: 150ms (hover, focus)
--duration-base: 200ms (most transitions)
--duration-slow: 300ms (page transitions, modals)
```

### Common Transitions
- **Fade In**: `opacity 0 → 1`, 200ms ease-out
- **Slide Up**: `transform translateY(20px) → 0`, 300ms ease-out
- **Scale Press**: `transform scale(0.98)`, 150ms ease-in-out
- **Color Change**: `background-color, color`, 200ms ease-in-out

### Micro-interactions
- **Button Press**: Scale down to 0.98
- **Card Hover**: Lift shadow slightly
- **Input Focus**: Border color change + subtle glow
- **Page Enter**: Slide up + fade in

---

## Accessibility

### Touch Targets
- **Minimum size**: 44x44px (iOS standard)
- **Spacing**: 8px minimum between tappable elements

### Color Contrast
- **Text on white**: Minimum 4.5:1 contrast ratio
- **Primary text**: #000000 (21:1)
- **Secondary text**: #666666 (5.74:1)
- **Tertiary text**: #999999 (3.54:1) - use for non-critical text only

### Focus States
- **Visible focus ring**: 2px solid #000000, offset 2px
- **Keyboard navigation**: All interactive elements must be keyboard accessible

### Text Sizing
- **Base font**: 15px (scalable with user preferences)
- **Never below**: 12px for any critical content

---

## Responsive Behavior

### Mobile (< 768px)
- Single column layout
- Full-width cards
- Bottom navigation visible
- Top bar with centered title

### Tablet (768px - 1023px)
- Two column layout for cards/lists
- Bottom navigation remains
- Increased padding (24px)

### Desktop (≥ 1024px)
- Centered layout, max-width 480px
- Side margins to center content
- Bottom navigation can become side navigation (optional)
- Keyboard shortcuts enabled

---

## Empty States

### Structure
```
Vertical center alignment
Max width: 280px
Text center aligned

Title: 18px, semibold, #000000
Description: 14px, regular, #666666
Action: Primary button below
Spacing: 12px between elements
```

### Examples
- "No experiments yet" → "Create your first validation test"
- "Inbox empty" → "All caught up"
- "No feedback" → "Waiting for responses"

---

## Loading States

### Skeleton Screens
```
Background: #F5F5F5
Border radius: 4px
Animation: Pulse (opacity 1 → 0.6 → 1), 1.5s infinite

Card skeleton:
- Title bar: 60% width, 20px height
- Body lines: 100%, 80%, 90% width, 14px height
- Gap: 12px
```

### Spinner (Minimal Use)
```
Size: 24px
Stroke: 2px
Color: #000000
Animation: Rotate 360deg, 1s linear infinite
```

---

## Error States

### Inline Error
```
Text: 13px, regular
Color: #DC2626
Margin top: 4px
Below input field
```

### Error Message Card
```
Background: #FEE2E2
Border: 1px solid #FCA5A5
Border radius: 8px
Padding: 12px
Text: 14px, regular, #991B1B
```

---

## Data Visualization

### Text-Based Summaries (Preferred)
```
Example:
"78% satisfaction" 
"12 responses"
"3 high priority items"

Font: 24px, semibold
Supporting text: 13px, regular, #666666
```

### Simple Bar Charts
```
Horizontal bars only
Height: 8px
Background: #F5F5F5
Fill: #000000
Label: Left aligned, 14px
Value: Right aligned, 14px, semibold
Gap: 12px between bars
```

### Trend Indicators (Text Only)
```
"+12% from last week"
"↑" or "↓" can be used sparingly for trends
Color: Success (#059669) or Error (#DC2626)
```

---

## Composition Examples

### Screen Template
```
┌─────────────────────────┐
│ [Back]   Title   [Save] │ ← Top Bar (56px)
├─────────────────────────┤
│                         │
│   Content Area          │
│   (scrollable)          │
│                         │
│   Cards with 16px       │
│   padding and 12px      │
│   gaps                  │
│                         │
├─────────────────────────┤
│  Home  Validate Improve │ ← Bottom Nav (64px)
│        Inbox  Settings  │
└─────────────────────────┘
```

### Card Grid
```
┌─────────────────────────┐
│  Card Title             │
│  Supporting text here   │
│  describing the content │
│                         │
│  [Primary Action]       │
└─────────────────────────┘
       ↓ 12px gap
┌─────────────────────────┐
│  Card Title             │
│  Supporting text here   │
└─────────────────────────┘
```

### Form Layout
```
Label (13px, #666666)
↓ 4px
┌─────────────────────────┐
│ Input field             │
└─────────────────────────┘
↓ 4px (if error)
Error message (13px, #DC2626)
↓ 20px
Next label...
```

---

## Voice & Tone

### UI Copy Guidelines
- **Concise**: No fluff, get to the point
- **Clear**: Avoid jargon, use plain language
- **Confident**: Don't hedge ("might", "maybe")
- **Calm**: No urgency tactics, no hype
- **Helpful**: Guide, don't lecture

### Examples
✅ Good:
- "What are you validating today?"
- "Decision: proceed, refine, or pause"
- "3 high priority items"
- "Send follow-up survey"

❌ Avoid:
- "Let's get started! 🚀"
- "Awesome! You're crushing it! 💪"
- "Oops! Something went wrong 😅"
- "Click here!!!"

---

## Component Library Implementation

All components should be built as React components in:
`/app/components/ui/`

Required components:
- `Button.tsx` (Primary, Secondary, Ghost variants)
- `Card.tsx`
- `Input.tsx`
- `Textarea.tsx`
- `ChoiceChip.tsx`
- `Badge.tsx`
- `BottomNav.tsx`
- `TopBar.tsx`
- `Progress.tsx`
- `List.tsx`, `ListItem.tsx`
- `Divider.tsx`
- `EmptyState.tsx`
- `ErrorMessage.tsx`
