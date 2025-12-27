# VALIDA - Information Architecture & Sitemap

## App Overview
**Name**: VALIDA  
**Tagline**: "Validate what customers want—before you build. Improve satisfaction—after you launch."  
**Platform**: Mobile-first web app (responsive)  
**Navigation**: Bottom tab bar (text-only, no icons)

---

## Navigation Structure

### Bottom Navigation (5 Tabs - Text Only)
1. **Home**
2. **Validate**
3. **Improve**
4. **Inbox**
5. **Settings**

---

## Complete Sitemap

### 🏠 HOME
```
/
├── Today's Priority Card
├── Active Experiments List
├── Satisfaction Snapshot
└── Next Best Step Card
```

### ✓ VALIDATE
```
/validate
├── /validate (List View)
│   ├── Experiment Templates (Cards)
│   │   ├── Idea Validation Sprint
│   │   ├── Landing Offer Test
│   │   ├── Price & Package Test
│   │   └── Customer Interview
│   └── Active Experiments (Cards)
│
├── /validate/new
│   └── Template Selection
│
├── /validate/idea-sprint/new
│   ├── Step 1: Define Idea
│   ├── Step 2: Hypothesis
│   ├── Step 3: Test Method
│   ├── Step 4: Create Assets
│   └── Step 5: Decision
│
├── /validate/interview/new
│   ├── Create Interview Plan
│   ├── Recruit List
│   ├── Questions Builder
│   └── Review & Export
│
├── /validate/landing-test/new
│   ├── Offer Details
│   ├── Copy Builder
│   ├── Success Criteria
│   └── Review
│
├── /validate/price-test/new
│   ├── Package Options
│   ├── Pricing Variants
│   ├── Test Method
│   └── Review
│
└── /validate/[id]
    ├── Overview Tab
    ├── Results Tab
    ├── Insights Tab
    └── Actions
        ├── View Assets
        ├── Add Response
        ├── Mark Complete
        └── Archive
```

### ⚡ IMPROVE
```
/improve
├── /improve (Dashboard)
│   ├── Feedback Inbox Stats
│   ├── Top Insights Summary
│   ├── Priority Backlog Preview
│   └── Recent Activity
│
├── /improve/feedback
│   ├── Filter Bar (text-only)
│   │   ├── All
│   │   ├── Untagged
│   │   ├── Bug
│   │   ├── Feature
│   │   ├── Pricing
│   │   ├── Onboarding
│   │   └── Content
│   └── Feedback List (Cards)
│
├── /improve/feedback/[id]
│   ├── Feedback Detail
│   ├── Customer Context
│   └── Quick Actions
│       ├── Add Tags
│       ├── Convert to Backlog Item
│       └── Request Follow-up
│
├── /improve/insights
│   ├── Insights Dashboard
│   ├── Theme Clusters
│   │   ├── Pain Themes
│   │   ├── Delight Moments
│   │   └── Feature Requests
│   └── Sentiment Analysis Summary
│
├── /improve/backlog
│   ├── Priority Score Sort
│   ├── Backlog Cards
│   │   ├── Impact Badge
│   │   ├── Effort Badge
│   │   └── Status
│   └── Filter: All / To Do / In Progress / Done
│
├── /improve/backlog/[id]
│   ├── Item Detail
│   ├── Acceptance Criteria
│   ├── Linked Feedback
│   └── Actions
│       ├── Update Status
│       ├── Edit Priority
│       └── Create Follow-up Survey
│
└── /improve/backlog/[id]/follow-up
    ├── Follow-up Survey Builder
    ├── Target Customers
    └── Schedule & Send
```

### 💬 INBOX
```
/inbox
├── /inbox (List View)
│   ├── Filter Tabs
│   │   ├── All
│   │   ├── Survey Responses
│   │   ├── Interview Notes
│   │   └── Direct Messages
│   └── Response Cards
│
├── /inbox/[id]
│   ├── Response Detail
│   ├── Customer Profile
│   ├── Context (Source, Date, Experiment)
│   └── Quick Actions
│       ├── Tag
│       ├── Convert to Backlog
│       ├── Request Follow-up
│       └── Archive
│
└── /inbox/[id]/tag
    └── Tag Selection Modal
```

### ⚙️ SETTINGS
```
/settings
├── /settings (Main Menu)
│   ├── Workspace Settings
│   ├── Team Members
│   ├── Integrations
│   ├── Privacy & Data
│   ├── Billing
│   └── Sign Out
│
├── /settings/workspace
│   ├── Workspace Name
│   ├── Brand Details
│   └── Default Settings
│
├── /settings/team
│   ├── Team Members List
│   ├── Invite Member
│   └── Role Management
│
├── /settings/integrations
│   ├── Available Integrations (text list)
│   │   ├── Email (SMTP)
│   │   ├── Slack
│   │   ├── Webhooks
│   │   └── API Access
│   └── Connected Integrations
│
├── /settings/privacy
│   ├── Data Retention
│   ├── Export Data
│   └── Delete Account
│
└── /settings/billing
    ├── Current Plan
    ├── Usage Stats
    └── Update Payment
```

### 🎯 ONBOARDING (First-time Users)
```
/onboarding
├── /onboarding/welcome
│   └── Welcome Message
│
├── /onboarding/persona
│   └── Select Persona
│       ├── Small Business Owner
│       ├── Content Creator
│       └── UGC Creator
│
└── /onboarding/setup
    ├── Workspace Name
    └── First Goal Selection
```

### 🔐 AUTH
```
/auth
├── /auth/signin
├── /auth/signup
└── /auth/forgot-password
```

---

## Information Hierarchy

### Priority Levels
1. **Primary Action**: One per screen, prominent button
2. **Secondary Actions**: Text buttons, less prominent
3. **Tertiary Actions**: Inline links, minimal styling

### Content Density
- **Dense**: Lists, tables (Inbox, Backlog)
- **Spacious**: Forms, wizards (Validation flows)
- **Balanced**: Dashboards, overviews (Home, Improve)

### Navigation Patterns
- **Bottom Tab Bar**: Always visible, text-only labels
- **Top Bar**: Screen title + optional action (Edit, Skip, Save)
- **Back Navigation**: Browser back or explicit "Back" text button
- **Modal/Sheet**: Bottom sheet for quick actions, full screen for complex flows

---

## Mobile-First Breakpoints
- **Mobile**: 375px - 767px (primary target)
- **Tablet**: 768px - 1023px (adapted layout)
- **Desktop**: 1024px+ (centered, max-width constrained)

---

## Screen States
Each screen must handle:
- **Empty State**: First-time user, no data yet
- **Loading State**: Skeleton or minimal spinner
- **Error State**: Calm error message + retry action
- **Success State**: Confirmation + next action

---

## Key User Flows (Cross-Reference)
See `/docs/USER_FLOWS.md` for detailed journey maps:
1. Idea Validation Sprint (5-step wizard)
2. Customer Interview (plan → recruit → capture → summarize)
3. Feedback → Improvement (collect → tag → prioritize → backlog → follow-up)
4. Satisfaction Loop (send → collect → analyze → recommend)
