# Vidhya Clothing Store — Production & Netlify Deployment Guide

## 1. Pre-Launch Client Content & Configuration Checklist

Before publishing live, replace every placeholder marked `[PLACEHOLDER: ...]` or `[...]` across the project:

### A. `script.js` (`STORE_CONFIG`)
1. `whatsappNumber`: Enter your WhatsApp Business number in international digits-only format (no `+`, spaces, or dashes), e.g. `'919876543210'`.
2. `contactEmail`: Enter your official store email address, e.g. `'hello@yourdomain.com'`.
3. `contactPhone`: Enter your formatted display phone number, e.g. `'+91 98765 43210'`.
4. `formProvider` & `formEndpoint`: Choose **one** form backend option below:
   - **Option 1 — Netlify Forms (recommended if hosting on Netlify):**
     Set `formProvider: 'netlify'`, leave `formEndpoint: ''`. Enable Form Detection in your Netlify dashboard under **Forms > Usage & configuration**.
   - **Option 2 — Formspree:**
     Create a form at https://formspree.io, copy your endpoint (`https://formspree.io/f/yourFormId`), set `formProvider: 'formspree'`, and set `formEndpoint: 'https://formspree.io/f/yourFormId'`.

### B. `index.html`
- Update `<link rel="canonical">`, `<meta property="og:url">`, and JSON-LD `"url"` with your live domain (e.g. `https://yourdomain.com/`).
- Uncomment `<meta property="og:image">` once you add a `1200x630` social share image and set `twitter:card` to `summary_large_image`.
- Complete the JSON-LD structured data block with your verified address, phone, email, and opening hours.
- Replace all bracketed store copy placeholders:
  - Heritage year (`Est. [20XX]`), hero caption, and optional hero photo (`<img>` with `alt`, `width`, `height`, `loading="eager"`).
  - Service price tiers, tailoring turnaround, and consultation notes.
  - About section founder quote, founder name, founding year/city, and three pillars.
  - Verified customer testimonials (replace `[Placeholder review: ...]`, names, and occasions).
  - Boutique street address and opening hours in `#contact`.

### C. Legal & SEO Files
- `privacy-policy.html`: Replace `[PLACEHOLDER: ...]` legal entity name, address, effective date, active form processor details, and data retention policy.
- `terms-and-conditions.html`: Replace `[PLACEHOLDER: ...]` legal entity name, effective date, pricing/tailoring/return terms, and governing law jurisdiction.
- `robots.txt` and `sitemap.xml`: Replace `https://www.vidhyaclothingstore.example/` with your live domain.

---

## 2. Deploying to Netlify

### Method A: Git-Based Continuous Deployment (Recommended)
1. Push your updated repository to GitHub, GitLab, or Bitbucket.
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site > Import an existing project**.
3. Connect your Git provider and select the `Vidhya-Clothing-Store` repository.
4. Confirm build settings (auto-read from `netlify.toml`):
   - **Build command:** *(leave blank)*
   - **Publish directory:** `.`
5. Click **Deploy site**.

### Method B: Manual Drag-and-Drop Deployment
1. Log in to [Netlify](https://app.netlify.com/).
2. Go to **Sites > Add new site > Deploy manually**.
3. Drag the project folder containing `index.html`, `style.css`, `script.js`, `privacy-policy.html`, `terms-and-conditions.html`, `404.html`, `netlify.toml`, `robots.txt`, and `sitemap.xml` into the upload area.

---

## 3. Connecting a Custom Domain on Netlify

1. In your Netlify site dashboard, open **Domain management > Add a domain**.
2. Enter your custom domain (e.g. `vidhyaclothingstore.com` or `www.vidhyaclothingstore.com`) and verify ownership.
3. Configure DNS using one of these two methods:
   - **Option A — Netlify DNS (easiest):**
     Point your domain registrar's nameservers to the 4 Netlify DNS nameservers shown in your Netlify dashboard.
   - **Option B — External DNS (keep your current registrar's DNS):**
     - For apex/root domain (`yourdomain.com`): add an `A` record pointing to Netlify's load balancer IP `75.2.60.5` (or an `ALIAS`/`ANAME` record if supported).
     - For `www` subdomain (`www.yourdomain.com`): add a `CNAME` record pointing to `<your-site-name>.netlify.app`.
4. Wait for DNS propagation (usually a few minutes up to 24 hours).
5. In **Domain management > HTTPS**, verify Netlify automatically provisions a **Let's Encrypt TLS/SSL certificate** and enable **Force HTTPS**.

---

## 4. Security & Post-Deploy Verification

- Never store private API keys or credentials in `script.js` or HTML files.
- `netlify.toml` enforces `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and a strict `Content-Security-Policy`.
- If you add Google Analytics, reCAPTCHA, or Cloudflare Turnstile later, update `Content-Security-Policy` in `netlify.toml` to allow only those trusted origins.
- After deployment, test:
  - Opening the live HTTPS URL on desktop and mobile
  - Submitting a real test enquiry via the contact form and confirming delivery in Formspree or Netlify Forms
  - Clicking the WhatsApp enquiry button and Email link
  - Visiting `/privacy-policy.html`, `/terms-and-conditions.html`, and an invalid URL to verify `/404.html`.
