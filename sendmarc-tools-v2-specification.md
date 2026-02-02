# Sendmarc Tools 2.0 - Complete Implementation Specification

## Executive Summary

Build a next-generation email security analysis platform that replaces MXToolbox as the default industry bookmark. The platform provides genuine utility first with integrated, non-intrusive lead generation. Single domain input reveals comprehensive analysis across all email authentication protocols.

**Core Philosophy:** "Utility-first, conversion-natural"

---

## Table of Contents

1. [Design System & Branding](#1-design-system--branding)
2. [Information Architecture](#2-information-architecture)
3. [Technical Architecture](#3-technical-architecture)
4. [Component Specifications](#4-component-specifications)
5. [Page Specifications](#5-page-specifications)
6. [API Specifications](#6-api-specifications)
7. [Lead Generation Logic](#7-lead-generation-logic)
8. [SEO Strategy](#8-seo-strategy)
9. [Implementation Phases](#9-implementation-phases)

---

## 1. Design System & Branding

### 1.1 Color Palette

```css
:root {
  /* Primary Colors */
  --color-primary: #0068D3;           /* Primary Blue - buttons, links */
  --color-primary-hover: #0073EA;     /* Light Blue - link hover */
  --color-primary-dark: #005BB5;      /* Dark Blue - button hover */
  
  /* Background Colors */
  --color-bg-page: #F9F9F9;           /* Page background */
  --color-bg-card: #FEFFFF;           /* Card/container background */
  --color-bg-input: #EEF2F6;          /* Input field background */
  --color-bg-dark: #041221;           /* Dark section background (results hero) */
  --color-bg-dark-card: rgba(255, 255, 255, 0.05);  /* Cards on dark background */
  
  /* Text Colors */
  --color-text-primary: #041221;      /* Primary text on light bg */
  --color-text-secondary: #5A6872;    /* Secondary/muted text */
  --color-text-on-dark: #FFFFFF;      /* Text on dark backgrounds */
  --color-text-on-dark-muted: rgba(255, 255, 255, 0.7);  /* Muted text on dark */
  
  /* Status Colors - Success */
  --color-success: #15B546;           /* Success green text/icons */
  --color-success-bg: #135327;        /* Success badge background */
  --color-success-bg-light: #D4EDDA;  /* Success background on light theme */
  --color-success-text-light: #78D996; /* Success text on dark bg */
  
  /* Status Colors - Error */
  --color-error: #B71322;             /* Error red text/icons */
  --color-error-bg: #65131A;          /* Error badge background */
  --color-error-bg-light: #F8D7DA;    /* Error background on light theme */
  --color-error-text-light: #F2BABE; /* Error text on dark bg */
  
  /* Status Colors - Warning */
  --color-warning: #D4A017;           /* Warning amber */
  --color-warning-bg: #7D5A0B;        /* Warning badge background */
  --color-warning-bg-light: #FFF3CD;  /* Warning background on light theme */
  --color-warning-text-light: #F5D78E; /* Warning text on dark bg */
  
  /* Status Colors - Info */
  --color-info: #0073EA;              /* Info blue */
  --color-info-bg: #0A3D6E;           /* Info badge background */
  
  /* Border Colors */
  --color-border: #E5E7EB;            /* Light border */
  --color-border-input: #D1D5DB;      /* Input border */
  --color-border-dark: rgba(255, 255, 255, 0.1);  /* Border on dark bg */
}
```

### 1.2 Typography

```css
:root {
  /* Font Family */
  --font-primary: 'NeueHaasDisplayRoman', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  /* If NeueHaasDisplay is unavailable, use Inter as fallback */
  --font-fallback: 'Inter', ui-sans-serif, system-ui, sans-serif;
  
  /* Font Sizes */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
  --text-5xl: 3rem;       /* 48px */
  
  /* Font Weights */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  
  /* Line Heights */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
}
```

### 1.3 Spacing Scale

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
}
```

### 1.4 Border Radius

```css
:root {
  --radius-sm: 0.25rem;   /* 4px - small elements */
  --radius-md: 0.5rem;    /* 8px - buttons, inputs */
  --radius-lg: 0.75rem;   /* 12px - cards */
  --radius-xl: 1rem;      /* 16px - large cards */
  --radius-2xl: 1.5rem;   /* 24px - hero sections */
  --radius-full: 9999px;  /* Pills, badges */
}
```

### 1.5 Shadows

```css
:root {
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

### 1.6 Logo & Assets

- **Logo:** Sendmarc shield logo with "SENDMARC Tools" text
- **Shield Icon:** Blue (#0068D3) shield with checkmark
- **Favicon:** Sendmarc shield icon

---

## 2. Information Architecture

### 2.1 Site Structure

```
/                                    → Homepage with domain input
├── /analyze/[domain]                → Unified domain report (THE main page)
│   └── #dmarc, #spf, #dkim, etc.   → Anchor links to sections
│
├── /tools/                          → SEO landing pages (funnel to /analyze)
│   ├── /tools/dmarc-checker
│   ├── /tools/spf-checker
│   ├── /tools/dkim-checker
│   ├── /tools/mx-lookup
│   ├── /tools/dns-lookup
│   ├── /tools/mta-sts-checker
│   ├── /tools/tls-rpt-checker
│   ├── /tools/bimi-checker
│   ├── /tools/blacklist-checker     → Standalone (IP-based input)
│   ├── /tools/header-analyzer       → Standalone (paste/upload input)
│   ├── /tools/spf-policy-tester     → Standalone (domain + IP input)
│   ├── /tools/cidr-calculator       → Standalone utility
│   └── /tools/dkim-generator        → Standalone utility
│
├── /learn/                          → Educational content hub
│   ├── /learn/what-is-dmarc
│   ├── /learn/what-is-spf
│   ├── /learn/what-is-dkim
│   ├── /learn/spf-lookup-limit
│   ├── /learn/dmarc-policies
│   └── /learn/[slug]
│
└── /compare/                        → Competitor comparisons (future)
    ├── /compare/sendmarc-vs-proofpoint
    └── /compare/sendmarc-vs-valimail
```

### 2.2 Navigation Structure

```
Primary Nav:
├── Analyze Domain (prominent input)
├── Tools ▾
│   ├── All-in-One Analysis
│   ├── ─────────────────
│   ├── DMARC Checker
│   ├── SPF Checker
│   ├── DKIM Checker
│   ├── MX Lookup
│   ├── DNS Lookup
│   ├── ─────────────────
│   ├── Blacklist Checker
│   ├── Header Analyzer
│   ├── SPF Policy Tester
│   ├── ─────────────────
│   ├── CIDR Calculator
│   └── DKIM Generator
├── Learn ▾
│   ├── What is DMARC?
│   ├── What is SPF?
│   ├── What is DKIM?
│   └── All Articles
└── [Sendmarc.com] (external link)

Footer:
├── Tools (list all)
├── Resources (learn articles)
├── Company
│   ├── About Sendmarc
│   ├── Contact Us
│   └── Privacy Policy
└── © Sendmarc
```

---

## 3. Technical Architecture

### 3.1 Tech Stack

```yaml
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS 3.4+
State: React Query (TanStack Query) for API caching
Animations: Framer Motion (subtle, purposeful)
Icons: Lucide React
Charts: Recharts (for score visualizations)
Testing: Jest + React Testing Library
Deployment: Vercel (recommended) or similar
```

### 3.2 Project Structure

```
sendmarc-tools/
├── app/
│   ├── layout.tsx                    # Root layout with nav/footer
│   ├── page.tsx                      # Homepage
│   ├── globals.css                   # Global styles + Tailwind
│   │
│   ├── analyze/
│   │   └── [domain]/
│   │       ├── page.tsx              # Unified report page
│   │       ├── loading.tsx           # Loading skeleton
│   │       └── error.tsx             # Error boundary
│   │
│   ├── tools/
│   │   ├── layout.tsx                # Tools layout
│   │   ├── dmarc-checker/
│   │   │   └── page.tsx
│   │   ├── spf-checker/
│   │   │   └── page.tsx
│   │   ├── dkim-checker/
│   │   │   └── page.tsx
│   │   ├── mx-lookup/
│   │   │   └── page.tsx
│   │   ├── dns-lookup/
│   │   │   └── page.tsx
│   │   ├── blacklist-checker/
│   │   │   └── page.tsx
│   │   ├── header-analyzer/
│   │   │   └── page.tsx
│   │   ├── spf-policy-tester/
│   │   │   └── page.tsx
│   │   ├── cidr-calculator/
│   │   │   └── page.tsx
│   │   └── dkim-generator/
│   │       └── page.tsx
│   │
│   ├── learn/
│   │   ├── page.tsx                  # Articles index
│   │   └── [slug]/
│   │       └── page.tsx              # Article page
│   │
│   └── api/
│       ├── analyze/
│       │   └── [domain]/
│       │       └── route.ts          # Unified analysis endpoint
│       ├── lookup/
│       │   ├── dmarc/route.ts
│       │   ├── spf/route.ts
│       │   ├── dkim/route.ts
│       │   ├── mx/route.ts
│       │   ├── dns/route.ts
│       │   ├── mta-sts/route.ts
│       │   ├── tls-rpt/route.ts
│       │   └── bimi/route.ts
│       ├── blacklist/route.ts
│       ├── header-analyze/route.ts
│       ├── spf-test/route.ts
│       └── dkim-generate/route.ts
│
├── components/
│   ├── ui/                           # Base UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Accordion.tsx
│   │   ├── CopyButton.tsx
│   │   ├── StatusIcon.tsx
│   │   └── ScoreCircle.tsx
│   │
│   ├── layout/                       # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── Container.tsx
│   │
│   ├── domain-input/                 # Domain input components
│   │   ├── DomainInput.tsx           # Main input component
│   │   └── DomainInputHero.tsx       # Hero version for homepage
│   │
│   ├── report/                       # Unified report components
│   │   ├── UnifiedReport.tsx         # Main report container
│   │   ├── ExecutiveSummary.tsx      # Top summary card
│   │   ├── StatusOverview.tsx        # Grid of status cards
│   │   ├── sections/
│   │   │   ├── DMARCSection.tsx
│   │   │   ├── SPFSection.tsx
│   │   │   ├── DKIMSection.tsx
│   │   │   ├── MXSection.tsx
│   │   │   ├── DNSSection.tsx
│   │   │   ├── MTASTSSection.tsx
│   │   │   ├── TLSRPTSection.tsx
│   │   │   ├── BIMISection.tsx
│   │   │   └── BlacklistSection.tsx
│   │   └── shared/
│   │       ├── RecordDisplay.tsx     # DNS record display
│   │       ├── ServiceBadge.tsx      # Detected service badges
│   │       ├── ExpandableSection.tsx
│   │       └── AnalyzeLink.tsx       # Link to detailed lookup
│   │
│   ├── lead-gen/                     # Lead generation components
│   │   ├── ContextualCTA.tsx         # Smart CTA based on results
│   │   ├── CompetitorCTA.tsx         # Competitor-specific messaging
│   │   └── TrialBanner.tsx           # Trial signup banner
│   │
│   └── tools/                        # Standalone tool components
│       ├── BlacklistChecker.tsx
│       ├── HeaderAnalyzer.tsx
│       ├── SPFPolicyTester.tsx
│       ├── CIDRCalculator.tsx
│       └── DKIMGenerator.tsx
│
├── lib/
│   ├── api/                          # API utilities
│   │   ├── dns.ts                    # DNS lookup functions
│   │   ├── parsers/
│   │   │   ├── dmarc.ts              # DMARC record parser
│   │   │   ├── spf.ts                # SPF record parser + explainer
│   │   │   ├── dkim.ts               # DKIM record parser
│   │   │   └── mta-sts.ts            # MTA-STS parser
│   │   ├── services/
│   │   │   ├── detector.ts           # Service detection (ESPs, etc.)
│   │   │   └── competitor.ts         # Competitor detection
│   │   └── blacklist.ts              # Blacklist checking
│   │
│   ├── utils/
│   │   ├── domain.ts                 # Domain validation/parsing
│   │   ├── ip.ts                     # IP address utilities
│   │   ├── cidr.ts                   # CIDR calculations
│   │   └── crypto.ts                 # DKIM key generation
│   │
│   ├── constants/
│   │   ├── services.ts               # Known service includes/patterns
│   │   ├── competitors.ts            # Competitor patterns
│   │   ├── blacklists.ts             # DNSBL list
│   │   └── selectors.ts              # Common DKIM selectors
│   │
│   └── types/
│       ├── analysis.ts               # Analysis result types
│       ├── records.ts                # DNS record types
│       └── api.ts                    # API response types
│
├── content/
│   └── learn/                        # MDX content for /learn pages
│       ├── what-is-dmarc.mdx
│       ├── what-is-spf.mdx
│       └── ...
│
├── public/
│   ├── logo.svg
│   ├── favicon.ico
│   └── og-image.png
│
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

### 3.3 Tailwind Configuration

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sendmarc: {
          // Primary
          blue: {
            50: '#E6F0FA',
            100: '#CCE1F5',
            200: '#99C3EB',
            300: '#66A5E1',
            400: '#3387D7',
            500: '#0068D3',  // Primary
            600: '#0073EA',  // Hover
            700: '#005BB5',
            800: '#004A94',
            900: '#003973',
            950: '#041221',  // Dark bg
          },
          // Grays
          gray: {
            50: '#F9F9F9',   // Page bg
            100: '#EEF2F6',  // Input bg
            200: '#E5E7EB',
            300: '#D1D5DB',
            400: '#9CA3AF',
            500: '#6B7280',
            600: '#5A6872',  // Secondary text
            700: '#374151',
            800: '#1F2937',
            900: '#111827',
          },
          // Status
          success: {
            light: '#D4EDDA',
            DEFAULT: '#15B546',
            dark: '#135327',
          },
          error: {
            light: '#F8D7DA',
            DEFAULT: '#B71322',
            dark: '#65131A',
          },
          warning: {
            light: '#FFF3CD',
            DEFAULT: '#D4A017',
            dark: '#7D5A0B',
          },
          info: {
            light: '#D1ECF1',
            DEFAULT: '#0073EA',
            dark: '#0A3D6E',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-primary)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 4. Component Specifications

### 4.1 Button Component

```tsx
// components/ui/Button.tsx
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'outline'
  size: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  disabled?: boolean
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  href?: string  // If provided, renders as link
}

// Styles by variant:
// primary: bg-sendmarc-blue-500 text-white hover:bg-sendmarc-blue-600
// secondary: bg-white text-sendmarc-blue-950 border border-gray-300 hover:bg-gray-50
// ghost: bg-transparent text-sendmarc-blue-500 hover:bg-sendmarc-blue-50
// outline: bg-transparent text-sendmarc-blue-500 border border-sendmarc-blue-500

// Sizes:
// sm: px-3 py-1.5 text-sm
// md: px-4 py-2 text-base
// lg: px-6 py-3 text-lg
```

### 4.2 Input Component

```tsx
// components/ui/Input.tsx
interface InputProps {
  label?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  error?: string
  helperText?: string
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  clearable?: boolean
  onClear?: () => void
}

// Base styles:
// bg-sendmarc-gray-100 border border-transparent rounded-lg
// focus:border-sendmarc-blue-500 focus:ring-2 focus:ring-sendmarc-blue-100
// Error state: border-sendmarc-error
```

### 4.3 Card Component

```tsx
// components/ui/Card.tsx
interface CardProps {
  variant?: 'light' | 'dark'
  padding?: 'sm' | 'md' | 'lg' | 'none'
  rounded?: 'md' | 'lg' | 'xl' | '2xl'
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
}

// Light variant: bg-white border border-gray-200
// Dark variant: bg-sendmarc-blue-950 text-white
```

### 4.4 Badge / Status Indicator

```tsx
// components/ui/Badge.tsx
interface BadgeProps {
  status: 'success' | 'error' | 'warning' | 'info' | 'neutral'
  variant?: 'solid' | 'soft' | 'outline'
  size?: 'sm' | 'md'
  children: React.ReactNode
  icon?: React.ReactNode
}

// Solid variants (for dark backgrounds):
// success: bg-sendmarc-success-dark text-sendmarc-success
// error: bg-sendmarc-error-dark text-red-200
// warning: bg-sendmarc-warning-dark text-yellow-200

// Soft variants (for light backgrounds):
// success: bg-sendmarc-success-light text-green-800
// error: bg-sendmarc-error-light text-red-800
// warning: bg-sendmarc-warning-light text-yellow-800
```

### 4.5 Score Circle Component

```tsx
// components/ui/ScoreCircle.tsx
interface ScoreCircleProps {
  score: number           // 0-100 for overall, 0-5 for categories
  maxScore?: number       // Default 100
  size?: 'sm' | 'md' | 'lg'
  label?: string          // e.g., "Low Risk", "High Risk"
  showPercentage?: boolean
  colorThresholds?: {
    success: number       // Score >= this = green
    warning: number       // Score >= this = amber
    // Below warning = red
  }
}

// Sizes:
// sm: 48px diameter
// md: 80px diameter
// lg: 120px diameter

// Uses SVG with stroke-dasharray for animated fill
// Color based on score thresholds
```

### 4.6 Accordion / Expandable Section

```tsx
// components/ui/Accordion.tsx
interface AccordionProps {
  title: string
  subtitle?: string
  status?: 'success' | 'error' | 'warning' | 'info'
  defaultOpen?: boolean
  children: React.ReactNode
  actions?: React.ReactNode  // Right side actions when collapsed
}

// Header shows: status icon + title + subtitle + expand chevron
// Smooth height animation on expand/collapse
// Click anywhere on header to toggle
```

### 4.7 Copy Button

```tsx
// components/ui/CopyButton.tsx
interface CopyButtonProps {
  text: string
  variant?: 'icon' | 'text' | 'button'
  onCopy?: () => void
}

// Shows "Copied!" feedback for 2 seconds after click
// Icon variant: just copy icon
// Text variant: "Copy" text that changes to "Copied!"
// Button variant: Full button with icon
```

### 4.8 Tooltip

```tsx
// components/ui/Tooltip.tsx
interface TooltipProps {
  content: React.ReactNode
  children: React.ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
  trigger?: 'hover' | 'click'
  maxWidth?: number
}

// Dark tooltip on light backgrounds
// Light tooltip on dark backgrounds
// Arrow pointing to trigger element
```

### 4.9 Domain Input Component

```tsx
// components/domain-input/DomainInput.tsx
interface DomainInputProps {
  placeholder?: string
  buttonText?: string
  size?: 'md' | 'lg'
  onSubmit: (domain: string) => void
  loading?: boolean
  autoFocus?: boolean
}

// Features:
// - Domain validation (removes protocol, www, paths)
// - Clear button when value present
// - Loading state on button
// - Enter key submission
// - Error message for invalid domains
```

### 4.10 Executive Summary Component

```tsx
// components/report/ExecutiveSummary.tsx
interface ExecutiveSummaryProps {
  domain: string
  overallScore: number
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  summary: {
    good: string[]      // List of positive findings
    warnings: string[]  // List of warnings
    critical: string[]  // List of critical issues
  }
  humanReadableSummary: string  // AI-generated plain English summary
}

// Layout:
// - Risk level badge (Low Risk / Medium Risk / High Risk / Critical)
// - Overall score circle
// - Human-readable summary paragraph
// - Count badges: ✅ X good, ⚠️ Y warnings, ❌ Z critical
// - Primary CTA button (contextual based on findings)
```

---

## 5. Page Specifications

### 5.1 Homepage (`/`)

**Purpose:** Primary entry point, prominently features domain input

**Layout:**
```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]                    [Tools ▾] [Learn ▾]    [sendmarc.com] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                     Check Your Domain's                         │
│                    Email Security Score                         │
│                                                                 │
│        Get a comprehensive analysis of your DMARC, SPF,        │
│          DKIM, and email authentication setup in seconds.       │
│                                                                 │
│     ┌─────────────────────────────────────┐ ┌────────────┐     │
│     │    Enter your domain...             │ │  Analyze   │     │
│     └─────────────────────────────────────┘ └────────────┘     │
│                      e.g., example.com                          │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│     ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│     │ DMARC   │ │ SPF     │ │ DKIM    │ │ MX      │           │
│     │ Checker │ │ Checker │ │ Checker │ │ Lookup  │           │
│     └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│     ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│     │Blacklist│ │ Header  │ │ CIDR    │ │ DKIM    │           │
│     │ Checker │ │Analyzer │ │  Calc   │ │  Gen    │           │
│     └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│     Why Check Your Email Security?                              │
│     [Brief educational content about importance]                │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                    Need help with DMARC?                        │
│  Within 90 days, we ensure only authenticated emails reach      │
│  inboxes using your domain.                                     │
│                          [Contact Us] [Start Trial]             │
├─────────────────────────────────────────────────────────────────┤
│ [Footer with links]                                             │
└─────────────────────────────────────────────────────────────────┘
```

**Behavior:**
- Domain input auto-focuses on page load
- On submit, navigates to `/analyze/[domain]`
- Tool cards link to respective SEO landing pages

### 5.2 Unified Report Page (`/analyze/[domain]`)

**Purpose:** THE main page - comprehensive domain analysis

**URL Structure:** `/analyze/google.com`

**Data Loading:**
- Server-side: Initial DNS lookups (fast)
- Client-side: Blacklist check, competitor detection (can be slower)

**Layout:**

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]                    [Tools ▾] [Learn ▾]    [sendmarc.com] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Domain: ┌─────────────────────────────────┐ ┌────────┐        │
│          │ google.com                    ✕ │ │Analyze │        │
│          └─────────────────────────────────┘ └────────┘        │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                     DARK BACKGROUND SECTION                 │ │
│ │                                                             │ │
│ │  Analysis for google.com                     [Share] [PDF]  │ │
│ │                                                             │ │
│ │  ┌─────────────────────────────────────────────────────┐   │ │
│ │  │              EXECUTIVE SUMMARY                       │   │ │
│ │  │                                                      │   │ │
│ │  │  ┌──────────┐                                        │   │ │
│ │  │  │    95    │  Low Risk                              │   │ │
│ │  │  │  Overall │                                        │   │ │
│ │  │  └──────────┘                                        │   │ │
│ │  │                                                      │   │ │
│ │  │  Your domain is well-protected against impersonation │   │ │
│ │  │  with proper DMARC enforcement. Consider adding BIMI │   │ │
│ │  │  to display your logo in recipient inboxes.          │   │ │
│ │  │                                                      │   │ │
│ │  │  ✅ 6 passed  ⚠️ 2 warnings  ❌ 1 issue              │   │ │
│ │  │                                                      │   │ │
│ │  │                              [Add BIMI to Your Domain →] │ │
│ │  └─────────────────────────────────────────────────────┘   │ │
│ │                                                             │ │
│ │  STATUS OVERVIEW                                            │ │
│ │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐              │ │
│ │  │ DMARC  │ │  SPF   │ │  DKIM  │ │   MX   │              │ │
│ │  │ ✅ 5/5 │ │ ✅ 5/5 │ │ ⚠️ 4/5 │ │ ✅ 5/5 │              │ │
│ │  └────────┘ └────────┘ └────────┘ └────────┘              │ │
│ │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐              │ │
│ │  │MTA-STS │ │TLS-RPT │ │  BIMI  │ │Blklist │              │ │
│ │  │ ✅ 5/5 │ │ ✅ 5/5 │ │ ❌ 0/5 │ │ ✅ Clean│              │ │
│ │  └────────┘ └────────┘ └────────┘ └────────┘              │ │
│ │                                                             │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  DETAILED ANALYSIS                                              │
│                                                                 │
│  ▼ DMARC (Domain-based Message Authentication)    ✅ Configured │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Record:                                                     ││
│  │ v=DMARC1; p=reject; rua=mailto:dmarc@google.com    [Copy]  ││
│  │                                                             ││
│  │ ✅ Policy set to 'reject' - maximum protection              ││
│  │ ✅ Aggregate reporting configured                           ││
│  │ ⚠️ No forensic reporting (ruf) - consider adding           ││
│  │                                                             ││
│  │ PARSED VALUES:                                              ││
│  │ ┌─────────────┬─────────────────────────────────────────┐  ││
│  │ │ Policy      │ reject (✅ Recommended)                  │  ││
│  │ │ Subdomain   │ Inherits from parent                    │  ││
│  │ │ Percentage  │ 100%                                     │  ││
│  │ │ Reports To  │ dmarc@google.com                        │  ││
│  │ └─────────────┴─────────────────────────────────────────┘  ││
│  │                                                             ││
│  │ 💡 Your DMARC is fully enforced. Excellent!                ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  ▶ SPF (Sender Policy Framework)                  ✅ Valid      │
│  ▶ DKIM (DomainKeys Identified Mail)              ⚠️ 1 Warning  │
│  ▶ MX Records                                     ✅ Configured │
│  ▶ MTA-STS                                        ✅ Enforcing  │
│  ▶ TLS-RPT                                        ✅ Configured │
│  ▶ BIMI (Brand Logo)                              ❌ Not Found  │
│  ▶ DNS Infrastructure                             ✅ Healthy    │
│  ▶ Blacklist Status                               ✅ Clean      │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                    Need help with DMARC?                        │
│  Within 90 days, we ensure only authenticated emails reach      │
│  inboxes using your domain.                                     │
│                          [Contact Us] [Start Trial]             │
├─────────────────────────────────────────────────────────────────┤
│ [Footer]                                                        │
└─────────────────────────────────────────────────────────────────┘
```

**Expandable Section Details:**

Each section when expanded shows:
1. **Raw Record** - The actual DNS record with copy button
2. **Parsed Values** - Human-readable table of all values
3. **Status Checks** - List of checks with ✅/⚠️/❌ indicators
4. **Detected Services** - For SPF, show recognized includes (Mailchimp, Google, etc.)
5. **Recommendations** - Actionable tips based on findings
6. **Learn More** - Link to educational content

**SPF Section Special Features:**
```
DETECTED SERVICES:
┌─────────────────────────────────────────────────────────────┐
│ 🟢 Google Workspace       include:_spf.google.com          │
│ 🟡 Mailchimp              include:servers.mcsv.net         │
│    ⚠️ High-volume ESP - ensure proper DKIM signing          │
│ 🟢 Amazon SES             include:amazonses.com            │
│ 🔴 SendGrid               include:sendgrid.net             │
│    ⚠️ Not recommended for transactional email - high abuse  │
└─────────────────────────────────────────────────────────────┘

LOOKUP ANALYSIS:
Used: 4 of 10 lookups
├── include:_spf.google.com (2 lookups)
├── include:servers.mcsv.net (1 lookup)  
└── include:amazonses.com (1 lookup)

✅ Plenty of room for additional services
```

**DKIM Section Special Features:**
```
SELECTORS CHECKED:
┌───────────────┬────────────┬──────────────┬────────────────┐
│ Selector      │ Status     │ Key Length   │ Algorithm      │
├───────────────┼────────────┼──────────────┼────────────────┤
│ google        │ ✅ Found   │ 2048-bit ✅  │ RSA-SHA256     │
│ selector1     │ ✅ Found   │ 1024-bit ⚠️  │ RSA-SHA256     │
│ selector2     │ ❌ Missing │ -            │ -              │
│ k1            │ ❌ Missing │ -            │ -              │
└───────────────┴────────────┴──────────────┴────────────────┘

⚠️ selector1 uses 1024-bit key. Consider upgrading to 2048-bit
   for better security. [Learn why →]
```

### 5.3 SEO Tool Landing Pages (`/tools/[tool]`)

**Purpose:** Capture SEO traffic, funnel to unified report

**Example: `/tools/dmarc-checker`**

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  H1: Free DMARC Record Checker & Analyzer                       │
│                                                                 │
│  Instantly check and validate your domain's DMARC record.       │
│  Get detailed analysis with actionable recommendations.         │
│                                                                 │
│  ┌────────────────────────────────────┐ ┌───────────────┐      │
│  │ Enter domain to check DMARC...    │ │ Check DMARC   │      │
│  └────────────────────────────────────┘ └───────────────┘      │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  H2: What is DMARC?                                             │
│  [200-300 words explaining DMARC in plain English]              │
│                                                                 │
│  H2: Understanding Your DMARC Results                           │
│  [Explanation of policy values: none, quarantine, reject]       │
│  [Table showing what each tag means]                            │
│                                                                 │
│  H2: Common DMARC Errors and How to Fix Them                    │
│  [FAQ-style content - great for featured snippets]              │
│  - What does "p=none" mean?                                     │
│  - Why is my DMARC record not found?                            │
│  - How do I set up DMARC reporting?                             │
│                                                                 │
│  H2: DMARC Best Practices                                       │
│  [Actionable recommendations]                                   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  Related Tools                                                  │
│  [SPF Checker] [DKIM Checker] [MX Lookup] [Header Analyzer]     │
├─────────────────────────────────────────────────────────────────┤
│ [CTA Banner] [Footer]                                           │
└─────────────────────────────────────────────────────────────────┘
```

**On Submit:** Redirect to `/analyze/[domain]#dmarc`

### 5.4 Standalone Tool Pages

**Blacklist Checker (`/tools/blacklist-checker`):**
- Input: IP address
- Shows: List of DNSBLs checked with status
- No funnel to /analyze (IP-based, not domain-based)

**Header Analyzer (`/tools/header-analyzer`):**
- Input: Paste email headers OR upload .eml file
- Shows: Parsed headers, authentication results, routing path
- Highlight: SPF/DKIM/DMARC pass/fail in headers

**SPF Policy Tester (`/tools/spf-policy-tester`):**
- Input: Email address (domain extracted) + IP address
- Shows: Whether that IP is authorized to send for that domain
- Include: Full SPF evaluation path

**CIDR Calculator (`/tools/cidr-calculator`):**
- Input modes: IP to check, CIDR to range, Range to CIDR
- Pure utility, no lead gen

**DKIM Generator (`/tools/dkim-generator`):**
- Input: Domain, selector, key size (1024/2048)
- Output: Public key DNS record, private key for server
- Warning about securing private key

---

## 6. API Specifications

### 6.1 Unified Analysis Endpoint

```typescript
// GET /api/analyze/[domain]
// Returns comprehensive analysis for a domain

interface AnalysisResponse {
  domain: string
  timestamp: string
  
  overall: {
    score: number           // 0-100
    riskLevel: 'low' | 'medium' | 'high' | 'critical'
    summary: {
      good: string[]
      warnings: string[]
      critical: string[]
    }
    humanSummary: string    // Plain English summary
  }
  
  dmarc: {
    status: 'valid' | 'invalid' | 'missing'
    score: number           // 0-5
    record: string | null
    parsed: {
      version: string
      policy: 'none' | 'quarantine' | 'reject'
      subdomainPolicy: 'none' | 'quarantine' | 'reject' | null
      percentage: number
      aggregateReports: string[]
      forensicReports: string[]
      alignmentMode: {
        spf: 'relaxed' | 'strict'
        dkim: 'relaxed' | 'strict'
      }
    } | null
    checks: Check[]
    recommendations: string[]
  }
  
  spf: {
    status: 'valid' | 'invalid' | 'missing' | 'permerror' | 'temperror'
    score: number
    record: string | null
    parsed: {
      version: string
      mechanisms: SPFMechanism[]
      qualifier: 'pass' | 'softfail' | 'fail' | 'neutral'
      lookupCount: number
      maxLookups: number
    } | null
    detectedServices: DetectedService[]
    checks: Check[]
    recommendations: string[]
  }
  
  dkim: {
    status: 'found' | 'partial' | 'missing'
    score: number
    selectors: DKIMSelector[]
    checks: Check[]
    recommendations: string[]
  }
  
  mx: {
    status: 'valid' | 'invalid' | 'missing'
    score: number
    records: MXRecord[]
    provider: string | null
    checks: Check[]
  }
  
  mtaSts: {
    status: 'enforcing' | 'testing' | 'none' | 'missing'
    score: number
    record: string | null
    policy: MTASTSPolicy | null
    checks: Check[]
  }
  
  tlsRpt: {
    status: 'valid' | 'missing'
    score: number
    record: string | null
    reportingAddresses: string[]
    checks: Check[]
  }
  
  bimi: {
    status: 'valid' | 'missing'
    score: number
    record: string | null
    logoUrl: string | null
    certificateUrl: string | null
    checks: Check[]
  }
  
  dns: {
    provider: string | null
    nameservers: string[]
    aRecord: string | null
    aaaaRecord: string | null
  }
  
  blacklist: {
    status: 'clean' | 'listed' | 'checking'
    listedOn: string[]
    checkedCount: number
  }
  
  competitor: {
    detected: string | null  // 'proofpoint' | 'valimail' | 'dmarcian' | etc.
    signals: string[]
  }
  
  cta: {
    type: 'trial' | 'demo' | 'competitor' | 'upgrade' | 'bimi'
    headline: string
    message: string
    buttonText: string
    buttonUrl: string
  }
}

interface Check {
  id: string
  status: 'pass' | 'fail' | 'warning' | 'info'
  message: string
  details?: string
  learnMoreUrl?: string
}

interface DetectedService {
  name: string            // "Google Workspace", "Mailchimp", etc.
  include: string         // The actual include mechanism
  status: 'good' | 'caution' | 'warning'
  note?: string           // Warning message if applicable
  icon?: string           // URL to service icon
}

interface DKIMSelector {
  selector: string
  status: 'found' | 'missing'
  keyLength?: number
  algorithm?: string
  record?: string
}

interface SPFMechanism {
  type: 'include' | 'a' | 'mx' | 'ip4' | 'ip6' | 'exists' | 'redirect'
  value: string
  qualifier: '+' | '-' | '~' | '?'
  lookups: number
}
```

### 6.2 Individual Lookup Endpoints

```typescript
// GET /api/lookup/dmarc?domain=example.com
// GET /api/lookup/spf?domain=example.com
// GET /api/lookup/dkim?domain=example.com&selector=google
// GET /api/lookup/mx?domain=example.com
// GET /api/lookup/dns?domain=example.com&type=A
// GET /api/lookup/mta-sts?domain=example.com
// GET /api/lookup/tls-rpt?domain=example.com
// GET /api/lookup/bimi?domain=example.com
```

### 6.3 Utility Endpoints

```typescript
// POST /api/blacklist
// Body: { ip: "1.2.3.4" }
// Returns: { listed: boolean, lists: string[], checked: number }

// POST /api/header-analyze  
// Body: { headers: "raw email headers..." }
// Returns: { parsed headers, auth results, routing }

// POST /api/spf-test
// Body: { domain: "example.com", ip: "1.2.3.4" }
// Returns: { result: 'pass' | 'fail' | 'softfail' | 'neutral', explanation }

// POST /api/dkim-generate
// Body: { domain: "example.com", selector: "mail", keySize: 2048 }
// Returns: { publicKey, privateKey, dnsRecord }
```

---

## 7. Lead Generation Logic

### 7.1 Contextual CTA Decision Matrix

```typescript
// lib/lead-gen/cta-logic.ts

interface CTADecision {
  type: 'trial' | 'demo' | 'competitor' | 'upgrade' | 'bimi' | 'none'
  priority: number
  headline: string
  message: string
  buttonText: string
  buttonUrl: string
}

function determineCTA(analysis: AnalysisResponse): CTADecision {
  const { dmarc, spf, competitor, bimi } = analysis
  
  // Priority 1: Competitor detected
  if (competitor.detected === 'proofpoint') {
    return {
      type: 'competitor',
      priority: 1,
      headline: 'Using Proofpoint for DMARC?',
      message: 'Sendmarc customers typically save 30-50% on their annual DMARC costs while getting faster support and easier management.',
      buttonText: 'Compare Pricing',
      buttonUrl: '/compare/sendmarc-vs-proofpoint'
    }
  }
  
  if (competitor.detected === 'valimail') {
    return {
      type: 'competitor',
      priority: 1,
      headline: 'Considering a Valimail Alternative?',
      message: 'See how Sendmarc compares on features, support, and pricing.',
      buttonText: 'Compare Solutions',
      buttonUrl: '/compare/sendmarc-vs-valimail'
    }
  }
  
  // Priority 2: No DMARC or p=none
  if (dmarc.status === 'missing') {
    return {
      type: 'trial',
      priority: 2,
      headline: 'Your Domain is Unprotected',
      message: 'Without DMARC, anyone can send emails pretending to be you. Start a free trial and we\'ll help you get protected in 90 days.',
      buttonText: 'Start Free Trial',
      buttonUrl: 'https://sendmarc.com/trial'
    }
  }
  
  if (dmarc.parsed?.policy === 'none') {
    return {
      type: 'trial',
      priority: 2,
      headline: 'Your DMARC Needs Enforcement',
      message: 'Your DMARC is set to "none" which only monitors - it doesn\'t block attackers. We\'ll help you safely move to full enforcement.',
      buttonText: 'Get to p=reject',
      buttonUrl: 'https://sendmarc.com/trial'
    }
  }
  
  // Priority 3: p=quarantine (almost there)
  if (dmarc.parsed?.policy === 'quarantine') {
    return {
      type: 'upgrade',
      priority: 3,
      headline: 'You\'re Almost There!',
      message: 'Moving from quarantine to reject is the final step to full protection. Let us help you make the transition safely.',
      buttonText: 'Complete Your Protection',
      buttonUrl: 'https://sendmarc.com/demo'
    }
  }
  
  // Priority 4: Fully protected but no BIMI
  if (dmarc.parsed?.policy === 'reject' && bimi.status === 'missing') {
    return {
      type: 'bimi',
      priority: 4,
      headline: 'Add Your Logo to Emails',
      message: 'Congratulations on full DMARC protection! Take it further with BIMI to display your logo in recipient inboxes.',
      buttonText: 'Learn About BIMI',
      buttonUrl: 'https://sendmarc.com/bimi'
    }
  }
  
  // Priority 5: Everything good
  return {
    type: 'none',
    priority: 5,
    headline: 'Excellent Email Security!',
    message: 'Your domain is well protected. Want to ensure it stays that way with continuous monitoring?',
    buttonText: 'Explore Monitoring',
    buttonUrl: 'https://sendmarc.com/monitoring'
  }
}
```

### 7.2 Competitor Detection

```typescript
// lib/api/services/competitor.ts

interface CompetitorSignal {
  competitor: string
  signal: string
  confidence: 'high' | 'medium' | 'low'
}

const COMPETITOR_PATTERNS = {
  proofpoint: {
    dmarcRua: ['proofpoint.com', 'pphosted.com'],
    spfIncludes: ['pphosted.com', 'proofpoint.com'],
    mxRecords: ['pphosted.com']
  },
  valimail: {
    dmarcRua: ['valimail.com', 'vali.email'],
    spfIncludes: ['valimail.com']
  },
  dmarcian: {
    dmarcRua: ['dmarcian.com', 'dmarcian.eu'],
  },
  agari: {
    dmarcRua: ['agari.com'],
  },
  mimecast: {
    dmarcRua: ['mimecast.com'],
    mxRecords: ['mimecast.com']
  },
  barracuda: {
    dmarcRua: ['barracuda.com', 'barracudanetworks.com'],
    mxRecords: ['barracudanetworks.com']
  }
}

function detectCompetitor(analysis: AnalysisResponse): CompetitorSignal | null {
  const signals: CompetitorSignal[] = []
  
  // Check DMARC RUA
  const rua = analysis.dmarc.parsed?.aggregateReports || []
  for (const [competitor, patterns] of Object.entries(COMPETITOR_PATTERNS)) {
    if (patterns.dmarcRua?.some(p => rua.some(r => r.includes(p)))) {
      signals.push({
        competitor,
        signal: 'DMARC reports sent to ' + competitor,
        confidence: 'high'
      })
    }
  }
  
  // Check SPF includes
  const spfIncludes = analysis.spf.parsed?.mechanisms
    .filter(m => m.type === 'include')
    .map(m => m.value) || []
  
  for (const [competitor, patterns] of Object.entries(COMPETITOR_PATTERNS)) {
    if (patterns.spfIncludes?.some(p => spfIncludes.some(i => i.includes(p)))) {
      signals.push({
        competitor,
        signal: 'SPF includes ' + competitor + ' infrastructure',
        confidence: 'medium'
      })
    }
  }
  
  // Return highest confidence signal
  return signals.sort((a, b) => 
    a.confidence === 'high' ? -1 : b.confidence === 'high' ? 1 : 0
  )[0] || null
}
```

### 7.3 Service Detection (SPF Includes)

```typescript
// lib/constants/services.ts

interface KnownService {
  name: string
  patterns: string[]
  category: 'email-provider' | 'esp' | 'crm' | 'helpdesk' | 'transactional' | 'other'
  status: 'recommended' | 'caution' | 'warning'
  note?: string
  icon?: string
}

export const KNOWN_SERVICES: KnownService[] = [
  // Email Providers
  {
    name: 'Google Workspace',
    patterns: ['_spf.google.com', 'googlemail.com'],
    category: 'email-provider',
    status: 'recommended',
    icon: '/icons/google.svg'
  },
  {
    name: 'Microsoft 365',
    patterns: ['spf.protection.outlook.com', 'sharepointonline.com'],
    category: 'email-provider',
    status: 'recommended',
    icon: '/icons/microsoft.svg'
  },
  
  // ESPs - Marketing
  {
    name: 'Mailchimp',
    patterns: ['servers.mcsv.net', 'mcsv.net'],
    category: 'esp',
    status: 'caution',
    note: 'High-volume ESP - ensure DKIM is properly configured',
    icon: '/icons/mailchimp.svg'
  },
  {
    name: 'Constant Contact',
    patterns: ['spf.constantcontact.com'],
    category: 'esp',
    status: 'caution',
    note: 'Marketing ESP - monitor for abuse',
    icon: '/icons/constantcontact.svg'
  },
  {
    name: 'HubSpot',
    patterns: ['hubspot.net', '_spf.hubspot.com'],
    category: 'crm',
    status: 'recommended',
    icon: '/icons/hubspot.svg'
  },
  {
    name: 'Salesforce',
    patterns: ['_spf.salesforce.com', 'salesforce.com'],
    category: 'crm',
    status: 'recommended',
    icon: '/icons/salesforce.svg'
  },
  
  // Transactional
  {
    name: 'Amazon SES',
    patterns: ['amazonses.com'],
    category: 'transactional',
    status: 'recommended',
    icon: '/icons/aws.svg'
  },
  {
    name: 'SendGrid',
    patterns: ['sendgrid.net'],
    category: 'transactional',
    status: 'caution',
    note: 'Monitor for abuse - popular with spammers',
    icon: '/icons/sendgrid.svg'
  },
  {
    name: 'Postmark',
    patterns: ['spf.mtasv.net'],
    category: 'transactional',
    status: 'recommended',
    icon: '/icons/postmark.svg'
  },
  {
    name: 'Mailgun',
    patterns: ['mailgun.org'],
    category: 'transactional',
    status: 'caution',
    note: 'Monitor delivery reputation',
    icon: '/icons/mailgun.svg'
  },
  
  // Helpdesk
  {
    name: 'Zendesk',
    patterns: ['mail.zendesk.com'],
    category: 'helpdesk',
    status: 'recommended',
    icon: '/icons/zendesk.svg'
  },
  {
    name: 'Freshdesk',
    patterns: ['email.freshdesk.com'],
    category: 'helpdesk',
    status: 'recommended',
    icon: '/icons/freshdesk.svg'
  },
  {
    name: 'Intercom',
    patterns: ['intercom.io'],
    category: 'helpdesk',
    status: 'recommended',
    icon: '/icons/intercom.svg'
  },
]

function detectServices(spfMechanisms: SPFMechanism[]): DetectedService[] {
  const detected: DetectedService[] = []
  
  for (const mechanism of spfMechanisms) {
    if (mechanism.type !== 'include') continue
    
    for (const service of KNOWN_SERVICES) {
      if (service.patterns.some(p => mechanism.value.includes(p))) {
        detected.push({
          name: service.name,
          include: mechanism.value,
          status: service.status === 'recommended' ? 'good' : 
                  service.status === 'caution' ? 'caution' : 'warning',
          note: service.note,
          icon: service.icon
        })
        break
      }
    }
  }
  
  return detected
}
```

---

## 8. SEO Strategy

### 8.1 Target Keywords by Page

| Page | Primary Keyword | Secondary Keywords | Est. Monthly Volume |
|------|-----------------|-------------------|-------------------|
| /tools/dmarc-checker | dmarc checker | dmarc lookup, dmarc record check, check dmarc | 12,100 |
| /tools/spf-checker | spf checker | spf lookup, spf record check, check spf record | 8,100 |
| /tools/dkim-checker | dkim checker | dkim lookup, dkim record check | 4,400 |
| /tools/mx-lookup | mx lookup | mx record lookup, mail server lookup | 14,800 |
| /tools/blacklist-checker | blacklist checker | email blacklist check, ip blacklist lookup | 9,900 |
| /tools/header-analyzer | email header analyzer | analyze email headers, email header checker | 6,600 |
| /tools/dns-lookup | dns lookup | dns checker, dns record lookup | 22,000 |

### 8.2 On-Page SEO Requirements

```typescript
// Each page must have:
interface SEORequirements {
  title: string           // Max 60 chars, include primary keyword
  description: string     // Max 155 chars, compelling, include keyword
  h1: string              // One H1, include primary keyword
  canonicalUrl: string    // Self-referencing canonical
  ogImage: string         // Custom OG image for social sharing
  structuredData: {
    '@type': 'WebApplication' | 'HowTo' | 'FAQPage'
    // Appropriate schema for the page type
  }
}

// Example for DMARC Checker:
const dmarcCheckerSEO = {
  title: 'Free DMARC Checker & Analyzer | Sendmarc Tools',
  description: 'Check your domain\'s DMARC record instantly. Get detailed analysis, policy recommendations, and fix configuration errors. Free online tool.',
  h1: 'Free DMARC Record Checker & Analyzer',
  canonicalUrl: 'https://tools.sendmarc.com/tools/dmarc-checker',
  ogImage: '/og/dmarc-checker.png',
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'DMARC Checker',
    'url': 'https://tools.sendmarc.com/tools/dmarc-checker',
    'applicationCategory': 'SecurityApplication',
    'operatingSystem': 'Web',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD'
    }
  }
}
```

### 8.3 Content Requirements for Tool Pages

Each SEO tool landing page must include:

1. **Hero Section**
   - H1 with primary keyword
   - 1-2 sentence description
   - Domain input with CTA button

2. **What is [Protocol]?** (200-300 words)
   - Plain English explanation
   - Why it matters for email security
   - Brief history/context

3. **How to Read Your Results** 
   - Table explaining each field/tag
   - What "good" looks like vs "bad"
   - Visual examples if possible

4. **Common Errors & How to Fix Them** (FAQ format)
   - 5-7 common issues
   - Step-by-step fixes
   - Great for featured snippets

5. **Best Practices**
   - Actionable recommendations
   - Do's and don'ts
   - Links to detailed guides

6. **Related Tools**
   - Links to complementary tools
   - Internal linking for SEO

### 8.4 Programmatic SEO

```typescript
// Generate indexable report pages for popular domains
// /analyze/google.com, /analyze/microsoft.com, etc.

// Sitemap generation
// - All tool pages
// - All learn articles
// - Top 1000 analyzed domains (if allowed)

// robots.txt
const robotsTxt = `
User-agent: *
Allow: /
Allow: /analyze/*
Allow: /tools/*
Allow: /learn/*
Disallow: /api/

Sitemap: https://tools.sendmarc.com/sitemap.xml
`
```

---

## 9. Implementation Phases

### Phase 1: Foundation (Weeks 1-3)

**Goal:** Core infrastructure and unified report

**Tasks:**
- [ ] Project setup (Next.js, Tailwind, TypeScript)
- [ ] Design system implementation (colors, typography, components)
- [ ] Base UI components (Button, Input, Card, Badge, etc.)
- [ ] Layout components (Header, Footer, Navigation)
- [ ] Domain input component with validation
- [ ] Homepage with hero input
- [ ] Basic API endpoints for DNS lookups
- [ ] Unified `/analyze/[domain]` page structure
- [ ] Executive summary component
- [ ] Status overview grid
- [ ] DMARC section (expandable, full detail)
- [ ] SPF section (expandable, full detail)
- [ ] Basic responsive design

**Deliverable:** Working unified report for any domain with DMARC + SPF analysis

### Phase 2: Complete Analysis (Weeks 4-5)

**Goal:** All protocol checks and deep analysis

**Tasks:**
- [ ] DKIM section with selector detection
- [ ] MX records section with provider detection
- [ ] MTA-STS section
- [ ] TLS-RPT section
- [ ] BIMI section
- [ ] DNS infrastructure section
- [ ] Blacklist checking (async loading)
- [ ] SPF service detection (Mailchimp, Google, etc.)
- [ ] SPF lookup counter and visualization
- [ ] DKIM key length analysis
- [ ] Score calculation algorithm
- [ ] Human-readable summary generation
- [ ] Copy button for all records
- [ ] PDF export functionality

**Deliverable:** Complete unified analysis matching/exceeding MXToolbox

### Phase 3: Lead Generation Intelligence (Weeks 6-7)

**Goal:** Smart CTAs and competitor detection

**Tasks:**
- [ ] Competitor detection logic (Proofpoint, Valimail, etc.)
- [ ] Contextual CTA system
- [ ] CTA decision matrix implementation
- [ ] Competitor-specific messaging
- [ ] Trial/demo signup integration
- [ ] Analytics tracking for conversions
- [ ] A/B testing framework for CTAs
- [ ] Lead scoring based on analysis results

**Deliverable:** Intelligent lead generation based on domain analysis

### Phase 4: SEO Machine (Weeks 8-9)

**Goal:** SEO landing pages and content

**Tasks:**
- [ ] DMARC Checker landing page
- [ ] SPF Checker landing page
- [ ] DKIM Checker landing page
- [ ] MX Lookup landing page
- [ ] DNS Lookup landing page
- [ ] Blacklist Checker landing page (standalone)
- [ ] Header Analyzer landing page (standalone)
- [ ] Educational content for /learn
- [ ] Meta tags and Open Graph
- [ ] Structured data (JSON-LD)
- [ ] Sitemap generation
- [ ] Internal linking strategy

**Deliverable:** SEO-optimized tool pages ranking for target keywords

### Phase 5: Standalone Tools (Weeks 10-11)

**Goal:** Complete all standalone utilities

**Tasks:**
- [ ] Header Analyzer (upload + paste)
- [ ] SPF Policy Tester (domain + IP)
- [ ] Blacklist Checker (full DNSBL list)
- [ ] CIDR Calculator (all modes)
- [ ] DKIM Generator (with key download)
- [ ] Tool-specific UI optimizations
- [ ] Input validation and error handling

**Deliverable:** Full suite of standalone tools

### Phase 6: Polish & Launch (Weeks 12-13)

**Goal:** Production-ready launch

**Tasks:**
- [ ] Performance optimization
- [ ] Loading states and skeletons
- [ ] Error boundaries and handling
- [ ] Mobile responsiveness audit
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Cross-browser testing
- [ ] Security audit
- [ ] Rate limiting implementation
- [ ] Monitoring and alerting setup
- [ ] Documentation
- [ ] Launch checklist

**Deliverable:** Production-ready Sendmarc Tools 2.0

---

## Appendix A: Common DKIM Selectors to Check

```typescript
export const COMMON_SELECTORS = [
  // Google
  'google', 'google1', 'google2', 'googlemail',
  // Microsoft
  'selector1', 'selector2',
  // Generic
  'default', 'dkim', 'mail', 'email', 'k1', 'k2', 's1', 's2',
  // ESPs
  'mailchimp', 'mc', 'mandrill', 'mcsv',
  'sendgrid', 'sg', 'em1', 'em2',
  'amazonses', 'ses',
  'postmark', 'pm',
  'mailgun', 'mg',
  'hubspot', 'hs1', 'hs2',
  'zendesk', 'zd1', 'zd2',
  'freshdesk', 'fd1',
  'intercom', 'ic1',
  'salesforce', 'sf1', 'sf2',
]
```

## Appendix B: DNSBL List for Blacklist Checking

```typescript
export const DNSBLS = [
  { name: 'Spamhaus ZEN', zone: 'zen.spamhaus.org', description: 'Combined Spamhaus blocklist' },
  { name: 'Spamhaus SBL', zone: 'sbl.spamhaus.org', description: 'Spamhaus Block List' },
  { name: 'Spamhaus XBL', zone: 'xbl.spamhaus.org', description: 'Exploits Block List' },
  { name: 'Spamhaus PBL', zone: 'pbl.spamhaus.org', description: 'Policy Block List' },
  { name: 'Barracuda', zone: 'b.barracudacentral.org', description: 'Barracuda Reputation' },
  { name: 'SpamCop', zone: 'bl.spamcop.net', description: 'SpamCop Blocking List' },
  { name: 'SORBS', zone: 'dnsbl.sorbs.net', description: 'SORBS Combined' },
  { name: 'UCEPROTECT 1', zone: 'dnsbl-1.uceprotect.net', description: 'UCEPROTECT Level 1' },
  { name: 'UCEPROTECT 2', zone: 'dnsbl-2.uceprotect.net', description: 'UCEPROTECT Level 2' },
  { name: 'UCEPROTECT 3', zone: 'dnsbl-3.uceprotect.net', description: 'UCEPROTECT Level 3' },
  { name: 'Invaluement', zone: 'dnsbl.invaluement.com', description: 'Invaluement DNSBL' },
  { name: 'CBL', zone: 'cbl.abuseat.org', description: 'Composite Blocking List' },
  { name: 'Truncate', zone: 'dnsbl.truncate.gbudb.net', description: 'Truncate DNSBL' },
  { name: 'PSBL', zone: 'psbl.surriel.com', description: 'Passive Spam Block List' },
  { name: 'JustSpam', zone: 'dnsbl.justspam.org', description: 'JustSpam DNSBL' },
]
```

## Appendix C: Error Messages and Recommendations

```typescript
export const DMARC_RECOMMENDATIONS = {
  missing: {
    severity: 'critical',
    title: 'No DMARC Record Found',
    message: 'Your domain has no DMARC record. This means anyone can send emails pretending to be from your domain.',
    fix: 'Add a DMARC record starting with: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com',
    learnMore: '/learn/what-is-dmarc'
  },
  policyNone: {
    severity: 'warning',
    title: 'DMARC Policy Set to None',
    message: 'Your DMARC policy is set to "none" which only monitors - it does not block spoofed emails.',
    fix: 'Once you\'ve reviewed your DMARC reports, move to p=quarantine, then p=reject',
    learnMore: '/learn/dmarc-policies'
  },
  noReporting: {
    severity: 'warning',
    title: 'No DMARC Reporting Configured',
    message: 'Without aggregate reporting (rua), you cannot see who is sending email as your domain.',
    fix: 'Add rua=mailto:dmarc-reports@yourdomain.com to receive daily reports',
    learnMore: '/learn/dmarc-reporting'
  },
  selfReporting: {
    severity: 'info',
    title: 'DMARC Reports Sent to Your Domain',
    message: 'You\'re receiving DMARC reports directly. These XML reports can be difficult to interpret.',
    fix: 'Consider using a DMARC reporting service like Sendmarc to visualize your reports',
    learnMore: '/learn/dmarc-reporting'
  }
}

export const SPF_RECOMMENDATIONS = {
  missing: {
    severity: 'critical',
    title: 'No SPF Record Found',
    message: 'Your domain has no SPF record. Mail servers cannot verify which IPs are authorized to send email for you.',
    fix: 'Add an SPF record listing your authorized sending sources',
    learnMore: '/learn/what-is-spf'
  },
  softfail: {
    severity: 'warning',
    title: 'SPF Using Soft Fail (~all)',
    message: 'Your SPF ends with ~all (soft fail). Unauthorized emails may still be delivered.',
    fix: 'Once confident in your SPF, change ~all to -all for strict enforcement',
    learnMore: '/learn/spf-all-mechanism'
  },
  tooManyLookups: {
    severity: 'critical',
    title: 'SPF Exceeds 10 Lookup Limit',
    message: 'Your SPF record requires more than 10 DNS lookups, which causes SPF to fail (permerror).',
    fix: 'Consolidate includes or use SPF flattening to reduce lookups',
    learnMore: '/learn/spf-lookup-limit'
  },
  nearLookupLimit: {
    severity: 'warning',
    title: 'SPF Near Lookup Limit',
    message: `Your SPF uses {count}/10 lookups. Adding more services may exceed the limit.`,
    fix: 'Plan carefully before adding more includes. Consider SPF flattening if needed.',
    learnMore: '/learn/spf-lookup-limit'
  }
}
```

---

## Implementation Notes for Claude Code

1. **Start with Phase 1** - Get the foundation right before adding complexity
2. **Use existing SendMarc APIs** where available (Nightcrawler, SPF explain, etc.)
3. **Progressive enhancement** - Core functionality works without JS
4. **Mobile-first** - Design for mobile, enhance for desktop
5. **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation
6. **Performance** - Lazy load sections, optimize images, cache API responses
7. **Error handling** - Graceful degradation, helpful error messages
8. **Testing** - Unit tests for parsers, integration tests for API, E2E for critical paths

---

*Document Version: 1.0*
*Last Updated: January 2025*
*Author: Sendmarc Product Team*
