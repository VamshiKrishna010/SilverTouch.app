# SilverTouch

SilverTouch is a senior-friendly phone app prototype for AGNG/IS 361. It is a React web app that simulates a simple smartphone interface for emergency help, medication reminders, family contact, phone calls, and accessibility settings.

## Features

- Mobile-first phone frame for browser demos.
- Large text, high-contrast colors, and large tap targets.
- Home dashboard with Emergency, Medications, Family, and Call actions.
- Emergency confirmation modal with mock call behavior.
- Medication cards with working taken/not-taken state.
- Family contact cards with mock call and message actions.
- Number pad with recently dialed contacts.
- Settings for text size, high contrast, voice readouts, vibration, and help.

## Run Locally

```bash
npm install
npm run dev
```

Open the local Vite URL, usually `http://localhost:5173`.

## Demo Setup

1. Run `npm run dev`.
2. Open the app in Chrome.
3. Press F12 and enable the mobile device toolbar.
4. Select an iPhone-sized viewport.
5. Visit each route: `/welcome`, `/`, `/emergency`, `/medications`, `/family`, `/call`, and `/settings`.

## Screenshots

Screenshots are stored in `screenshots/` after capture. They are intended for the class paper and presentation slides.
