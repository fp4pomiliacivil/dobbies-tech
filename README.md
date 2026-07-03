# Dobbie's Tech LLC

Standalone marketing site for **Dobbie's Tech LLC** — a web design and website management company founded by Frankie Pomilia and Treyton Scott.

This project is **not** related to the DJ Pomilia Family Memorial Fund or any other foundation site.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
```

Output is in `dist/`.

## Deploy to dobbiestech.com (Netlify)

**Account:** Frankie Pomilia · `fp4@pomiliacivil.com` · Pomilia Civil Team

| | |
|---|---|
| **Live site** | https://dobbiestech.com |
| **Netlify admin** | https://app.netlify.com/projects/dobbies-tech |
| **Site ID** | `26ce1faf-97ed-4626-aaf4-a19a8a5d5004` |
| **GitHub repo** | https://github.com/fp4pomiliacivil/dobbies-tech |

### Deploy from your machine

```bash
npm run deploy
```

Requires `netlify login` once. The project is already linked to the `dobbies-tech` site.

### Auto-deploy on push (GitHub Actions)

Add these secrets at **GitHub → Settings → Secrets → Actions**:

| Secret | Value |
|---|---|
| `NETLIFY_SITE_ID` | `26ce1faf-97ed-4626-aaf4-a19a8a5d5004` |
| `NETLIFY_AUTH_TOKEN` | Create at [Netlify → User settings → Applications](https://app.netlify.com/user/applications#personal-access-tokens) |

Every push to `main` then deploys automatically.

### DNS (GoDaddy)

Domain `dobbiestech.com` should point to Netlify (already configured if the live site loads). In GoDaddy DNS, use Netlify's nameservers or A/CNAME records from the Netlify domain settings page.

## Payments (Stripe)

The `/pay` page and the pricing cards embed Stripe's hosted **Buy Button** widget — no backend or
API keys needed in this repo. The button IDs live in `src/components/StripeBuyButton.tsx`
(`BUY_BUTTON_IDS`). Both `launch` ($750 one-time) and `management` ($75/month) currently point at
the same button ID; update `BUY_BUTTON_IDS.management` in that file once a separate Buy Button is
created in the Stripe Dashboard for the monthly subscription.
