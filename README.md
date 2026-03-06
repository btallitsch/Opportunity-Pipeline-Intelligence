# Opportunity & Pipeline Intelligence

A focused tool for salespeople and founders to score, rank, and act on their best opportunities.

---

## Features

- **Scoring Engine** — Each opportunity is scored (0–100) across four weighted dimensions
- **Auto-ranking** — Opportunities sorted by score so you focus on what matters
- **Follow-up Intelligence** — Overdue alerts, snooze controls, and a dedicated reminders view
- **KPI Dashboard** — Pipeline value, avg score, type breakdown, score distribution

---

## Scoring Formula

| Dimension         | Weight | Notes                        |
|-------------------|--------|------------------------------|
| Revenue Potential | 35%    | 1–10 slider                  |
| Probability       | 30%    | 1–10 slider                  |
| Strategic Value   | 20%    | 1–10 slider                  |
| Effort Required   | 15%    | Inverted — lower effort wins |

Score = weighted average × 10, rounded to integer.

---

## Project Structure

```
src/
├── App.jsx                        # Root component, tab routing, modal state
├── main.jsx                       # React entry point
├── index.css                      # Global styles, CSS variables, animations
│
├── components/
│   ├── Header.jsx                 # Nav bar, tab switcher, CTA button
│   ├── OpportunityCard.jsx        # Single opportunity row + expand detail
│   ├── OpportunityList.jsx        # Pipeline tab — filters, sort, ranked list
│   ├── OpportunityForm.jsx        # Add/edit modal with live score preview
│   ├── FollowUpReminders.jsx      # Follow-Ups tab — overdue, this week, upcoming
│   ├── KPIDashboard.jsx           # KPIs tab — stats, charts, top 3
│   └── ScoreBar.jsx               # Animated score bar (shared sub-component)
│
├── hooks/
│   └── useOpportunities.js        # Central state, localStorage persistence, CRUD
│
├── utils/
│   └── scoring.js                 # calculateScore, scoreTier, rankOpportunities, computeKPIs
│
└── data/
    └── sampleData.js              # Seed data for first-run experience
```

---

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

---

## Tech Stack

- **React 18** + Vite
- **Tailwind CSS** (utility classes)
- **lucide-react** (icons)
- **localStorage** for persistence (no backend required)

---

## Extending

- **Add a new type**: Update `TYPES` array in `OpportunityForm.jsx` and `TYPE_COLORS` in `OpportunityCard.jsx`
- **Change scoring weights**: Edit `SCORE_WEIGHTS` in `utils/scoring.js`
- **Add a backend**: Replace `useOpportunities.js` localStorage calls with API fetch calls
