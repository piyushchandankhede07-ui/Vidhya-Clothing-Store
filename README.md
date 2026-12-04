# Vidhya Clothing Store

Modern Next.js App Router storefront foundation for **Vidhya Clothing Store** — an ethnic and festive boutique specializing in handloom sarees, bridal lehengas, bespoke tailoring, and personal trousseau styling.

> **Migration Note (Phase 1):** The original static HTML/CSS/JS implementation (`index.html`, `style.css`, `script.js`, `404.html`, `privacy-policy.html`, `terms-and-conditions.html`, `netlify.toml`, `robots.txt`, `sitemap.xml`, `DEPLOYMENT_GUIDE.md`) is preserved intact at the repository root while the scalable Next.js architecture is built under `src/` and `public/`.

---

## Technology Stack

- **Framework:** Next.js (App Router)
- **UI Library:** React
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Code Quality:** ESLint (`eslint-config-next` with Core Web Vitals & TypeScript rules)
- **Runtime:** Node.js
- **Hosting & CI/CD:** GitHub & Vercel

---

## Project Architecture

```text
src/
├── app/
│   ├── error.tsx          # Route-level client error boundary
│   ├── globals.css        # Tailwind CSS v4 setup & design tokens
│   ├── layout.tsx         # Root layout, fonts, global SEO metadata, Header & Footer
│   ├── not-found.tsx      # Branded 404 page
│   └── page.tsx           # Storefront landing foundation
├── components/
│   ├── layout/            # Header, Footer, MainNav
│   └── ui/                # Reusable UI primitives (Button, BrandLogo, Container)
├── config/                # Typed environment, site metadata, and navigation config
├── hooks/                 # Custom React hooks (e.g., useScrolled)
├── lib/                   # Shared utilities and metadata builders
└── types/                 # Shared TypeScript interfaces
public/
├── icons/                 # Brand SVG marks and icons
└── images/                # Product and editorial imagery
```

---

## Installation & Local Setup

### Prerequisites

- Node.js 20+ (LTS or current)
- npm 10+

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and update values as needed:

```bash
cp .env.example .env.local
```

Available public environment variables:

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata & SEO | `http://localhost:3000` |
| `NEXT_PUBLIC_STORE_NAME` | Boutique display name | `Vidhya Clothing Store` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public enquiry email address | `""` |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public display phone number | `""` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp digits-only number | `""` |

---

## Development Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server at `http://localhost:3000` |
| `npm run build` | Build the optimized production bundle |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the Next.js codebase |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

---

## Deployment Preparation (GitHub & Vercel)

1. Push the repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Keep the framework preset as **Next.js** and root directory as `.`.
4. Add environment variables from `.env.example` in **Vercel Project Settings > Environment Variables** (setting `NEXT_PUBLIC_SITE_URL` to your production domain).
5. Deploy and verify:
   - `/` renders cleanly with SEO metadata
   - Unknown routes (e.g. `/missing-page`) render the custom `not-found.tsx` page
   - `npm run lint`, `npm run typecheck`, and `npm run build` pass in CI before merging.
