# 🐔 PoultryAI — Chicken Vision Analysis

A Next.js application powered by Claude claude-haiku-4-5-20251001 (Anthropic) for AI-powered chicken analysis.

## Features
- 📸 Drag & drop or click-to-upload image interface
- ⚧ Sex determination (Male/Female) with confidence %
- 🧬 Breed identification with alternative suggestions  
- 📅 Age estimation and life stage classification
- 🏥 Comprehensive health assessment (plumage, eyes, comb, body condition)
- 🔬 Physical traits (weight, comb type, feather color, distinctive features)
- 📊 Visual confidence rings and animated health score bar

## Setup

1. **Unzip** the archive and navigate into the folder:
   ```bash
   tar -xzf chicken-analyzer.tar.gz
   cd chicken-analyzer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add your Anthropic API key** to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...your-key-here...
   ```
   Get your key at: https://console.anthropic.com

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **AI Model**: Claude claude-haiku-4-5-20251001 (vision-capable)
- **Styling**: Tailwind CSS + custom CSS design system
- **Fonts**: Syne + DM Sans (Google Fonts)
- **UI**: Custom dark theme with amber/teal accents

## Notes
- The model used is `claude-haiku-4-5-20251001` — fast, accurate, and free-tier eligible
- Analysis takes ~3-8 seconds depending on image size
- Results are informational only — consult a veterinarian for medical decisions
