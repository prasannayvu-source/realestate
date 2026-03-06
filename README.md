# Suvarna Bhoomi Developers — Website

> Professional static website for **Suvarna Bhoomi Developers Pvt Ltd**, a real estate development company based in Tirupati, Andhra Pradesh, India.

## Tech Stack

- **HTML5** — Semantic markup
- **Tailwind CSS** (CDN) — Utility-first styling
- **Vanilla CSS** — Custom components & animations
- **Vanilla JavaScript** — Interactivity
- **Vercel** — Deployment target

## Project Structure

```
Suvarna/
├── index.html                 # Home page
├── about.html                 # About Us page
├── projects.html              # Projects page
├── contact.html               # Contact Us page
├── vercel.json                # Vercel deployment config
├── package.json               # Project metadata & dev scripts
├── README.md                  # This file
│
└── assets/
    ├── css/
    │   ├── global.css         # Global styles, utilities, animations
    │   ├── home.css           # Home page specific styles
    │   ├── about.css          # About page specific styles
    │   ├── projects.css       # Projects page specific styles
    │   └── contact.css        # Contact page specific styles
    │
    ├── js/
    │   ├── tailwind.config.js # Shared Tailwind configuration
    │   ├── main.js            # Global JS (nav, scroll, reveal)
    │   ├── home.js            # Home page JS (hero, counters)
    │   ├── projects.js        # Projects page JS (filters)
    │   └── contact.js         # Contact page JS (form, FAQ)
    │
    └── images/
        └── README.md          # Image assets placeholder
```

## Local Development

```bash
npx serve . -l 3000
```

Then open [http://localhost:3000](http://localhost:3000)

## Deployment

Push to GitHub and connect the repo to [Vercel](https://vercel.com). The `vercel.json` handles routing and caching automatically.

## License

Private — All rights reserved © 2025 Suvarna Bhoomi Developers Pvt Ltd.
