<p align="center">
  <img src="docs/images/banner.svg" alt="Lumora Health" width="100%" />
</p>

<h1 align="center">Lumora Health Client</h1>

<p align="center">
  The web app for Lumora Health: find a doctor, book a visit, and manage appointments as a patient, doctor or admin.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Better Auth" src="https://img.shields.io/badge/Auth-Better%20Auth-5B21B6" />
  <img alt="Tests" src="https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white" />
</p>

<p align="center">
  <a href="https://github.com/lamiakajal/lumora-health-server">API repository</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#deployment">Deployment</a>
</p>

<p align="center">
  <img src="docs/screenshots/home-tour.gif" alt="A tour of the Lumora Health home page" width="85%" />
</p>

---

## Overview

Lumora Health is a multi-specialty clinic website. Visitors browse specialties and doctors, patients
book and manage visits, doctors run their schedule, and administrators watch bookings and revenue.

The project is two repositories:

| Repository                                                                   | Role                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **`lumora-health-client`** (this one)                                        | The Next.js web app: pages, forms and everything you see.                |
| [`lumora-health-server`](https://github.com/lamiakajal/lumora-health-server) | The Express API: sign-in, bookings, availability, email and admin tools. |

This app keeps no database access. Server-rendered pages ask the API for data, passing the visitor's
cookies along, and browser requests to `/api` are forwarded to the API by Next.js. To the browser it
is all one site, so cookies stay first-party and no CORS setup is needed.

```mermaid
flowchart LR
  Browser["Browser"] --> Web["Next.js web app"]
  Web -->|"/api/* rewrite"| API["Express API"]
  Web -->|"server components, with the visitor's cookies"| API
  API --> DB[("MongoDB")]
```

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home.png" alt="Home page" /></td>
    <td width="50%"><img src="docs/screenshots/doctors.png" alt="Find a doctor" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/services.png" alt="Specialties" /></td>
    <td width="50%"><img src="docs/screenshots/pricing.png" alt="Pricing" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/login.png" alt="Sign in" /></td>
    <td width="50%" align="center"><img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="45%" /></td>
  </tr>
</table>

## Features

- **Find a doctor.** Search and filter 34 doctors by name, specialty, language and video visits.
  36 specialty pages with their own details.
- **Book online.** Pick a doctor, a day and a time shown in the doctor's own time zone, in person
  or by video. Slots are rechecked by the API, so a time cannot be taken twice.
- **Patient portal.** See upcoming and past visits, reschedule or cancel.
- **Doctor dashboard.** Confirm visits, mark them completed, and edit weekly hours, breaks and time off.
- **Admin dashboard.** Totals by status, a weekly revenue chart, a searchable bookings table and
  doctor management.
- **Responsive and accessible.** Works from phones to wide screens, keyboard friendly, light and
  dark themes, and animation that respects the "reduce motion" setting.
- **Built to be found.** Per-page metadata, canonical links, structured data, a sitemap and robots rules.
- **Secure by default.** Content Security Policy and standard protection headers.

### Pages

| Route                                                                  | Who       | What                                               |
| ---------------------------------------------------------------------- | --------- | -------------------------------------------------- |
| `/`                                                                    | everyone  | Home: search, specialties, doctors, pricing, FAQs. |
| `/services`, `/services/[slug]`                                        | everyone  | Specialties and their details.                     |
| `/doctors`, `/doctors/[slug]`                                          | everyone  | Doctor search and profiles.                        |
| `/book`                                                                | signed in | Book or reschedule a visit.                        |
| `/portal`                                                              | patient   | The patient's appointments.                        |
| `/dashboard`                                                           | doctor    | The doctor's schedule and hours.                   |
| `/admin`                                                               | admin     | Overview and management.                           |
| `/login`, `/register`                                                  | everyone  | Sign in and create an account.                     |
| `/about`, `/pricing`, `/insurance`, `/faq`, `/locations`, `/contact`   | everyone  | Information pages.                                 |
| `/privacy`, `/terms`, `/notice-of-privacy-practices`, `/accessibility` | everyone  | Policy pages.                                      |

Pages for roles a visitor does not have show a 404, so staff areas are not advertised.

## Tech stack

| Area       | Tools                                                                      |
| ---------- | -------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Partial Prerendering), React 19                    |
| Language   | TypeScript                                                                 |
| Styling    | Tailwind CSS 4, `next-themes`, `motion` for animation, `sonner` for toasts |
| Auth       | Better Auth client; sessions are read from the API                         |
| Validation | Zod, shared by the forms                                                   |
| Tests      | Vitest                                                                     |
| Hosting    | Vercel                                                                     |

## Getting started

You need Node.js 22 or newer. Start the [API](https://github.com/lamiakajal/lumora-health-server)
first (see its setup guide), then:

```bash
git clone https://github.com/lamiakajal/lumora-health-client.git
cd lumora-health-client
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. The pages that only show content work even without the API; booking,
sign-in and the dashboards need it running on `API_URL`.

### Environment variables

| Variable               | Purpose                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `API_URL`              | Address of the API server. Used for the `/api` forwarding and for server-side data. Defaults to `http://localhost:4000`.                            |
| `NEXT_PUBLIC_SITE_URL` | Public address of this app, used for canonical links, the sitemap and social previews. On Vercel it falls back to the project's production address. |

### Scripts

| Command                              | What it does                        |
| ------------------------------------ | ----------------------------------- |
| `npm run dev`                        | Start the development server.       |
| `npm run build`                      | Create a production build.          |
| `npm start`                          | Run the production build.           |
| `npm test`                           | Run the unit tests.                 |
| `npm run lint` / `npm run typecheck` | ESLint and the TypeScript compiler. |
| `npm run format`                     | Format the code with Prettier.      |

## Project structure

```
src/
├─ app/                Routes: home, services, doctors, book, portal, dashboard, admin, auth, info and policy pages
├─ components/         Interface pieces, grouped by feature (ui, layout, home, booking, portal, dashboard, admin, auth, seo)
├─ data/               Static content: specialties, doctors, FAQs, pricing, policy text
├─ hooks/              Client hooks for availability and carousels
└─ lib/
   ├─ api/             Server-side API client and response types
   ├─ auth/            Auth client, session helpers and roles
   ├─ booking/         Time zone, slot and policy helpers used by the booking screens
   ├─ admin/           Booking filters and revenue grouping for the admin dashboard
   ├─ security/        Content Security Policy and security headers
   ├─ seo/             Structured data and the list of public routes
   └─ validation/      Zod schemas for the forms
site.config.ts        Brand, contact details and developer credit
```

`lib/booking` and `lib/validation` mirror code in the API repository so forms can check input
before it is sent. The API always checks again, and is the source of truth.

## Security

- **Headers.** A Content Security Policy limits scripts, styles, images and connections to this site,
  and blocks framing, plugins and base tag tricks. `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy` and HSTS are set too. The policy still allows inline
  scripts, which Next.js needs without per-request nonces.
- **No database access.** The browser and this server never touch the database or any secret.
  The API holds them.
- **Private pages.** Sign-in, portal, dashboard and admin pages are marked `noindex` and are
  disallowed in `robots.txt`.

## SEO

Each page has its own title, description and canonical link. The home page carries structured data
for the clinic, the website, its FAQ and the developer. `sitemap.xml` and `robots.txt` are generated
from the same list of public routes, and a test fails if any link on the site points at a page that
does not exist.

After deploying, add the site to Google Search Console and submit `/sitemap.xml`.

## Testing

```bash
npm test
```

The tests cover booking rules and time zones, validation, structured data, the sitemap and robots
rules, security headers, the API client, and link integrity across the whole site.

## Deployment

1. Deploy the [API](https://github.com/lamiakajal/lumora-health-server) to Vercel first.
2. Import this repository as a new Vercel project, for example `lumora-health-lamiakajal`.
3. Set `API_URL` to the API's address, then deploy.
4. On the API project, set `CLIENT_URL` and `BETTER_AUTH_URL` to this app's address.
5. Walk through the checklist in the API repository's
   [manual testing guide](https://github.com/lamiakajal/lumora-health-server/blob/main/docs/manual-testing.md).

## Notes

- Doctors, prices, addresses and contact details are sample content. Change them in `site.config.ts`
  and `src/data/`.
- The policy pages contain sample text and need a lawyer's review before real use.
- Doctors without a portrait show their initials. To add one, save a photo as
  `public/images/doctors/<doctor-slug>.webp` (or `.jpg`/`.png`); it is picked up automatically.
- The Contact page lists ways to reach the clinic and has no message form.

## Author

Designed and developed by **[Lamia Kajal](https://lamiakajal.com)** ·
[GitHub](https://github.com/lamiakajal) · [LinkedIn](https://www.linkedin.com/in/lamiakajal)

© 2026 Lamia Kajal. All rights reserved.
