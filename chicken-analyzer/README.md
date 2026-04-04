# 🐔 PoultryAI — Chicken Vision Analysis

A Next.js application powered by Llama 3.2 11B Vision (Groq) for AI-powered chicken analysis.

## Features
- 📸 Drag & drop or click-to-upload image interface
- ⚧ Sex determination (Male/Female) with confidence %
- 🧬 Breed identification with alternative suggestions  
- 📅 Age estimation and life stage classification
- 🏥 Comprehensive health assessment (plumage, eyes, comb, body condition)
- 🔬 Physical traits (weight, comb type, feather color, distinctive features)
- 📊 Visual confidence rings and animated health score bar
- 🎨 Modern UI powered by Tailwind CSS and Shadcn UI components

## Setup

1. **Unzip** the archive and navigate into the folder:
   ```shell
   tar -xzf chicken-analyzer.tar.gz
   cd chicken-analyzer
   ```

2. **Install dependencies:**
   ```shell
   npm install
   ```

3. **Add your Groq API key** to `.env.local`:
   ```shell
   GROQ_API_KEY=gsk_...your-key-here...
   ```
   Get your key at: https://console.groq.com/keys

4. **Run the development server:**
   ```shell
   npm run build
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **AI Model**: Llama 3.2 11B Vision (via Groq API)
- **Styling**: Tailwind CSS v4 + custom CSS design system
- **UI Components**: Shadcn UI (Card, Button, Badge, Progress)
- **Fonts**: Syne + DM Sans (Google Fonts)

## Notes
- The model used is `llama-3.2-11b-vision-preview` — incredibly fast and accurate
- Analysis takes ~1-3 seconds depending on image size
- Results are informational only — consult a veterinarian for medical decisions
