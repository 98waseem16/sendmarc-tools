# Sendmarc Tools 2.0

A next-generation email security analysis platform that provides comprehensive domain analysis across all email authentication protocols (DMARC, SPF, DKIM, MX, MTA-STS, TLS-RPT, BIMI, blacklist).

## Features

- **Unified Domain Analysis**: Single domain input reveals comprehensive analysis across all email authentication protocols
- **Real-time DNS Lookups**: Fast, accurate DNS record retrieval and parsing
- **Detailed Reporting**: Expandable sections with parsed values, status checks, and recommendations
- **SEO-Optimized Tool Pages**: Individual landing pages for each tool to capture search traffic
- **Intelligent Lead Generation**: Contextual CTAs based on analysis results

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4+
- **State Management**: React Query (TanStack Query)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
sendmarc-tools/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   ├── analyze/
│   │   └── [domain]/
│   │       └── page.tsx        # Unified report page
│   └── api/
│       └── analyze/
│           └── [domain]/
│               └── route.ts   # Analysis API endpoint
├── components/
│   ├── ui/                     # Base UI components
│   ├── layout/                 # Layout components
│   ├── domain-input/           # Domain input components
│   └── report/                 # Report components
├── lib/
│   ├── api/                    # API utilities
│   │   ├── dns.ts             # DNS lookup functions
│   │   └── parsers/           # Record parsers
│   └── utils/                  # Utility functions
├── constants.ts                # Constants and configurations
└── types.ts                    # TypeScript type definitions
```

## Development

### Running the Development Server

```bash
npm run dev
```

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Key Features

### Unified Analysis

Enter any domain on the homepage or visit `/analyze/[domain]` to get a comprehensive analysis including:

- **DMARC**: Policy, reporting, alignment modes
- **SPF**: Mechanisms, lookup count, all qualifier
- **DKIM**: Selector detection, key length analysis
- **MX**: Mail server records and provider detection
- **MTA-STS**: Policy enforcement status
- **TLS-RPT**: Reporting configuration
- **BIMI**: Logo and certificate URLs
- **Blacklist**: DNSBL checking

### API Endpoints

- `GET /api/analyze/[domain]` - Unified analysis endpoint

## Design System

The project uses a comprehensive design system with:

- **Colors**: Sendmarc blue palette with status colors (success, error, warning, info)
- **Typography**: NeueHaasDisplayRoman (with Inter fallback)
- **Components**: Reusable UI components following the design system
- **Responsive**: Mobile-first design approach

## License

Copyright © Sendmarc. All rights reserved.
