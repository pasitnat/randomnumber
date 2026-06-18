# Random Number & Password Generator

A Next.js web app that generates unique random numbers and strong, customizable passwords.

## Features

### Number Generator
- Set the number of **digits** (1–10)
- Set how many **unique numbers** to generate
- All numbers are **zero-padded** (e.g. `002450` for 6 digits)
- **No duplicates** in the generated list
- Copy all results to clipboard
- Edge case handling (e.g. requesting more numbers than possible)

### Password Generator
- Set the **number of characters** (length, 1–128)
- Choose which character types to include: **uppercase letters**, **lowercase letters**, **numbers**, and **special characters**
- Option to **exclude ambiguous characters** (`0`, `O`, `1`, `l`, `I`, `|`)
- Option to **exclude duplicate characters** so no character repeats within a password
- Generate multiple passwords at once and copy all results to clipboard
- Passwords are generated with Node's `crypto` module for secure randomness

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
  page.js             # Main UI (tabs for Number Generator / Password Generator)
  globals.css         # Tailwind base styles
  api/
    generate/
      route.js        # POST /api/generate — returns unique zero-padded numbers
    password/
      route.js         # POST /api/password — returns generated passwords
```

## API

### Numbers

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

### Passwords

**POST** `/api/password`

Request body:
```json
{
  "length": 16,
  "count": 5,
  "useUpper": true,
  "useLower": true,
  "useNumbers": true,
  "useSpecial": true,
  "excludeAmbiguous": false,
  "excludeDuplicates": false
}
```

Response:
```json
{
  "passwords": ["aB3$kP9!qXz2Lm7@", ...],
  "length": 16,
  "count": 5
}
```
