# CivicLens AI

**AI-Powered Civic Issue Reporting Platform for Karachi, Pakistan**

CivicLens AI is a web-based platform that helps citizens report local civic issues and makes community concerns easier to understand through AI-powered analysis.

## Problem Statement

Citizens face everyday civic issues such as damaged roads, overflowing garbage, broken streetlights, water leakage, and drainage problems. These concerns can be difficult to organize and understand collectively.

## Our Solution

CivicLens AI provides a simple platform where citizens can submit civic issue reports with descriptions, locations, and photographs. AI helps classify reports, identify priority levels, generate summaries, and detect potential duplicate reports.

## Key Features

- **Civic Issue Reporting:** Submit reports with category, description, location, and image.
- **Location Autocomplete:** Select locations across Karachi.
- **AI Classification:** Automatically categorize civic issues using Gemini AI.
- **AI Priority Detection:** Identify high, medium, and low priority reports.
- **AI Summaries:** Generate concise summaries of reported issues.
- **Duplicate Detection:** Identify potentially duplicate reports.
- **Public Dashboard:** View reports, their statuses, and overall statistics.
- **Analytics:** Explore category-wise and status-wise report insights.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- Google Gemini API
- Recharts
- Lucide React
- Vercel

## Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account
- Google Gemini API key

### Installation

Clone the repository:

```bash
git https://github.com/ShifaSiddiqui-412/civiclens-ai.git
```

Navigate to the project folder:

```bash
cd civiclens-ai
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
GEMINI_API_KEY=your_gemini_api_key
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Pages

- `/` — Homepage
- `/report` — Submit a civic issue
- `/dashboard` — View reports and analytics

## Project Vision

Our vision is to make civic concerns more visible, organized, and understandable through technology and AI.

**CivicLens AI — Turning citizen reports into smarter cities.**