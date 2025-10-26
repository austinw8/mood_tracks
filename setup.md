# 🎵 MoodTracks — Song Mood Analyzer

**Tagline:** Discover how your favorite artist’s sound and lyrical mood evolve over time.

---

## 🧠 Concept Overview

**Goal:**  
Build a web app that visualizes the emotional and acoustic evolution of an artist’s music using data from the Spotify Web API.

**Summary:**  
Users can search for any artist, browse their albums and tracks, and view visual charts showing how metrics like **energy**, **danceability**, and **valence** (happiness) change across their discography.

**Purpose:**  
This project demonstrates:
- Integration with **Spotify’s API**
- **Next.js** full-stack capabilities (React + API routes)
- **OAuth authentication**
- **Data visualization** using Chart.js or Recharts
- Asynchronous data fetching with React Query
- Optional persistence with Firebase
- Deployment-ready on Vercel or Docker/GCP

---

## 🧩 Tech Stack

| Layer | Technology | Purpose |
|-------|-------------|----------|
| Frontend | Next.js (TypeScript) | UI, routing, server-side rendering |
| Styling | Tailwind CSS / shadcn | Modern responsive styling |
| API Integration | Spotify Web API | Artist, album, and track data |
| Authentication | Spotify OAuth via NextAuth.js | Secure login + access tokens |
| Visualization | Chart.js or Recharts | Render mood trends over time |
| State Management | React Query or Zustand | Async data fetching and caching |
| Database (optional) | Firebase Firestore | Save favorites, history |
| Deployment | Vercel / Docker + GCP | Hosting and CI/CD |

---

## 🧭 Core Features

### MVP

1. **Artist Search**
   - Search bar for artist names.
   - Fetch matching results from the Spotify API.
   - Display artist cards with image and “Analyze” button.

2. **Discography Viewer**
   - List all albums in chronological order.
   - Expand each album to view its tracks.

3. **Mood Visualization**
   - Fetch and display Spotify `audio_features` data:
     - `energy`, `valence`, `danceability`, `tempo`
   - Display data as line or bar charts.

4. **Song Details Modal**
   - On click, show a modal with:
     - Audio preview (30s)
     - Acoustic and emotional stats

---

### Optional / Advanced Features

- Compare multiple artists side-by-side
- Lyrics sentiment analysis via Genius API + NLP
- Save favorite artists (Firebase Auth + Firestore)
- Dark mode toggle
- Export chart as image or PDF

---

## 🏗️ Architecture Overview

```text
                        ┌────────────────────┐
                        │    Next.js (UI)    │
                        │  Pages & Components│
                        └─────────┬──────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │     API Routes (/api)     │
                    │   (Server-side in Next)   │
                    └─────────────┬─────────────┘
                                  │
                      ┌───────────┴───────────┐
                      │     Spotify API       │
                      │  (OAuth + REST fetch) │
                      └───────────┬───────────┘
                                  │
                ┌─────────────────┴───────────────────┐
                │  Audio Features, Artist, Album Data  │
                └─────────────────┬───────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │   Chart.js / Recharts     │
                    │  (Client-side rendering)  │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │  Firebase / Firestore     │
                    │ (User data, favorites)    │
                    └───────────────────────────┘
