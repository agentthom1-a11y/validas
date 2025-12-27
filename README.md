# VALIDA

**Validate what customers want—before you build. Improve satisfaction—after you launch.**

VALIDA is a mobile-first SaaS application designed to help business owners, content creators, and UGC creators validate ideas, validate customers, improve customer experience, and increase customer satisfaction using fast feedback loops.

---

## 🎯 Product Vision

### Primary Outcomes
- **Find real customer pain fast** - Identify actual problems customers face
- **Validate demand with evidence** - Test ideas with data, not assumptions
- **Convert feedback into product improvements** - Turn insights into action
- **Track satisfaction + retention signals** - Monitor and improve customer happiness

### Target Users
1. **Small Business Owners**: Need fast validation, prefer simple tools, want clear next steps
2. **Content Creators**: Validate content angles, hooks, offers, and audience demand
3. **UGC Creators**: Test packages/pricing, identify brand needs, measure client satisfaction

---

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Deployment**: Vercel-ready

### Project Structure
```
/app
  /(main)           # Main app with bottom navigation
    /validate       # Validation experiments
    /improve        # Feedback & improvements
    /inbox          # Customer responses
    /settings       # App settings
  /(auth)           # Authentication flows
  /(onboarding)     # First-time user setup
  /components
    /ui             # Reusable UI components
    /layout         # Layout components
  /globals.css      # Global styles
  /page.tsx         # Home page

/docs
  /SITEMAP.md           # Complete app structure
  /DESIGN_SYSTEM.md     # UI specifications
  /USER_FLOWS.md        # Journey maps for core flows
  /BACKEND_SCHEMA.md    # Database & API specs
```

---

## 🎨 Design System

### Core Principles
- **Mobile-first**: Optimized for iPhone-sized screens, thumb-friendly
- **NO ICONS**: Text-only navigation and UI (no emoji, no symbols)
- **Elegant Minimal**: Premium feel through typography and spacing
- **Clean Hierarchy**: Rely on font size, weight, and spacing for structure
- **Calm & Confident**: No hype, no urgency tactics, just clarity

### Typography
- **System fonts**: Inter (primary), with native fallbacks
- **Scale**: 12px (micro) → 15px (body) → 24px (large title)
- **Weights**: Regular (400), Medium (500), Semibold (600)

### Color Palette
- **Grayscale-first**: Black (#000), White (#FFF), Gray scale
- **Accent colors**: Used sparingly for status (success, warning, error, info)
- **Background**: #FAFAFA (main), #FFFFFF (cards)

### Key Components
- **Buttons**: Primary (black), Secondary (outlined), Ghost (text-only)
- **Cards**: Soft shadows, rounded corners (12px), subtle borders
- **Inputs**: Focus states, error handling, clean aesthetics
- **Choice Chips**: Pill-shaped selection buttons
- **Progress**: Linear bars, step indicators
- **Badges**: Status indicators with semantic colors

See `/docs/DESIGN_SYSTEM.md` for complete specifications.

---

## 🗺️ App Structure

### Bottom Navigation (5 Tabs)
1. **Home** - Dashboard with priority actions and satisfaction snapshot
2. **Validate** - Create and manage validation experiments
3. **Improve** - Feedback triage, insights, and backlog
4. **Inbox** - All customer responses and messages
5. **Settings** - Account, workspace, team, integrations

### Core Modules

#### Validate
- **Idea Validation Sprint**: 5-step guided wizard to test new ideas
- **Customer Interview**: Structured interview planning and note-taking
- **Landing Offer Test**: Measure interest before building
- **Price & Package Test**: Find optimal pricing

**Output**: Copy-paste ready assets (survey questions, DM scripts, interview guides)

#### Improve
- **Feedback Inbox**: Collect and tag customer feedback
- **Insights Dashboard**: Auto-generated themes and patterns
- **Priority Backlog**: Score items by Impact × Frequency / Effort
- **Follow-up Surveys**: Ask customers after fixes

**Output**: Prioritized improvement backlog with acceptance criteria

#### Satisfaction Loop
- **CSAT**: Post-interaction satisfaction (1-5 scale)
- **NPS**: Quarterly Net Promoter Score (0-10)
- **CES**: Customer Effort Score after onboarding
- **Insights**: Top dissatisfaction drivers and delight moments

**Output**: Churn risk list, recommended actions, satisfaction trends

---

## 📊 Key User Flows

### Flow A: Idea Validation Sprint (~10 minutes)
1. Define idea (problem, target customer)
2. State hypothesis (what will customers do?)
3. Choose test method (survey, DM, landing, interview)
4. Generate assets (questions, scripts, copy)
5. Set decision criteria (proceed/refine/pause)

**Outcome**: Actionable experiment with clear success metrics

### Flow B: Customer Interview (~5 min setup)
1. Choose focus (problem, solution, pricing, UX)
2. Generate interview script
3. Conduct interview with note templates
4. Auto-summarize key insights
5. Suggested actions

**Outcome**: Deep customer insights and action recommendations

### Flow C: Feedback → Improvement (continuous)
1. Collect feedback from multiple sources
2. Auto-tag by category (bug, feature, pricing, etc.)
3. Score priority: (Impact × Frequency) / Effort
4. Add to backlog with acceptance criteria
5. Send follow-up survey after completion

**Outcome**: Data-driven improvement roadmap

### Flow D: Satisfaction Loop (automated)
1. Send CSAT/NPS/CES at trigger points
2. Collect responses with optional comments
3. Analyze sentiment and themes
4. Identify churn risk customers
5. Recommend actions

**Outcome**: Proactive retention and satisfaction management

See `/docs/USER_FLOWS.md` for detailed journey maps.

---

## 🗄️ Backend Schema

### Core Entities (PostgreSQL)
- **users**, **workspaces**, **workspace_members**
- **customers** (audience profiles with satisfaction metrics)
- **experiments** (validation tests)
- **assets** (generated content: surveys, scripts, copy)
- **responses** (customer responses to experiments)
- **feedback** (collected customer feedback)
- **insights** (extracted themes and patterns)
- **backlog_items** (prioritized improvements)
- **satisfaction_metrics** (CSAT/NPS/CES data)

### API Endpoints
- `/api/v1/auth/*` - Authentication
- `/api/v1/experiments/*` - CRUD experiments
- `/api/v1/responses/*` - Record and manage responses
- `/api/v1/feedback/*` - Feedback collection and tagging
- `/api/v1/insights/*` - Generate and view insights
- `/api/v1/backlog/*` - Priority backlog management
- `/api/v1/satisfaction/*` - Satisfaction metrics and surveys

See `/docs/BACKEND_SCHEMA.md` for complete schema and API specifications.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ 
- npm or pnpm

### Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production
```bash
# Create optimized build
npm run build

# Start production server
npm start
```

---

## 📱 Mobile-First Design

### Viewport
- **Target**: 375px - 480px (iPhone SE to iPhone Pro Max)
- **Max width**: 480px (centered on larger screens)
- **Touch targets**: Minimum 44x44px (iOS standard)

### Layout
- **Bottom navigation**: Always visible, 64px height
- **Top bar**: 56px height, optional back/action buttons
- **Content area**: Scrollable with 16px horizontal padding
- **Safe zones**: Respect iOS safe areas, bottom nav height

### Interactions
- **Thumb-friendly**: Primary actions in bottom 40% of screen
- **No tiny targets**: Minimum 44x44px for all tappable elements
- **Immediate feedback**: Active states, micro-animations
- **Smooth scrolling**: Native feel, pull-to-refresh where appropriate

---

## 🎯 UX Principles

1. **Mobile-first**: Designed for one-handed use
2. **One primary action per screen**: Clear focus, no confusion
3. **Progress transparency**: Always show where you are in a flow
4. **Fast input**: Choice chips, defaults, templates over typing
5. **Meaningful data only**: Hide noise, show insights
6. **Guided flows**: Always suggest "What's next?"
7. **Trust through consistency**: Predictable layouts and interactions
8. **Copy-paste ready outputs**: No manual assembly required

---

## 📝 Content & Voice

### Tone
- **Concise**: No fluff, direct communication
- **Clear**: Plain language, avoid jargon
- **Confident**: No hedging ("might", "maybe")
- **Calm**: No urgency tactics, no hype
- **Helpful**: Guide, don't lecture

### Examples
✅ Good:
- "What are you validating today?"
- "Decision: proceed, refine, or pause"
- "3 high priority items"

❌ Avoid:
- "Let's get started! 🚀"
- "Awesome! You're crushing it! 💪"
- "Oops! Something went wrong 😅"

---

## 🧩 Component Library

All components follow the design system and are located in `/app/components/ui/`:

- **Button** - Primary, Secondary, Ghost variants
- **Card** - Default and Elevated styles
- **Input** - Text input with label and error states
- **Textarea** - Multi-line text input
- **ChoiceChip** - Pill-shaped selection buttons
- **Badge** - Status indicators
- **Progress** - Linear progress bar
- **EmptyState** - Placeholder for empty data
- **Divider** - Section separators
- **TopBar** - Screen header with navigation
- **BottomNav** - Main app navigation
- **MobileContainer** - Responsive layout wrapper

All components are TypeScript-typed and fully responsive.

---

## 🧪 Testing & Quality

### Type Safety
- Full TypeScript coverage
- Strict mode enabled
- Component prop validation

### Code Style
- ESLint configured
- Consistent formatting
- No console warnings in production

### Accessibility
- Semantic HTML
- Keyboard navigation support
- Minimum 4.5:1 contrast ratios
- 44x44px touch targets

---

## 📦 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables
Create `.env.local` for local development:
```
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

---

## 🗺️ Roadmap

### Phase 1: Foundation (Current)
- ✅ Design system implementation
- ✅ Core UI components
- ✅ Main navigation structure
- ✅ Home, Validate, Improve, Inbox, Settings pages
- ⏳ Authentication flows
- ⏳ Onboarding sequence

### Phase 2: Validation Module
- ⏳ Idea Validation Sprint (5-step wizard)
- ⏳ Asset generation (surveys, scripts)
- ⏳ Customer Interview planner
- ⏳ Landing & Price test templates
- ⏳ Experiment tracking

### Phase 3: Improvement Module
- ⏳ Feedback collection & tagging
- ⏳ Auto-insight generation
- ⏳ Priority backlog with scoring
- ⏳ Follow-up survey builder

### Phase 4: Satisfaction Loop
- ⏳ CSAT/NPS/CES surveys
- ⏳ Sentiment analysis
- ⏳ Churn risk detection
- ⏳ Automated triggers

### Phase 5: Integrations
- ⏳ Email (SMTP)
- ⏳ Slack notifications
- ⏳ Webhooks
- ⏳ API access

---

## 📄 License

Proprietary - All rights reserved

---

## 🤝 Contributing

This is a proprietary project. For inquiries, contact the project owner.

---

## 📞 Support

For questions or support:
- Documentation: See `/docs` folder
- Issues: Create a ticket
- Email: support@valida.app (placeholder)

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
