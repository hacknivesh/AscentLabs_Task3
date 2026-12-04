# RAPID FIRE — Arcade Timed Quiz Arena (Level 1 - Task 3)

**Live Demo:** https://rapidfirel1t3.netlify.app/

## Overview
**RAPID FIRE** is a fast-paced, esports-styled timed trivia game built for the **Ascent Labs Web Development & Designing Internship**. Players choose between three themed decks (Cricket & IPL, Coding & CS Trivia, or Global Rapid Fire), race a 15-second countdown per question, chain streak multipliers, and compete against their saved personal high scores.

## Tech Stack
- **HTML5:** Multi-screen single-page architecture (Lobby, Live Match Arena, Results & Breakdown)
- **CSS3:** Perspective animated grid floor, neo-brutalist broadcast styling, SVG countdown ring, top sweeping laser progress bar, screen-shake feedback, and responsive layouts
- **Vanilla JavaScript:** State management, `setInterval` per-question countdown engine, Fisher-Yates shuffle algorithm, Web Audio API synthesized sound effects, HTML5 Canvas victory confetti, keyboard shortcuts (`1`–`4` & `Enter`), and `localStorage` high-score persistence

## Key Features Implemented
- **3 Selectable Quiz Arenas:** 36 structured multiple-choice questions stored in JavaScript arrays/objects (10 drawn per match)
- **Dual Visual Countdown Timer:** 15-second radial SVG ring + top laser bar with color-shift urgency alerts (Volt → Amber → Pulsing Red)
- **Live Score, Speed Bonus & Streak Engine:** Instant right/wrong highlighting, `+PTS` floating popups, and `🔥` streak multiplier badges
- **Level-Up Features:** True Fisher-Yates shuffling for both questions and options every playthrough, persistent `localStorage` high scores per category, and a full post-match Answer Review breakdown
- **Zero-Asset Sound Synth & Keyboard Support:** Synthesized audio feedback with mute toggle and full keyboard playability

## Reflection
- **What I built:** A high-energy timed quiz arena with three selectable themes, animated radial/laser timers, synthesized audio effects, shuffled questions, and persistent high scores.
- **What broke:** Initially, shuffling options while storing numeric answer indices caused the highlighted correct answer to point to the wrong button; resolved by comparing option strings against the stored answer text so both questions and choices shuffle safely.
- **What I would do differently:** Add a 50/50 lifeline power-up and a live multiplayer room mode backed by Firebase Realtime Database.
