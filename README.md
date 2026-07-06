<p align="center">
  <img src="src/assets/logo1.jpg" alt="Carpe Diem Logo" width="120" style="border-radius: 20px;" />
</p>

<h1 align="center">🏛️ Carpe Diem</h1>

<p align="center">
  <strong>Seize the Day — An AI-Powered Personal Finance Assistant</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="TailwindCSS 4" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/Ollama-Local_AI-FF6B35" alt="Ollama" />
  <img src="https://img.shields.io/badge/License-ISC-green" alt="License ISC" />
</p>

<p align="center">
  <em>Manage your finances with AI-powered tools — budgeting, investments, tax planning, stock analysis, and more — all with a privacy-first, local-AI architecture.</em>
</p>

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🖼️ Screenshots](#️-screenshots)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [⚡ Quick Start](#-quick-start)
- [🔧 Prerequisites](#-prerequisites)
- [📦 Installation](#-installation)
- [🚀 Running the App](#-running-the-app)
- [📡 API Reference](#-api-reference)
- [🗺️ Routing](#️-routing)
- [🤖 AI Chatbot System](#-ai-chatbot-system)
- [🎨 Design System](#-design-system)
- [🔐 Security Notes](#-security-notes)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI Finance Chatbot** | Privacy-first chatbot powered by local Ollama AI — supports text and voice input with multilingual translation |
| 💰 **Savings Diversification Planner** | Interactive tool to split monthly savings across custom goals with proportional redistribution and visual pie charts |
| 📊 **Smart Expense Tracker** | Track expenses manually or by scanning receipts (OCR for images, PDF text extraction) with category budgets and spending charts |
| 📈 **Stock Analysis Dashboard** | Beginner-friendly stock insights with real-time quotes, historical charts, P/E ratios, analyst recommendations, and top movers |
| 🧾 **Tax & Bill Reminders** | Manage bill payments with a checklist UI, progress tracking, and automatic 18% GST calculation |
| 📜 **Policy & Insurance Finder** | AI-powered discovery of relevant government schemes and insurance policies based on city and age |
| 🎙️ **Voice Chat** | Speak to the chatbot using Web Speech Recognition — responses are read aloud via Speech Synthesis |
| 🌐 **Multilingual Support** | Auto-detects language, translates to English for AI processing, and translates responses back |

---

## 🖼️ Screenshots

> Screenshots can be added here as the project evolves.
>
> ```
> Coming soon — run the app locally and explore!
> ```

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend — React + Vite (Port 5173)"]
        Home["🏠 Home Page"]
        Saving["💰 Savings Planner"]
        Pricing["📊 Expense Tracker"]
        Stock["📈 Stock Analysis"]
        Tax["🧾 Tax & Reminders"]
        Policy["📜 Policy Finder"]
        Chatbot["🤖 Chatbot Sidebar"]
    end

    subgraph Backend["Backend — Express (Port 3001)"]
        ChatAPI["/api/chat"]
        VoiceAPI["/api/voice-to-text"]
        TTSAPI["/api/text-to-voice"]
        StockAPI["/api/stock/:symbol"]
    end

    subgraph External["External Services"]
        Ollama["Ollama (Local LLM)"]
        OpenAI["OpenAI API"]
        Yahoo["Yahoo Finance"]
        Libre["LibreTranslate"]
    end

    Chatbot -->|text chat| ChatAPI
    Chatbot -->|voice input| VoiceAPI
    Chatbot -->|speak reply| TTSAPI
    Stock -->|fetch data| StockAPI
    Policy -->|direct call| OpenAI

    ChatAPI --> Ollama
    ChatAPI --> Libre
    VoiceAPI --> OpenAI
    TTSAPI --> OpenAI
    StockAPI --> Yahoo
```

---

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI framework |
| [Vite](https://vite.dev) | 7 | Build tool & dev server |
| [TailwindCSS](https://tailwindcss.com) | 4 | Utility-first CSS styling |
| [React Router DOM](https://reactrouter.com) | 6 | Client-side routing |
| [Framer Motion](https://www.framer.com/motion) | 12 | Animations & transitions |
| [Recharts](https://recharts.org) | 3 | Pie & line charts (Savings, Expenses) |
| [Chart.js](https://www.chartjs.org) + react-chartjs-2 | 4 / 5 | Line charts (Stock Analysis) |
| [Tesseract.js](https://tesseract.projectnaptha.com) | 6 | OCR — extract text from receipt images |
| [pdfjs-dist](https://mozilla.github.io/pdf.js) | 5 | Parse & extract text from PDF receipts |
| [Lucide React](https://lucide.dev) | — | Icon library |
| [Heroicons](https://heroicons.com) | 2 | Icon library |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| [Express](https://expressjs.com) | 5 | HTTP server framework |
| [Node.js](https://nodejs.org) (ES Modules) | — | Runtime |
| [Ollama](https://ollama.ai) | Local | LLM for finance chat (`granite3.3:2b` model) |
| Ollama Embeddings | — | `nomic-embed-text` for topic classification |
| [OpenAI API](https://platform.openai.com) | — | Whisper (STT), GPT-4o-mini (chat), TTS |
| [Yahoo Finance 2](https://github.com/gadicc/node-yahoo-finance2) | 2 | Real-time stock data & historical prices |
| [LibreTranslate](https://libretranslate.com) | — | Language detection & translation |

---

## 📁 Project Structure

```
carpe-diem/
├── Backend/
│   ├── server.js              # Express API server (port 3001)
│   ├── package.json           # Backend dependencies
│   └── uploads/               # Temp audio uploads (auto-cleaned)
│
├── src/
│   ├── App.jsx                # Root component — routing & layout
│   ├── main.jsx               # React entry point
│   ├── index.css              # Global styles (TailwindCSS import)
│   │
│   ├── assets/
│   │   ├── logo1.jpg          # Brand logo
│   │   ├── logo.jpg           # Alternate logo
│   │   └── hi.jpg             # CTA section image
│   │
│   ├── components/
│   │   ├── Navbar.jsx         # Top navigation bar
│   │   ├── ChatbotSidebar.jsx # AI chatbot slide-in panel
│   │   ├── Features.jsx       # Feature cards grid (Home page)
│   │   ├── CTA.jsx            # Privacy/About section (Home page)
│   │   ├── ContactUs.jsx      # Contact form (Home page)
│   │   ├── Footer.jsx         # Global footer
│   │   └── ScrollToTop.jsx    # Scroll-to-top on route change
│   │
│   ├── pages/
│   │   ├── Home.jsx           # Landing page (Hero + Features + CTA + Contact)
│   │   ├── Saving.jsx         # Savings diversification planner
│   │   ├── Pricing.jsx        # Smart expense tracker with OCR
│   │   ├── StockAnalysis.jsx  # Stock analysis dashboard
│   │   ├── TaxAndReminder.jsx # Bill/tax payment tracker
│   │   └── ShowPolicy.jsx     # Government policy & insurance finder
│   │
│   └── routes/
│       └── AllRoutes.jsx      # (Unused — routing is in App.jsx)
│
├── index.html                 # HTML entry point
├── vite.config.js             # Vite + TailwindCSS config
├── package.json               # Frontend dependencies
├── eslint.config.js           # ESLint configuration
└── .gitignore
```

---

## ⚡ Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Spiiny/Carpe-Diem.git
cd Carpe-Diem

# 2. Install frontend dependencies
npm install

# 3. Install backend dependencies
cd Backend
npm install
cd ..

# 4. Start Ollama with required models (separate terminal)
ollama pull granite3.3:2b
ollama pull nomic-embed-text
ollama run granite3.3:2b

# 5. Start the backend server (separate terminal)
cd Backend
node server.js

# 6. Start the frontend dev server
npm run dev
```

Open **http://localhost:5173** in your browser — you're good to go! 🎉

---

## 🔧 Prerequisites

Before running the project, ensure you have the following installed:

| Requirement | Details |
|---|---|
| **Node.js** | v18+ recommended |
| **npm** | Comes with Node.js |
| **Ollama** | [Install Ollama](https://ollama.ai) — runs local AI models on port `11434` |
| **Ollama Models** | `granite3.3:2b` (chat) and `nomic-embed-text` (embeddings) |
| **OpenAI API Key** | Required for voice chat (Whisper + GPT-4o-mini + TTS) and Policy Finder |
| **Internet Connection** | For Yahoo Finance, OpenAI, and LibreTranslate API calls |

---

## 📦 Installation

### Frontend

```bash
cd carpe-diem
npm install
```

**Key dependencies installed:**
- `react`, `react-dom`, `react-router-dom` — UI & routing
- `tailwindcss`, `@tailwindcss/vite` — styling
- `framer-motion` — animations
- `recharts`, `chart.js`, `react-chartjs-2` — charts
- `tesseract.js`, `pdfjs-dist` — OCR & PDF parsing
- `lucide-react`, `@heroicons/react` — icons

### Backend

```bash
cd Backend
npm install
```

**Key dependencies installed:**
- `express` — HTTP server
- `cors` — Cross-origin requests
- `yahoo-finance2` — Stock market data
- `node-fetch` — HTTP client for external APIs
- `dotenv` — Environment variable loading

---

## 🚀 Running the App

You need **three terminals** running simultaneously:

### Terminal 1 — Ollama (Local AI)

```bash
# Pull models (first time only)
ollama pull granite3.3:2b
ollama pull nomic-embed-text

# Start Ollama server
ollama run granite3.3:2b
```

> Ollama serves on `http://localhost:11434` by default.

### Terminal 2 — Backend Server

```bash
cd Backend
node server.js
```

> Server starts on `http://localhost:3001`
>
> You should see:
> ```
> ✅ Finance topic embedding loaded
> ✅ Server running on http://localhost:3001
> ```

### Terminal 3 — Frontend Dev Server

```bash
npm run dev
```

> Vite dev server starts on `http://localhost:5173`

### Environment Variables

Create a `.env` file in the `Backend/` directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

> ⚠️ **Note:** The current codebase has the API key hardcoded. See [Security Notes](#-security-notes) for migration steps.

---

## 📡 API Reference

The backend Express server exposes the following endpoints on **port 3001**:

### `POST /api/chat`

Finance chatbot — send text, receive AI response.

**Request Body:**
```json
{
  "prompt": "How should I diversify my portfolio?",
  "model": "granite3.3:2b",
  "lang": "en"
}
```

**Response:**
```json
{
  "response": "To diversify your portfolio, consider spreading investments across...",
  "detectedLang": "en"
}
```

**Flow:** Language detection → Translation → Embedding similarity check (≥ 0.75) → Ollama response → Translate back

---

### `POST /api/voice-to-text`

Upload audio for transcription and AI response.

**Request:** `multipart/form-data` with `audio` file field

**Response:**
```json
{
  "transcribedText": "What is a mutual fund?",
  "detectedLang": "en",
  "aiResponse": "A mutual fund is a pooled investment vehicle..."
}
```

**Flow:** Whisper transcription → Language detection → GPT-4o-mini response → Translation

---

### `POST /api/text-to-voice`

Convert text to speech audio.

**Request Body:**
```json
{
  "text": "Your portfolio is well diversified.",
  "lang": "en"
}
```

**Response:** Audio stream (`audio/mpeg`)

**Voice Selection:** `alloy` (default), `verse` (Tamil), `suno` (Hindi)

---

### `GET /api/stock/:symbol`

Fetch real-time stock quote and historical data.

**Example:** `GET /api/stock/AAPL`

**Response:**
```json
{
  "symbol": "AAPL",
  "shortName": "Apple Inc.",
  "currentPrice": 195.89,
  "changePercent": 1.23,
  "marketCap": 3050000000000,
  "currency": "USD",
  "dayHigh": 196.50,
  "dayLow": 193.20,
  "peRatio": 30.5,
  "dividendYield": "0.55",
  "targetMeanPrice": 210.00,
  "recommendation": "buy",
  "history": [
    { "date": "2024-07-01T00:00:00.000Z", "close": 210.15 }
  ]
}
```

---

## 🗺️ Routing

| Route | Page | Description |
|---|---|---|
| `/` | Home | Landing page — hero section, features grid, privacy CTA, contact form |
| `/saving` | Savings Planner | Interactive savings allocation with sliders, locks, and pie chart |
| `/pricing` | Expense Tracker | Receipt scanning (OCR/PDF), manual entry, budget categories, charts |
| `/tax` | Tax & Reminders | Bill payment checklist, progress bar, GST calculator, add new payments |
| `/stock` | Stock Analysis | Stock search, popular picks, top movers, detail view with metrics & chart |
| `/policy` | Policy Finder | AI-powered government scheme discovery by city and age |

**Layout Notes:**
- The **Navbar** is hidden on the Home page (`/`) and shown on all other routes
- The **Chatbot Sidebar** and **Footer** are rendered globally on every page

---

## 🤖 AI Chatbot System

The chatbot is the centerpiece of Carpe Diem — available on every page as a slide-in sidebar.

### How It Works

```mermaid
sequenceDiagram
    participant User
    participant Frontend as ChatbotSidebar
    participant Backend as Express Server
    participant Libre as LibreTranslate
    participant Ollama as Ollama (Local)

    User->>Frontend: Types or speaks message
    Frontend->>Backend: POST /api/chat {prompt, lang}
    Backend->>Libre: Detect language
    Backend->>Libre: Translate to English (if needed)
    Backend->>Ollama: Get embedding (nomic-embed-text)
    Backend->>Backend: Cosine similarity check (≥ 0.75)
    alt Finance-related question
        Backend->>Ollama: Generate response (granite3.3:2b)
        Ollama-->>Backend: AI response
        Backend->>Libre: Translate back (if needed)
        Backend-->>Frontend: Response
    else Not finance-related
        Backend-->>Frontend: "I can only answer finance topics"
    end
    Frontend->>Frontend: Speak response (Web Speech API)
```

### Key Capabilities

| Capability | Implementation |
|---|---|
| **Topic Filtering** | Uses embedding cosine similarity (threshold ≥ 0.75) to reject non-finance questions |
| **Multilingual** | Auto-detects input language, translates to English for AI, translates response back |
| **Voice Input** | Web Speech Recognition API (browser-native) |
| **Voice Output** | Web Speech Synthesis API with per-message replay button |
| **Local AI** | Ollama `granite3.3:2b` for responses, `nomic-embed-text` for embeddings |
| **Privacy** | All chat processing happens locally — no data sent to cloud (except translation) |

---

## 🎨 Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| Primary | `#4b2e23` | Dark brown — headings, buttons, accents |
| Background | `#fdf6f0` | Warm cream — page backgrounds |
| Accent | `#d4a373` | Golden brown — highlights, hover states |
| Text | Dark brown tones | Body text, labels |

### UI Patterns

- **Animations** — Framer Motion for page transitions, staggered chat bubbles, hover effects
- **Charts** — Recharts for pie/line charts (Savings, Expenses), Chart.js for stock price history
- **Icons** — Mix of Heroicons (solid) and Lucide React
- **Typography** — System font stack via TailwindCSS defaults
- **Currency** — Indian Rupees (₹) used throughout the application
- **Responsive** — Mobile-friendly layouts with TailwindCSS breakpoints

---

## 🔐 Security Notes

> ⚠️ **Important:** The following security concerns should be addressed before deploying to production.

### Hardcoded API Keys

The OpenAI API key is currently hardcoded in two locations:

| File | Severity | Issue |
|---|---|---|
| `Backend/server.js` (line 13) | 🟡 Medium | Key in backend source code |
| `src/pages/ShowPolicy.jsx` | 🔴 Critical | Key exposed in frontend — visible to any user |

**Recommended Fix:**

1. Create a `.env` file in the `Backend/` directory:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```

2. Update `server.js` to use environment variables:
   ```js
   import dotenv from 'dotenv';
   dotenv.config();
   const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
   ```

3. Move the Policy Finder API call to the backend — **never expose API keys in frontend code**.

4. Add `.env` to `.gitignore`:
   ```
   .env
   ```

### Other Considerations

- **CORS** is currently open (`app.use(cors())`) — restrict to specific origins in production
- **No authentication** — all endpoints are publicly accessible
- **File uploads** — uploaded audio files are cleaned up after processing, but no validation on file types

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit** your changes:
   ```bash
   git commit -m "feat: add your feature description"
   ```
4. **Push** to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style and conventions
- Use meaningful commit messages (prefer [Conventional Commits](https://www.conventionalcommits.org/))
- Test your changes locally before submitting
- Update documentation if adding new features or API endpoints

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">
  Made with ❤️ by the Carpe Diem Team
</p>
