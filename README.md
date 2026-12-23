# Mati City Medical Clinic — website concept

> **Design demo — not a real clinic.** The clinic, doctors, ratings, address, and contact details are fictional.

A minimal, responsive single-page website concept for a medical clinic: services, doctors, a front-end-only booking form, accepted HMOs, FAQ, and location. Designed as a portfolio piece by Camille B. Atibagos.

**Live URL format:** `https://<username>.github.io/mati-city-clinic-demo/`

## Built with

- Next.js 14 (App Router, static export) and TypeScript
- Tailwind CSS
- lucide-react icons

There is no server, database, or tracking. The booking form validates in the browser and never sends or stores anything.

## Run locally

Requires Node 20 or later.

```bash
npm install
npm run dev
```

Open <http://localhost:3000/mati-city-clinic-demo/> (the path is required because of `basePath`).

`npm run build` creates the static site in `out/`.

## Deploy to GitHub Pages

1. Create a GitHub repository named `mati-city-clinic-demo` and push this project to `main`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run **Deploy to GitHub Pages** from the **Actions** tab.

If the repository has a different name, change `basePath` in `next.config.js` to match it.

## Where to edit

- `lib/site.ts`: clinic details, navigation, doctors, services, HMOs
- `components/`: one file per page section
- `tailwind.config.ts`: colors, fonts, radii, shadows

## Photo credits

Photos are from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license). The people pictured are not affiliated with this project.

| File in `public/images` | Unsplash image ID |
| --- | --- |
| `hero-doctor.jpg` | `photo-1559839734-2b71ea197ec2` |
| `clinic-reception.jpg` | `photo-1519494026892-80bbd2d6fd0d` |
| `dr-maria-santos.jpg` | `photo-1614608682850-e0d6ed316d47` |
| `dr-daniel-reyes.jpg` | `photo-1612349317150-e413f6a5b16d` |
| `dr-marco-villanueva.jpg` | `photo-1622902046580-2b47f47f5471` |
