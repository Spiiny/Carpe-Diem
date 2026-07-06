# 🏛️ Carpe Diem — Full Project Summary

> **"Seize the Day"** — An AI-powered personal finance assistant web application.

---

## 1. Project Overview

**Carpe Diem** is a full-stack web application that serves as an **AI-powered personal finance assistant**. It helps users manage their finances through intelligent features including:

- 🤖 AI chatbot for finance Q&A (with voice support)
- 💰 Savings diversification planner
- 📊 Smart expense tracking (with OCR receipt scanning)
- 📈 Real-time stock analysis
- 🧾 Tax & bill payment reminders
- 📜 Government policy & insurance finder

The app emphasizes **privacy-first design**, using local AI processing via **Ollama** for the chatbot and keeping financial data on the user's device.

---

## 2. Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 7** | Build tool & dev server |
| **TailwindCSS 4** | Utility-first CSS styling |
| **React Router DOM 6** | Client-side routing |
| **Framer Motion** | Animations & transitions |
| **Recharts** | Pie charts, line charts (Savings & Expense pages) |
| **Chart.js + react-chartjs-2** | Line charts (Stock Analysis page) |
| **Lucide React & Heroicons** | Icon libraries |
| **Tesseract.js** | OCR — extract text from receipt images |
| **pdfjs-dist** | Parse & extract text from PDF receipts |

### Backend
| Technology | Purpose |
|---|---|
| **Express 5** | HTTP server framework |
| **Node.js (ES Modules)** | Runtime |
| **Ollama (local)** | Local LLM for finance chat (`granite3.3:2b` model) |
| **Ollama Embeddings** | `nomic-embed-text` for topic classification |
| **OpenAI API** | Whisper (STT), GPT-4o-mini (voice chat), TTS |
| **Yahoo Finance 2** | Real-time stock data & historical prices |
| **LibreTranslate** | Language detection & translation |
| **Multer** | File upload handling (audio for voice) |

---

## 3. Architecture Diagram

```mermaid
graph TB
    subgraph Frontend["Frontend (React + Vite — Port 5173)"]
        Home["Home Page"]
        Saving["Savings Planner"]
        Pricing["Expense Tracker"]
        Stock["Stock Analysis"]
        Tax["Tax & Reminders"]
        Policy["Policy Finder"]
        Chatbot["Chatbot Sidebar"]
    end

    subgraph Backend["Backend (Express — Port 3001)"]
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

## 4. Routing Structure

| Route | Page Component | Description |
|---|---|---|
| `/` | [Home.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/Home.jsx) | Landing page with hero, features, CTA, contact |
| `/saving` | [Saving.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/Saving.jsx) | Savings diversification planner |
| `/pricing` | [Pricing.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/Pricing.jsx) | Smart expense tracker |
| `/tax` | [TaxAndReminder.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/TaxAndReminder.jsx) | Bill & tax payment tracker |
| `/stock` | [StockAnalysis.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/StockAnalysis.jsx) | Stock analysis dashboard |
| `/policy` | [ShowPolicy.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/ShowPolicy.jsx) | Government policy & insurance finder |

The Navbar is hidden on the home page (`/`) and shown on all other routes. The [ChatbotSidebar](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/ChatbotSidebar.jsx) and [Footer](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/Footer.jsx) are rendered globally on all pages.

---

## 5. Pages — Detailed Breakdown

### 5.1 🏠 Home Page ([Home.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/Home.jsx))

The landing page with four sections:

1. **Hero Section** — Animated entrance (Framer Motion) with:
   - Headline: *"Your AI-powered personal finance assistant"*
   - "Get Started Free" CTA button
   - Privacy & AI trust badges
   - **Phone mockup** with a simulated chat conversation (stagger-animated chat bubbles)

2. **Features Section** — ([Features.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/Features.jsx)) — 5 clickable feature cards:
   - Tax & Reminders → `/tax`
   - Diversifying Savings → `/saving`
   - Expense Tracker → `/pricing`
   - Stock Analyser → `/stock`
   - Policy & Insurance → `/policy`
   - Each card has gradient icons, hover effects, and an animated progress bar

3. **CTA / About Section** — ([CTA.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/CTA.jsx)) — Privacy-focused:
   - Local AI processing (Ollama)
   - Bank-grade encryption
   - Zero data sharing

4. **Contact Section** — ([ContactUs.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/ContactUs.jsx)) — Form with name, email, message fields

Smooth scroll navigation between sections via Navbar buttons.

---

### 5.2 💰 Savings Diversification Planner ([Saving.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/Saving.jsx))

An interactive tool to split monthly savings across multiple funds:

- **Editable total savings amount** (default ₹10,000)
- **Pre-set funds**: Emergency (₹900), Vacation (₹4,200), Car (₹4,900)
- **Add custom saving goals** by name
- **Range sliders** for each fund — adjusting one auto-redistributes others proportionally
- **Lock/Unlock** individual funds to freeze their allocation
- **Recharts Pie Chart** showing the percentage split visually
- Currency: Indian Rupees (₹)

---

### 5.3 📊 Smart Expense Tracker ([Pricing.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/Pricing.jsx))

A full expense management system with AI-powered receipt scanning:

- **Receipt Upload** — Supports images (OCR via Tesseract.js) and PDFs (pdfjs-dist)
  - Auto-extracts amount from "total" line or picks the largest number
  - Auto-categorizes based on keyword matching
  - Shows confirmation form before saving

- **Manual Entry** — Description, amount, category dropdown

- **UPI Integration** — Button to fetch expenses from backend (placeholder endpoint)

- **6 Budget Categories** with limits:
  | Category | Budget Limit |
  |---|---|
  | Essentials | ₹10,000 |
  | Discretionary | ₹5,000 |
  | Investments | ₹7,000 |
  | Debt | ₹4,000 |
  | Savings | ₹8,000 |
  | Misc | ₹2,000 |

- **Over-budget warnings** (red ⚠ indicators)
- **Pie Chart** — Expense breakdown by category
- **Line Chart** — Daily spending trend
- **Delete** individual expenses

---

### 5.4 📈 Stock Analysis ([StockAnalysis.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/StockAnalysis.jsx))

A beginner-friendly stock analysis dashboard:

- **Popular Stock Quick-Picks**: Apple, Microsoft, Tesla, Amazon, Google, Reliance, Tata Motors
- **Search by symbol** (e.g., `AAPL`, `RELIANCE.NS`)
- **Top Movers** — Auto-fetches top 5 US stocks sorted by daily change %
- **Stock Detail View**:
  - Name, symbol, current price, daily change %
  - Color-coded performance indicator (green/red)
  - **6 Metric Cards** with beginner-friendly explanations:
    - Day Range, Market Cap, P/E Ratio (with value/fair/expensive labels), Dividend Yield, Target Price, Analyst Recommendation
  - **Line Chart** — Historical closing prices (since July 2024)
  - Trend direction summary
- Data fetched from backend → Yahoo Finance API

---

### 5.5 🧾 Tax & Bill Reminders ([TaxAndReminder.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/TaxAndReminder.jsx))

A bill payment tracker with tax calculation:

- **Pre-loaded payments**: Electricity Bill (₹1,200), Water Bill (₹800)
- **Checklist UI** — Click to mark bills as paid (strikethrough + green checkmark)
- **Progress bar** — Visual completion percentage
- **Tax calculation** — Automatic 18% GST on total bill amount
- **Add New Payment Form** — Category (Utilities/Rent/Insurance), name, amount, date
- **Feature cards** showcasing:
  - Smart Reminders
  - Auto Scheduling
  - Secure Payments (each with animated hover effects)

---

### 5.6 📜 Government Policy & Insurance Finder ([ShowPolicy.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/ShowPolicy.jsx))

An AI-powered tool to find relevant government schemes:

- **Input**: City name + Age
- **Calls OpenAI GPT-4o-mini** directly from the frontend to generate personalized policy recommendations
- **Response format**: JSON array of `{name, eligibility, benefits, official_link}`
- **Displays** results as a card grid with clickable official links

> [!WARNING]
> This page contains a **hardcoded OpenAI API key** directly in the frontend code — a significant security risk.

---

## 6. Components

| Component | File | Description |
|---|---|---|
| **Navbar** | [Navbar.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/Navbar.jsx) | Top navigation with logo, Features/About/Contact buttons, "Get Started" CTA. Accepts scroll handler props on Home page. |
| **ChatbotSidebar** | [ChatbotSidebar.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/ChatbotSidebar.jsx) | Slide-in AI chat panel (see §7 below) |
| **Features** | [Features.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/Features.jsx) | 5-card feature grid with navigation to internal pages |
| **CTA** | [CTA.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/CTA.jsx) | Privacy-focused "About" section with feature cards |
| **ContactUs** | [ContactUs.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/ContactUs.jsx) | Contact form (no backend handler) |
| **Footer** | [Footer.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/Footer.jsx) | Simple footer |
| **ScrollToTop** | [ScrollToTop.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/components/ScrollToTop.jsx) | Scrolls to top on route change |

---

## 7. AI Chatbot System (Core Feature)

The chatbot is the centerpiece of the app, available on every page via a slide-in sidebar:

### Flow:
```mermaid
sequenceDiagram
    participant User
    participant Frontend as ChatbotSidebar
    participant Backend as Express Server
    participant Libre as LibreTranslate
    participant Ollama as Ollama (Local)

    User->>Frontend: Types/speaks message
    Frontend->>Backend: POST /api/chat {prompt, lang}
    Backend->>Libre: Detect language
    Backend->>Libre: Translate to English (if needed)
    Backend->>Ollama: Get embedding (nomic-embed-text)
    Backend->>Backend: Cosine similarity check (≥ 0.75)
    alt Finance related
        Backend->>Ollama: Generate response (granite3.3:2b)
        Ollama-->>Backend: AI response
        Backend->>Libre: Translate back (if needed)
        Backend-->>Frontend: Response
    else Not finance related
        Backend-->>Frontend: "I can only answer finance topics"
    end
    Frontend->>Frontend: Speak response (Web Speech API)
```

### Key Features:
- **Topic filtering** — Uses embedding similarity (cosine ≥ 0.75) to reject non-finance questions
- **Multilingual support** — Auto-detects language, translates to English for processing, translates response back
- **Voice input** — Web Speech Recognition API (browser-native)
- **Voice output** — Web Speech Synthesis API (browser-native) with per-message replay button
- **Local AI** — Uses Ollama's `granite3.3:2b` model for responses, `nomic-embed-text` for embeddings

---

## 8. Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/chat` | Finance chatbot — text in, AI response out |
| `POST` | `/api/voice-to-text` | Upload audio → Whisper transcription → GPT-4o-mini response |
| `POST` | `/api/text-to-voice` | Text → OpenAI TTS → audio stream (MP3) |
| `GET` | `/api/stock/:symbol` | Fetch real-time quote + historical data from Yahoo Finance |

### Backend Server: [server.js](file:///e:/New%20folder/Capre%20Diem/my-project/Backend/server.js)

- Runs on **port 3001**
- Uses CORS (open)
- File uploads stored in `Backend/uploads/`
- Pre-computes finance topic embedding at startup

---

## 9. Design & Branding

- **Color palette**: Warm brown/cream theme
  - Primary: `#4b2e23` (dark brown)
  - Background: `#fdf6f0` (warm cream)
  - Accent: `#d4a373` (golden brown)
- **Typography**: Default system fonts
- **Animations**: Framer Motion for page transitions, hover effects, staggered chat
- **Currency**: Indian Rupees (₹) throughout
- **Icons**: Mix of Heroicons (solid) and Lucide React

---

## 10. File Structure

```
my-project/
├── Backend/
│   ├── server.js              # Express API server
│   ├── package.json           # Backend dependencies
│   └── uploads/               # Temp audio uploads
├── src/
│   ├── App.jsx                # Root component with routing
│   ├── main.jsx               # React entry point
│   ├── index.css              # Global styles
│   ├── assets/
│   │   ├── logo1.jpg          # Brand logo
│   │   └── hi.jpg             # CTA section image
│   ├── components/
│   │   ├── Navbar.jsx         # Top navigation bar
│   │   ├── ChatbotSidebar.jsx # AI chatbot slide-in panel
│   │   ├── Features.jsx       # Feature cards grid
│   │   ├── CTA.jsx            # Privacy/About section
│   │   ├── ContactUs.jsx      # Contact form
│   │   ├── Footer.jsx         # Footer
│   │   ├── ScrollToTop.jsx    # Scroll-to-top on route change
│   │   └── Hero.jsx           # (Minimal — 104 bytes, likely unused)
│   ├── pages/
│   │   ├── Home.jsx           # Landing page
│   │   ├── Saving.jsx         # Savings planner
│   │   ├── Pricing.jsx        # Expense tracker
│   │   ├── StockAnalysis.jsx  # Stock dashboard
│   │   ├── TaxAndReminder.jsx # Bill/tax tracker
│   │   └── ShowPolicy.jsx     # Policy finder
│   └── routes/
│       └── AllRoutes.jsx      # (Exists but routing is in App.jsx)
├── index.html                 # HTML entry point
├── vite.config.js             # Vite configuration
├── package.json               # Frontend dependencies
└── eslint.config.js           # ESLint configuration
```

---

## 11. Security Concerns

> [!CAUTION]
> **Hardcoded API Keys**: The OpenAI API key `sk-proj-EKB...` is embedded directly in:
> - [server.js](file:///e:/New%20folder/Capre%20Diem/my-project/Backend/server.js#L13) (backend — less critical but still bad)
> - [ShowPolicy.jsx](file:///e:/New%20folder/Capre%20Diem/my-project/src/pages/ShowPolicy.jsx#L10) (frontend — **critical**, exposed to any user)
>
> These should be moved to environment variables (`.env`) and never committed to version control.

> [!WARNING]
> **Git merge conflict** in [README.md](file:///e:/New%20folder/Capre%20Diem/my-project/README.md) — contains unresolved `<<<<<<< HEAD` / `>>>>>>>` markers.

---

## 12. External Dependencies Required

To run this project, the following must be set up:

1. **Ollama** running locally on port `11434` with:
   - Model: `granite3.3:2b` (chat responses)
   - Model: `nomic-embed-text` (embeddings)
2. **OpenAI API key** (for Whisper, GPT-4o-mini, TTS, and Policy page)
3. **LibreTranslate** — public instance at `libretranslate.com` (may require API key or self-hosting)
4. **Internet** — for Yahoo Finance, OpenAI, and LibreTranslate API calls

---

## 13. How to Run

```bash
# Frontend (port 5173)
cd my-project
npm install
npm run dev

# Backend (port 3001)
cd Backend
npm install
node server.js

# Ollama (port 11434) — separate terminal
ollama run granite3.3:2b
```

---

## 14. Summary Stats

| Metric | Value |
|---|---|
| Frontend framework | React 19 + Vite 7 |
| Backend framework | Express 5 |
| Total pages | 6 |
| Total components | 8 |
| API endpoints | 4 |
| AI models used | 4 (Granite, Nomic-embed, Whisper, GPT-4o-mini) |
| Chart libraries | 2 (Recharts, Chart.js) |
| Target audience | Indian users (₹ currency, NSE stocks, govt policies) |
| Primary language | JavaScript (JSX) |
| Styling | TailwindCSS 4 |
