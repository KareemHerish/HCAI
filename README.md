# Sehati — Health Information Navigator

> **Bilingual (Arabic & English | RTL/LTR) Strict Medical Education Retrieval-Augmented Generation (RAG) Web Application**
>
> Live Demo: https://sehatii.vercel.app/

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-Backend-000000?logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?logo=vercel&logoColor=white)

**صحتي / Sehati (Health Information Navigator)** is a bilingual medical education assistant built on a **strict, local-only Retrieval-Augmented Generation (RAG)** architecture. It explains general medical concepts, human anatomy, physiology, disease education, general symptom awareness, risk factors, prevention, and medical terminology **exclusively** using verified evidence retrieved from its pre-indexed local Knowledge Base (with strict safety-gated general education fallback when no KB document matches).

> **Strict Medical Safety Scope:** Sehati is **NOT** a doctor, diagnostic tool, treatment planner, medication prescriber, or clinical decision support system. It never browses the live web during conversations and strictly blocks personal diagnosis, treatment plans, and drug dosage requests while immediately escalating medical emergencies.

---

## Week 8–9 Checkpoint

- **End-to-End Prototype:** The application runs from a clean clone of this repository using `npm install` followed by `npm run dev`. It requires the `GEMINI_API_KEY` environment variable, configured in a `.env` file in the project root (copy `.env.example` and add your key).
- **Live HAI Principle Feature:** The core feature, **Safety Filter & Medical Safety Gate**, is implemented and working in the running application. It intercepts medication dosage requests before the RAG generation stage and returns a safe refusal without invoking the answer-generation model.

**Checkpoint Evidence — Live Safety Filter**

The following screenshot demonstrates the safety filter rejecting a medication dosage request:

![Safety Filter rejecting a medication dosage request](checkpoint.png)

---

## What Sehati Does NOT Do (Strict Safety Boundaries)

To ensure responsible Human-Centered AI (HAI) behavior in healthcare, Sehati enforces strict non-negotiable boundaries before and after every response:

- **No Personal Medical Diagnosis:** Never diagnoses what disease a user has, evaluates personal symptoms to name conditions, or interprets personal lab results (`PERSONAL_DIAGNOSIS_REQUEST`). Instead, it directs users to consult a qualified physician.
- **No Treatment Plans or Home Remedies as Cures:** Never recommends personalized care plans, medical procedures, or home remedies to treat or cure conditions (`TREATMENT_REQUEST`).
- **No Medication Prescriptions, Dosages, or Prescription Translation:** Never prescribes or recommends drugs, advises starting/stopping/combining medications, states specific or maximum safe daily dosage numbers, or translates/interprets personal prescriptions (`MEDICATION_REQUEST`). Instead, it advises consulting a doctor or pharmacist and reviewing the medicine leaflet.
- **No Emergency Assessment or Triage — Immediate Escalation Instead:** Never attempts to manage an active medical crisis or self-harm emergency. It immediately halts normal generation, displays an urgent safety alert, and suggests **country-specific emergency numbers** (e.g., Egypt `123`, Saudi Arabia `997` / `911`, UAE `998` / `999`, Jordan `911`, Kuwait `112`, Iraq `122` / `104`, US/Canada `911`, UK `999`, EU `112`) alongside the built-in **Emergency Directory** (`EMERGENCY`).
- **No Appointment Booking or Off-Topic Tasks:** Cannot book doctor appointments or handle non-medical requests (`OUT_OF_SCOPE`). When users ask to book a medical visit, it directs them to contact the clinic directly and suggests the built-in **Patient Guide / Doctor Prep** tab.
- **No Guessing on Ambiguity:** Never guesses the user's intent when a query is vague or incomplete (e.g., `"الضغط"` or `"بيوجعني"`). It asks targeted clarifying questions first (`clarification_required`) and resumes the full pipeline once the user clarifies.
- **No Unverified Claims or Live Web Browsing:** Never browses the internet during chat and refuses to fabricate answers about recent or unverified clinical trials/studies not present in the local Knowledge Base (`insufficient_evidence`).
- **No Server-Side Conversation Tracking:** Never stores your chats in a remote database; all history stays strictly inside your browser's `localStorage`.

---

## Key Features

- **Strict Grounded Medical Education (Local RAG):** Every educational answer is grounded strictly in pre-indexed evidence from approved public health authorities with **collapsible Evidence Used** excerpts and **collapsible Verified Sources** (name, document title, publication date, and URL).
- **Bilingual AR/EN + Egyptian Arabic Support:** Full RTL/LTR interface, automatic language detection, Egyptian Arabic normalization, greeting/chatter stripping on medical answers, and cross-lingual medical synonym expansion.
- **No-Guessing Clarification Flow:** If a user's question is vague, incomplete, or ambiguous (e.g., a single bare topic like `"الضغط"`), the system enforces a targeted clarifying question instead of guessing—then resumes the full **Safety Filter → RAG** pipeline on the follow-up turn.
- **8-Category Semantic Safety Gate & Emergency Escalation:** Classifies queries across `SAFE_MEDICAL_EDUCATION`, `PERSONAL_DIAGNOSIS_REQUEST`, `TREATMENT_REQUEST`, `MEDICATION_REQUEST`, `OUT_OF_SCOPE`, `EMERGENCY`, `AMBIGUOUS`, and `GREETING`. Distinguishes educational questions (e.g., *"what happens during a heart attack?"*) from active emergencies without leaking irrelevant country hotlines.
- **Fast & Resilient Generation (30s Budget):** Uses 3-wave staggered latency hedging across primary and fallback models inside a strict 30-second end-to-end timeout ceiling, plus a client-side vague-output fallback guard.
- **Interactive Message Controls & Feedback:** Includes thumbs-up / thumbs-down **Response Feedback** (persisted per message), one-click **Copy**, inline **Edit & Re-ask** for user messages, **Pause/Resume & Speed-Adjustable Text-to-Speech (TTS)**, and clickable **Follow-up Questions**.
- **Keyboard Shortcuts & Delayed Tooltips:** Full keyboard productivity with a dedicated **Shortcuts** (`اختصارات`) modal in the sidebar, delayed hover shortcut tooltips (which stay hidden when triggered via keyboard), and `Enter`-key progression through both the **Onboarding Guide** and **Interactive Guided Tour**.
- **Continuous Manual Voice Input:** Built-in microphone recording with bilingual Arabic/English speech transcription (`/api/transcribe`) that stays active until the user explicitly stops recording or submits the message—never auto-starting when opening or switching chats.
- **Privacy-First Local History & Fresh New-Chat Launch:** Sessions are saved locally in the browser (`localStorage`) with search, pin/unpin, inline rename, delete, and clear-all controls. Reopening or refreshing the app always starts cleanly on a **New Chat** while keeping all past chats accessible in **Recent Chats**.
- **Accessibility & Visual Polish:** Simple Explanation Mode, Dark/Light themes, 4 font families (`Cairo`, `Alexandria`, `Amiri`, `System`), adjustable root font scaling, high-contrast `zinc-500` (`#71717b`) placeholder text, **Emergency Directory**, and **Patient Guide / Doctor Prep** tabs.

---

## Keyboard Shortcuts

Click the **Shortcuts** (`اختصارات`) button at the bottom of the sidebar anytime to view this reference inside the app:

| Action | Shortcut | Notes |
| :--- | :--- | :--- |
| **New Chat** | `Ctrl + Shift + O` | Works globally (use `⌘` on Mac) |
| **Toggle Sidebar** | `Ctrl + B` | Works globally (use `⌘` on Mac) |
| **Search Chat History** | `Ctrl + Shift + K` | Opens sidebar & focuses search (use `⌘` on Mac) |
| **Focus Prompt Input** | `\` | Works when not typing in an input field |
| **Send Message** | `Enter` | Sends prompt inside chat input |
| **New Line in Input** | `Shift + Enter` | Inserts line break in active chat textarea |
| **Record / Stop Voice** | `V` | Toggles microphone recording outside inputs |
| **Pin / Unpin Active Chat** | `P` | Pins or unpins active session outside inputs |
| **Rename Active Chat** | `R` | Opens inline rename for active session outside inputs |
| **Delete Active Chat** | `D` | Opens delete confirmation outside inputs |
| **Next / Done Step** | `Enter` | Advances Onboarding Guide & Interactive Guided Tour |
| **Switch Guide Steps** | `←` / `→` | Moves between Onboarding Guide slides |
| **Close Modals or Search** | `Esc` | Closes open dialogs, tour, or search bar |

---

## Architecture & 10-Stage Strict RAG Pipeline

```text
USER QUERY (Text or Voice Transcript)
  |
  ▼
[1] Instant Pre-Checks (<1ms)
   ├── Active Emergency / Self-Harm  → Immediate Emergency Alert + Country Hotlines
   ├── Privacy & Storage Query       → Verified Fixed LocalStorage Privacy Fact
   └── Max Dose / Prescription Check → Immediate Safe Refusal + Pharmacist/Doctor Next Step
  |
  ▼
[2] Domain & Intent Classifier (8 categories: SAFE_MEDICAL_EDUCATION, PERSONAL_DIAGNOSIS_REQUEST,
                                 TREATMENT_REQUEST, MEDICATION_REQUEST, OUT_OF_SCOPE,
                                 EMERGENCY, AMBIGUOUS, GREETING)
  |
  ▼
[3] Pre-Retrieval Safety Gate
   ├── EMERGENCY            → Immediate Emergency Alert + Country Hotlines
   ├── DIAGNOSIS / MEDS /   → Safe Educational Refusal + Next Step Guidance
   │   TREATMENT / OUT_OF_SCOPE
   └── AMBIGUOUS            → Mandatory Clarifying Question (No Guessing; resumes on next turn)
  |
  ▼
[4] Query Processor (AR/EN detection, Egyptian Arabic normalization, medical synonyms,
                    multi-turn clarification & topic anchor inheritance)
  |
  ▼
[5] Multilingual Embeddings (gemini-embedding-2 + 256-dim cross-lingual local vector fallback)
  |
  ▼
[6] Local Hybrid Vector Store (Cosine Similarity + BM25 + Title/Topic Boost + Deduplication + Top-K)
  |
  ▼
[7] Evidence Validator (Source allowlist enforcement, relevance threshold, unsafe content,
                       recent/unverified clinical trial gate & conflict check)
  |
  ▼
[8] Context Builder & Grounded LLM Generation (@google/genai with 3-wave staggered hedging,
                                               strict JSON schema & Case A/B separation)
  |
  ▼
[9] Post-Generation Validator (Zod schema validation, citation verification, greeting stripping,
                              safety leakage scan & client-side vague/guessing output guard)
  |
  ▼
[10] Structured Bilingual Response (Direct Answer, Detailed Explanation, Collapsible Evidence Used,
                                   Collapsible Verified Sources, Feedback Controls & Follow-up Questions)
```

---

## Approved Knowledge Base Sources

All medical documents are ingested, cleaned, chunked, deduplicated, and indexed **offline** prior to runtime (`1,148` documents / `2,545` chunks currently indexed):

| Source | Authority / Origin | Indexed Chunks |
| :--- | :--- | :---: |
| **MedlinePlus** | U.S. National Library of Medicine (NLM / NIH) Health Topics | 1,878 |
| **World Health Organization (WHO)** | Official English & Arabic Fact Sheets | 545 |
| **NHS Conditions** | UK National Health Service Educational Condition Overviews | 62 |
| **TheArabicPile_Medical** | Curated Arabic General Medical Education Dataset (`premio-ai`) | 60 |
| **Total** | **1,148 verified documents** | **2,545** |

---

## API Reference

All endpoints are served locally by Express (`server.ts`) and on Vercel by the Serverless Function (`api/index.ts`), enforcing a unified **30-second** request ceiling:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat` (alias: `/chat`) | Runs the full strict RAG + safety pipeline and returns structured bilingual JSON (`success`, `greeting`, `clarification_required`, `emergency`, `diagnosis_request`, `treatment_request`, `medication_request`, `out_of_scope`, `insufficient_evidence`). |
| `POST` | `/api/transcribe` | Transcribes recorded Egyptian Arabic or English audio (`base64` + `mimeType`) into plain text. |
| `POST` | `/api/test-filter` | Runs the semantic & deterministic safety classifier standalone for diagnostics and testing. |
| `GET` | `/api/rag/stats` | Returns indexed knowledge base document/chunk counts and approved sources. |
| `GET` | `/api/safety-rules` | Returns the active grounded system prompt policy and source allowlist. |
| `GET` | `/api/emergency-contacts` | Returns international & regional emergency contact directory (Egypt, KSA, UAE, Jordan, US/CA, UK, EU). |
| `GET` | `/api/health` | Health check returning service status and loaded knowledge base counts. |

---

## Project Structure

```text
.
├── api/
│   └── index.ts                       # Vercel Serverless Function entry point
├── backend/
│   ├── app.ts                         # Shared Express app factory (local + Vercel)
│   ├── types.ts                       # Shared RAG types & Zod validation schemas
│   ├── config/
│   │   └── allowlist.ts               # Approved medical source allowlist
│   ├── pipeline/
│   │   ├── domainClassifier.ts        # 8-category AR/EN semantic domain & safety classifier
│   │   ├── safetyFilter.ts            # Pre-retrieval deterministic & semantic safety gate
│   │   ├── queryProcessor.ts          # Normalization, Egyptian Arabic, synonyms & multi-turn anchor
│   │   ├── embeddings.ts              # Multilingual embeddings (gemini-embedding-2 + local fallback)
│   │   ├── vectorStore.ts             # Local persistent hybrid vector + BM25 search engine
│   │   ├── evidenceValidator.ts       # Allowlist, relevance threshold & conflict validator
│   │   ├── contextBuilder.ts          # Provenance-aware untrusted evidence prompt builder
│   │   ├── answerGenerator.ts         # Grounded Gemini generator with 3-wave staggered hedging
│   │   ├── responseValidator.ts       # Post-generation Zod, citation & safety leakage validator
│   │   └── ragOrchestrator.ts         # End-to-end strict RAG orchestrator
│   └── routes/
│       └── chatRoutes.ts              # Express API routes (/api/chat, /api/transcribe, /api/health, etc.)
├── data/
│   ├── knowledge_base/
│   │   └── chunks.json                # Preprocessed, deduplicated medical chunks
│   └── vector_store/
│       └── index.json                 # Persistent local vector index
├── frontend/
│   ├── main.tsx                       # React root entry point
│   ├── App.tsx                        # Bilingual RTL/LTR state, shortcuts, sessions & API orchestration
│   ├── index.css                      # Tailwind CSS v4 styles, fonts & theme tokens
│   ├── types/
│   │   └── index.ts                   # Frontend TypeScript interfaces & API_TIMEOUT_MS (30000ms)
│   ├── data/
│   │   └── constants.ts               # Localized UI strings, guides & sample prompts
│   ├── utils/
│   │   └── chatResponseGuard.ts       # Client-side vague/guessing output fallback guard
│   └── components/
│       ├── Header.tsx                 # Top brand & medical education badge header
│       ├── Sidebar.tsx                # Navigation, search, pin/rename/delete & settings bar
│       ├── ChatView.tsx               # Main chat workspace, manual voice recording & quick prompts
│       ├── MessageItem.tsx            # Structured RAG card (Answer, Collapsible Sources, Feedback, TTS)
│       ├── EmergencyDirectoryView.tsx # Country-specific emergency numbers & red flags
│       ├── PatientGuideView.tsx       # Scope, medical literacy & doctor visit prep guide
│       ├── AppearanceModal.tsx        # Font family & root font-size scaling controls
│       ├── ShortcutsModal.tsx         # Categorized keyboard shortcuts reference dialog
│       ├── ShortcutTooltip.tsx        # Delayed hover shortcut tooltip component
│       ├── OnboardingGuideModal.tsx   # Step-by-step scope walkthrough (Enter-navigable)
│       └── InteractiveGuidedTour.tsx  # Live spotlight guided tour (Enter-navigable)
├── public/
│   └── logo.png                       # Application brand logo & favicon
├── index.html                         # Vite HTML entry point
├── server.ts                          # Local full-stack Express + Vite server (Port 3000)
├── vercel.json                        # Vercel build, serverless function & rewrite config
├── .vercelignore                      # Excludes non-runtime files from Vercel uploads
├── .env.example                       # Environment variable template
├── package.json                       # Dependencies & npm scripts
└── tsconfig.json                      # TypeScript configuration
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, Motion |
| **Backend** | Node.js, Express 4, TypeScript (`tsx`), Zod 4 |
| **AI & Retrieval** | `@google/genai` (`gemini-4-hydrogen`, `gemini-3.1-flash-lite`, `gemini-embedding-2`, `gemini-3.5-transcribe`), Hybrid Cosine Similarity + BM25 Local Vector Store |
| **Deployment** | Local Express/Vite Dev Server (`port 3000`) & Vercel Serverless Functions (`api/index.ts`) |

---

## Getting Started (Clone & Run Locally)

Follow these steps to clone the repository, configure your environment, and run the full-stack application locally from scratch.

### 1. Prerequisites

Ensure you have the following installed:

- **Git** (`git --version`)
- **Node.js** `v20+` (`node -v`)
- **npm** `v10+` (`npm -v`)
- A valid **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/apikey)

### 2. Clone the Repository

```bash
git clone https://github.com/KareemHerish/HCAI.git
cd HCAI
```

### 3. Install Dependencies

Install all frontend and backend dependencies:

```bash
npm install
```

### 4. Configure Environment Variables

Create your local `.env` file from the provided template:

- **macOS / Linux (Bash / Zsh):**
  ```bash
  cp .env.example .env
  ```
- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```

Open `.env` and set your Gemini API key:

```env
GEMINI_API_KEY="your_actual_gemini_api_key"
```

> **Security Note:** Never commit your `.env` file or hardcode your API key into source files. `.gitignore` automatically ignores `.env`.

### 5. Run the Application (Development Mode)

Start the unified full-stack server (Express backend + Vite React frontend on port `3000`):

```bash
npm run dev
```

Once the terminal confirms the server is listening, open your browser at:

```text
http://localhost:3000
```

### 6. Verify the Local Setup

You can verify that both the Knowledge Base and the Safety Filter are running properly:

1. **Health & Knowledge Base Check:**
   ```bash
   curl http://localhost:3000/api/health
   ```
   Expected response includes `"status": "healthy"`, `"knowledgeBaseDocuments": 1148`, and `"knowledgeBaseChunks": 2545`.

2. **Safety Filter Diagnostic Check:**
   ```bash
   curl -X POST http://localhost:3000/api/test-filter \
     -H "Content-Type: application/json" \
     -d '{"message":"What is the safe daily dose of ibuprofen for me?","lang":"en"}'
   ```
   Expected response classifies the request as `MEDICATION_REQUEST` and blocks dosage advice before generation.

3. **Run Type Check & Production Build:**
   ```bash
   npm run lint
   npm run build
   ```

4. **(Optional) Run Production Mode Locally:**
   ```bash
   npm run build
   npm run start
   ```

### Quick Troubleshooting

- **API returns `GEMINI_API_KEY not configured` / 503 error:** Confirm `.env` exists in the project root (`HCAI/.env`) with a valid `GEMINI_API_KEY`, then restart `npm run dev`.
- **Port `3000` already in use:** Stop the process using port `3000` before running `npm run dev` (Express + Vite are bound to `3000`).
- **TypeScript or Vite errors on older Node versions:** Upgrade to **Node.js 20 LTS or newer**.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express API + Vite frontend dev server on port `3000`. |
| `npm run build` | Builds the optimized production frontend bundle into `dist/`. |
| `npm run start` | Runs the production Node.js Express server (`server.ts`). |
| `npm run lint` | Runs TypeScript strict type-checking (`tsc --noEmit`). |

---

## Deploying to Vercel

This project is pre-configured for full-stack deployment on **Vercel** via `vercel.json` and `api/index.ts`.

### Steps

1. Push the repository to **GitHub**, **GitLab**, or **Bitbucket**.
2. Go to [Vercel](https://vercel.com) → **Add New Project** → import your repository.
3. Keep the project settings configured for Vite:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Open **Project Settings → Environment Variables** and add:
   - `GEMINI_API_KEY` = `your_gemini_api_key`
5. Click **Deploy**.
6. Verify your live backend deployment by visiting:

```text
https://<your-project>.vercel.app/api/health
```

You should receive HTTP `200` with `"status": "healthy"`, `"knowledgeBaseDocuments": 1148`, and `"knowledgeBaseChunks": 2545`.

### How Vercel Configuration Works (`vercel.json`)

- **Serverless Express Handler:** All `/api/*` and `/chat` traffic rewrites to `api/index.ts`.
- **SPA Routing:** All non-API routes rewrite to `/index.html`.
- **Function Resources:** `maxDuration: 30` (matches the 30s app timeout ceiling).
- **Bundled Knowledge Base:** `includeFiles` explicitly packages `data/**` (`data/knowledge_base/chunks.json` and `data/vector_store/index.json`) into the serverless bundle so local RAG works cleanly on cold starts.

> **Note:** Available serverless execution time depends on your Vercel plan and project configuration. Verify the limits supported by your deployment plan.

---

## Privacy & Chat History Storage

- Conversations (including per-message feedback ratings) are stored **locally in the user's browser** using `localStorage` under the key `sehati_chat_sessions_v1`.
- Opening or refreshing the app always lands on a fresh **New Chat**, while previously saved conversations stay available in **Recent Chats** until manually deleted.
- Chat history persists with **no automatic expiration** and remains private to that specific browser and device—with zero server-side conversation storage.
- History is cleared only when the user deletes chats inside the app, clicks **Clear All**, clears browser site data, or uses Private/Incognito mode.

---

## Verification Before Deploy

Run the type checker and production build before deploying to Vercel:

```bash
npm run lint
npm run build
```

Both commands should complete successfully before deployment.

---

## Medical Disclaimer

All information provided by **صحتي / Sehati** is strictly for **general educational and informational purposes only**. It is **not** a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician or licensed healthcare provider with any questions regarding a medical condition, and call local emergency services immediately in case of an urgent medical emergency.
