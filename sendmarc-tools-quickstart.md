# Sendmarc Tools 2.0 - Quick Start for Claude Code

## Project Overview

Build a next-generation email security analysis platform. One domain input → comprehensive analysis of all email authentication protocols (DMARC, SPF, DKIM, MX, MTA-STS, TLS-RPT, BIMI, blacklist).

**Philosophy:** "Utility-first, conversion-natural" - Be genuinely better than MXToolbox, with smart lead gen integrated naturally.

---

## Quick Setup Commands

```bash
# Create Next.js project
npx create-next-app@latest sendmarc-tools --typescript --tailwind --eslint --app --src-dir=false

cd sendmarc-tools

# Install dependencies
npm install @tanstack/react-query framer-motion lucide-react recharts
npm install -D @types/node

# Start development
npm run dev
```

---

## Essential Color Values (copy directly into Tailwind config)

```javascript
colors: {
  sendmarc: {
    blue: {
      500: '#0068D3',  // Primary buttons
      600: '#0073EA',  // Hover state
      950: '#041221',  // Dark backgrounds
    },
    gray: {
      50: '#F9F9F9',   // Page background
      100: '#EEF2F6',  // Input fields
    },
    success: {
      DEFAULT: '#15B546',
      dark: '#135327',
    },
    error: {
      DEFAULT: '#B71322',
      dark: '#65131A',
    },
    warning: {
      DEFAULT: '#D4A017',
      dark: '#7D5A0B',
    },
  },
}
```

---

## Key Routes to Build

| Route | Purpose |
|-------|---------|
| `/` | Homepage with prominent domain input |
| `/analyze/[domain]` | THE main unified report page |
| `/tools/dmarc-checker` | SEO landing → redirects to /analyze |
| `/tools/spf-checker` | SEO landing → redirects to /analyze |
| `/tools/blacklist-checker` | Standalone (IP input) |
| `/tools/header-analyzer` | Standalone (paste input) |

---

## Core Component Hierarchy

```
<UnifiedReport domain="example.com">
  <ExecutiveSummary score={95} riskLevel="low" />
  <StatusOverview>
    <StatusCard protocol="DMARC" score={5} status="valid" />
    <StatusCard protocol="SPF" score={5} status="valid" />
    ...
  </StatusOverview>
  <DetailedSections>
    <DMARCSection expanded={true} />
    <SPFSection />
    <DKIMSection />
    ...
  </DetailedSections>
  <ContextualCTA type="trial" />
</UnifiedReport>
```

---

## API Response Shape (simplified)

```typescript
interface AnalysisResponse {
  domain: string
  overall: {
    score: number        // 0-100
    riskLevel: 'low' | 'medium' | 'high' | 'critical'
  }
  dmarc: {
    status: 'valid' | 'invalid' | 'missing'
    score: number        // 0-5
    record: string | null
    parsed: { policy, percentage, rua, ruf } | null
  }
  spf: {
    status: 'valid' | 'invalid' | 'missing'
    score: number
    record: string | null
    lookupCount: number
    detectedServices: { name, include, status }[]
  }
  // ... dkim, mx, mtaSts, tlsRpt, bimi, blacklist
  cta: {
    type: 'trial' | 'demo' | 'competitor'
    headline: string
    message: string
  }
}
```

---

## Lead Gen Logic (Critical)

```
IF competitor detected (Proofpoint, Valimail) → Show competitor switch CTA
ELSE IF no DMARC or p=none → Show "Start trial, get protected" CTA
ELSE IF p=quarantine → Show "Almost there, complete protection" CTA  
ELSE IF p=reject but no BIMI → Show "Add your logo" CTA
ELSE → Show "Great job, monitor status" CTA
```

---

## Design Principles

1. **Progressive Disclosure** - Summary first, details on click
2. **Human Language** - Explain what records mean, not just show them
3. **Celebrate Success** - "✅ Excellent! Your DMARC is fully enforced."
4. **Contextual Help** - Every warning has: what it means, why it matters, how to fix
5. **Non-Intrusive CTAs** - Relevant to findings, always provide value

---

## File Structure Priority

Build in this order:

```
1. app/layout.tsx + globals.css
2. components/ui/Button.tsx, Input.tsx, Card.tsx
3. components/domain-input/DomainInput.tsx
4. app/page.tsx (homepage)
5. app/api/analyze/[domain]/route.ts
6. app/analyze/[domain]/page.tsx
7. components/report/* (all report components)
8. SEO tool pages (/tools/*)
```

---

## Sample DNS Lookup (use Node.js dns module)

```typescript
import { promises as dns } from 'dns'

async function lookupDMARC(domain: string) {
  try {
    const records = await dns.resolveTxt(`_dmarc.${domain}`)
    const dmarcRecord = records.flat().find(r => r.startsWith('v=DMARC1'))
    return dmarcRecord || null
  } catch {
    return null
  }
}

async function lookupSPF(domain: string) {
  try {
    const records = await dns.resolveTxt(domain)
    const spfRecord = records.flat().find(r => r.startsWith('v=spf1'))
    return spfRecord || null
  } catch {
    return null
  }
}
```

---

## Known Services for SPF Detection

```typescript
const SERVICES = {
  'include:_spf.google.com': { name: 'Google Workspace', status: 'good' },
  'include:spf.protection.outlook.com': { name: 'Microsoft 365', status: 'good' },
  'include:servers.mcsv.net': { name: 'Mailchimp', status: 'caution' },
  'include:sendgrid.net': { name: 'SendGrid', status: 'caution' },
  'include:amazonses.com': { name: 'Amazon SES', status: 'good' },
  'include:_spf.salesforce.com': { name: 'Salesforce', status: 'good' },
  'include:mail.zendesk.com': { name: 'Zendesk', status: 'good' },
}
```

---

## Common DKIM Selectors to Check

```typescript
const SELECTORS = [
  'google', 'selector1', 'selector2', 'default', 
  'dkim', 'mail', 'k1', 's1', 'sendgrid', 'amazonses'
]
```

---

Refer to `sendmarc-tools-v2-specification.md` for complete details.
