# Xgo 3D Exercise Guide v1000.0

Original exercise-guide app with an animated 3D-style figure for six bodyweight exercises — squat, push-up, plank, lunge, glute bridge and calf raise. Each exercise has steps, muscles worked, form cues, common mistakes and easier/harder options. Includes a reps/sets planner, workout builder, workout and rest timers, and a workout log saved in localStorage on this device/browser, with .txt/JSON export.

## How to use — step by step
1. Open `index.html` (preview link first — nothing goes live until moelzy approves).
2. In Guide, pick an exercise and watch the animated figure. Rotate between **Front view** and **Side view**, play/pause, change speed, or drag the scrub bar to study one position. Read the steps, form cues and common mistakes.
3. In Plan, choose a level (Beginner / Steady / Strong) and sessions per week for a suggested sets × reps table, then tick exercises in the workout builder, reorder them, copy or export the workout as .txt.
4. In Timer, run the count-up workout timer and the count-down rest timer (30s/60s/90s/2 min presets or custom seconds, with a beep at zero if the browser allows audio).
5. In Log, record date, exercise, sets, reps/seconds, minutes and effort. Export .txt or JSON backups, import a JSON backup, or delete entries.

## Honest limits
- **General fitness education only.** This app is not medical advice, not physiotherapy advice and not a personal training program. It does not diagnose, treat or rehabilitate any condition.
- **Stop if pain:** muscle effort is normal; sharp, joint or worsening pain is a stop signal. See a doctor or physiotherapist for pain, injury, dizziness or chest discomfort, or before starting if you have a health condition or are returning after a break. Warm up gently and use a pain-free range.
- The "3D-style" figure is an illustrative animated diagram drawn in the page with shading and perspective cues. It is **not** a real 3D body scan, **not** motion capture, and it cannot see or correct your form. Bodies differ — use a comfortable range, not an exact copy.
- Sets, reps and rest suggestions are general starting points, not a prescription. Progress gradually and choose the easier option whenever form breaks down.
- No cloud by this app: no account, no tracking, no network calls in the page. Your workout and log stay in localStorage on this device/browser; clearing browser/site data can delete them, so export a backup.
- Single-file app, phone-first, left scrolling spacey 3D nebula icon rail, dark terminal style. Works offline once loaded.
- Preview before going live: moelzy checks the local `index.html` preview first; nothing is published, pushed to GitHub or offered by subscription until he approves.

## Price
Subscription A$20/month. By Joel Garland / Xgo.

## Permission to code
Ask first: open an issue, pull request only, at least one approval from moelzy, moelzy merges himself. All Rights Reserved.

## Tests
Run `node test.js` (structural checks plus pure-logic checks extracted between the LOGIC markers).

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, embedded as favicon and watermark, spacey 3D icon buttons, smaller clearer font (15.5px, 15px on phone).
- Labelled SVG picture diagram in About, "How it works — picture guide": Pick exercise → Watch figure → Plan sets → Log it, with an honest caption that the figure is an illustrative diagram, not a body scan or motion capture.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — subscription only purchase. Software package + app included; cancel any time with Stripe or PayPal once live.
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

