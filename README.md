# 🎻 Old Time Fiddle Practice Generator

A personalized AI-powered practice routine builder for old time fiddle players. Users input their skill level, available practice time, and focus areas, and get a tailored practice plan with specific tunes, techniques, and timing.

## 🌐 Live Demo

[Deploy to Vercel](https://vercel.com) or open `index.html` locally.

## Features

- **Skill-based routing**: Beginner, Intermediate, Advanced pathways
- **Time-aware planning**: 15min, 30min, 45min, 60min+ options
- **Focus areas**: Technique drills, repertoire building, rhythm training, improvisation
- **Tune suggestions**: Curated list of classic old time tunes with difficulty ratings
- **Printable/exportable**: Save practice plans as PDF

## Income Potential

- **Free tier**: 1 practice plan/day
- **Premium ($5/mo)**: Unlimited plans, save favorites, track progress
- **Ultimate ($15/mo)**: AI-powered recommendations, custom backing track links, community features

## Monetization Strategy

1. **Direct subscriptions** via Stripe
2. **Affiliate links** to strings, tuners, lesson books
3. **Bundled digital products** (tab PDFs, backing tracks) as upsells
4. **YouTube/Shorts funnel** → free plans → paid premium

## Tech Stack

- Plain HTML/CSS/JS (no framework needed)
- LocalStorage for user preferences
- Future: OpenAI API for AI-generated recommendations

## Quick Start

```bash
# Open locally
open index.html

# Or deploy to Vercel
npm i -g vercel
vercel
```

## File Structure

```
old-time-practice-generator/
├── index.html      # Main app
├── styles.css      # Styling
├── app.js          # Logic
├── tunes.json      # Tune database
└── README.md       # This file
```
