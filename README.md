# Arctic Travels

Luxury winter ski travel agency website built with Next.js App Router, TypeScript, and Supabase.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS v4
- **Fonts**: Playfair Display (serif), Inter (sans)

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

```
├── app/
│   ├── actions.ts        # Server Actions (getLandingPageData, submitInquiry)
│   ├── page.tsx          # Main landing page
│   ├── layout.tsx        # Root layout with fonts
│   └── globals.css       # Global styles & design tokens
├── components/
│   ├── Header.tsx        # Sticky navigation
│   ├── Hero.tsx          # Hero section with CTA
│   ├── TabGallery.tsx    # Interactive tab navigation & gallery
│   └── InquiryForm.tsx   # Booking inquiry form
├── lib/
│   ├── supabase.ts       # Supabase client
│   └── mockData.ts       # Fallback mock data
├── types/
│   └── index.ts          # TypeScript interfaces
└── .env.local            # Environment variables
```

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## Features

- Server-side data fetching with Supabase
- Interactive tab gallery (Regions, Lodging, Resorts, Passes)
- Booking inquiry form with Server Actions
- Fallback mock data for demo purposes
- Responsive minimalist premium design

## Database Schema

Tables: `regions`, `resorts`, `lodgings`, `passes`, `inquiries`