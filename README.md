# Dala Rhetoric — Kazakh Biys' Oratory & AREL English Debate Platform

**Research Topic:** *The Effectiveness of AI Trainer Technologies in Teaching Kazakh Biys' Oratory Art through Modern English Debate (AREL Model)*

## Project Structure

- `index.html` — Main semantic application shell and navigation across all 7 views.
- `css/styles.css` — Design tokens (deep navy, warm ivory, subtle gold accents), responsive grids, and Kazakh geometric ornament strip.
- `css/components.css` — Cards, Biys' Court simulation panels, AREL Academy comparisons, AI Trainer report meters, quizzes, and modals.
- `js/storage.js` — Browser `localStorage` persistence for XP, mastery ranks, completed court cases, quiz scores, and achievements.
- `js/data.js` — Educational content: History of Kazakh Biys, *Adat*, *Zheti Zhargy*, profiles of Tole Bi, Kazybek Bi, and Aiteke Bi, 4 dispute scenarios, AREL lessons, and 5 interactive quiz/challenge sets.
- `js/trainer-engine.js` — Transparent local rule-based & heuristic NLP evaluation engine scoring Assertion, Reasoning, Evidence, Link, clarity, grammar, and academic vocabulary without an external AI API.
- `js/ui-sections.js` — Interactive views for Home, History of Biys, The Biys' Court, AREL Debate Academy, and About the Research.
- `js/ui-trainer.js` — AI Debate Trainer workspace and live feedback panel.
- `js/ui-quizzes.js` — Interactive quizzes, vocabulary exercises, argument builders, and Final Debate Challenge.
- `js/app.js` — Hash-based SPA router, progress modal, and mobile navigation.

## Running Locally

Because the application uses standard HTML, CSS, and classic `<script defer>` files with zero external build dependencies, you can open `index.html` directly in any modern browser or serve the folder with any static HTTP server.
