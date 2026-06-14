# Random Number Generator

A Next.js web app that generates unique random numbers with a specified number of digits and zero-padding.

## Features

- Set the number of **digits** (1–10)
- Set how many **unique numbers** to generate
- All numbers are **zero-padded** (e.g. `002450` for 6 digits)
- **No duplicates** in the generated list
- Copy all results to clipboard
- Edge case handling (e.g. requesting more numbers than possible)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### Option 1 — Via GitHub (recommended)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Select your repo and click **Deploy** — no configuration needed

### Option 2 — Via Vercel CLI

```bash
npm install -g vercel
vercel
```

## Project Structure

```
app/
  layout.js          # Root layout
  page.js            # Main UI (form + results)
  globals.css        # Tailwind base styles
  api/
    generate/
      route.js       # POST /api/generate — returns unique zero-padded numbers
```

## API

**POST** `/api/generate`

Request body:
```json
{ "digits": 6, "count": 10 }
```

Response:
```json
{
  "numbers": ["002450", "083921", "000074", ...],
  "digits": 6,
  "count": 10
}
```
