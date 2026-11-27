# 40 Years of Grace — The Legacy Experience

A React + Vite + Tailwind CSS v4 birthday experience for Reverend Cherish Ayo.

## Run locally

```bash
yarn install
yarn dev
```

Build for production:

```bash
yarn build
yarn preview
```

## Project structure

```text
src/
├── components/
│   ├── layout/       # Navbar, Footer, MusicPlayer
│   ├── sections/     # Individual page sections
│   ├── ui/           # FeatureCard, Modal, Toast
│   └── WelcomeScreen.jsx
├── data/             # Story chapter content
├── App.jsx           # Shared state and page composition
├── main.jsx          # React entry point only
├── index.css         # Tailwind v4 imports, theme and base styles
└── styles.css        # Existing editorial styles for the original sections
```

## Replace images and audio

Replace the files in `public/images/` with your own photographs, keeping the same filenames:

- `hero.jpg`
- `story-01.jpg`
- `story-02.jpg`
- `story-03.jpg`
- `couple-01.jpg`
- `couple-02.jpg`
- `couple-hero.jpg`

Add your licensed worship audio as `public/audio/worship.mp3`.

## Important before launch

The RSVP, birthday-wish, prayer, voice-recording and gift forms are still frontend demonstrations. They do not save or transmit submissions, record audio, or process payments yet. Connect the backend, secure upload and Paystack server-side integration before publishing those features as live.

The navbar is transparent and overlays the hero image. The mobile navigation opens on a dark translucent panel for readability.
