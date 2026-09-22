# CineScope — Progress & Architecture Summary

## 1. Project Overview & Deliverables
CineScope is a production-quality, Netflix-inspired dark UI web frontend built for evaluating movie acquisition decisions using Machine Learning models, TMDB metadata, and YouTube engagement metrics.

### Key Stack Choices:
- **Framework**: Next.js 14+ (App Router) & TypeScript
- **Styling**: Tailwind CSS with custom dark tokens (`#09090e` charcoal with electric cyan `#00e5ff` accents)
- **Animations**: Framer Motion for hero transitions, card hovers, and page renders
- **Data Visualization**: Recharts for radial score gauges, pre/post timelines, sentiment donut, feature importance bars, and confusion matrices
- **State Management**: Zustand for active movie selections and scenario parameters
- **API Client**: Axios/Fetch typed client in `/lib/api.ts` & `/lib/types.ts` with automatic fallback to rich mock data

---

## 2. Pages Implemented (1–7)

1. **` / ` (Home Dashboard)**
   - Rotating hero backdrop with smooth motion transitions & gradient overlays.
   - Stat strip tracking analyzed titles, genres, average streaming fit score, and live trending status.
   - Horizontal scroll carousel for live trending movies.

2. **` /analyze ` (Acquisition Analyzer)**
   - Live TMDB Search Box auto-populating title, poster, director, budget, runtime, and release date.
   - Pre-Release vs Post-Release Mode Toggle (revealing opening weekend collections, critic/audience ratings, review counts).
   - "Pull Live Data" button fetching live YouTube trailer views, search interest index, and social mention counts with timestamp badges.
   - Form submission triggering predictions and navigating to `/result/[id]`.

3. **` /result/[id] ` (Prediction Result Dashboard)**
   - 4 animated score radial gauges (Audience Interest, Commercial Potential, Streaming Fit, Acquisition Risk) with count-up animations.
   - Positive acquisition signals and risk factor staggered chip lists.
   - Plain-language executive explanation summary.
   - Pre-Release vs Post-Release comparison mini-timeline chart.
   - Explicit disclaimer banner ("Model estimate for demonstration purposes only — not an actual Netflix acquisition decision or affiliated with Netflix.").

4. **` /similar/[id] ` (Similar Movies Benchmark)**
   - Horizontal carousel & grid of benchmark titles with similarity % tags.
   - Expandable "Why It's Similar" breakdown highlighting shared genre tags, plot keywords, and cast overlap.

5. **` /sentiment/[id] ` (Audience Sentiment Analysis)**
   - Sentiment distribution Donut chart (Positive / Neutral / Negative split).
   - NLP aspect-level sentiment breakdown chips (Story, Action, Pacing, Cinematography).
   - Categorized review snippets with verified author & source badges.

6. **` /scenario/[id] ` (Interactive What-If Scenario Simulator)**
   - Sliders for Rights Licensing Cost, Budget, Expected Audience Interest, Opening Weekend, Rating, and Search Interest.
   - Debounced live recalculation calling `POST /scenario` or local simulation model updating Risk level and Expected Value (ROI %).
   - Microcopy clear attribution: "Model assumption, not an actual Netflix threshold".

7. **` /insights ` (Model Insights & Explainability)**
   - Feature Importance horizontal bar chart.
   - SHAP summary feature impact cards (+ / - %).
   - Classifier performance metrics table (Accuracy, Precision, Recall, F1-Score, ROC-AUC).
   - Confusion Matrix heatmap.

---

## 3. Environment & Secrets Configuration

Create a `.env.local` file (excluded from git via `.gitignore`) containing:

```env
TMDB_API_KEY=
YOUTUBE_API_KEY=AIzaSyC8qe4eb12JN4T3G93BbpiYGEUPuMHfZO8
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_FORCE_MOCK=false
```

---

## 4. API Client & Fallback Mechanics (`/lib/api.ts`)

- **FastAPI Connected**: When `NEXT_PUBLIC_API_BASE_URL` is live, `api.ts` makes standard HTTP calls to `GET /live/trending`, `GET /movies/search`, `GET /live/refresh/{query}`, `POST /predict/pre`, `POST /predict/post`, `GET /similar/{id}`, `GET /sentiment/{id}`, `POST /scenario`, and `GET /insights`.
- **Offline / Standalone Fallback**: If the FastAPI backend is offline or unconfigured, `api.ts` catches network errors silently and returns matching typed datasets from `/lib/mockData.ts` labeled with `Demo Data` or `Model Estimate (Demo)` badges.

---

## 5. How to Run Locally

```bash
# Install dependencies
npm install

# Start Next.js Development Server
npm run dev

# Open in Browser
http://localhost:3000
```
