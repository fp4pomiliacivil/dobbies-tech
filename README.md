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

## Deploy to dobbiestech.com

Production domain: **https://dobbiestech.com**

1. Run `npm run build` — output is in `dist/`.
2. In your GoDaddy account, open **Website** or **Hosting** for `dobbiestech.com`.
3. Upload the contents of `dist/` to your web root (or point hosting at a deploy service such as Netlify and set DNS in GoDaddy to that host).

Do not commit account passwords or credentials to this repository.
