# James Oluwaleye — Independent Practice

A bespoke Next.js/React/TypeScript personal business website for commercial lease abstraction and document organisation. Separate from the LeasePilot software application. No database, account system, tracker or external service key is required.

## Local setup

Node.js 22 LTS recommended.

```sh
npm ci
npm run dev
# http://localhost:3002
```

Production:

```sh
npm run build
npm start
```

The server binds to `0.0.0.0:3002`. Change the port in `package.json` when needed. Deploy on a Next.js-compatible Node host (or Vercel with its normal Next.js build settings). The included Dockerfile builds a simple non-root Node container; Docker deployment has not been independently tested here.

## Editing

- **Name, email, biography, verified experience, services, process, FAQs, example:** `src/content/site.ts`.
- **Homepage and individual page wording:** `src/app/page.tsx` and the route folders.
- **Navigation, footer, contact band:** `src/components/Shell.tsx`.
- **Enquiry draft form:** `src/components/Enquiry.tsx`.
- **Design/responsive styles:** `src/app/globals.css`.
- **Local fonts:** `src/app/fonts.css` and `public/fonts/`. The supplied files have `.woff2` names but contain TTF data; CSS correctly declares `format('truetype')`.
- **Images:** `public/images/architecture.jpg` and `social.jpg`.

The empty `site.experience` field is intentionally unpublished. Fill it with James's confirmed work history; don't invent employment, years, certifications or client results. The About page presently describes the service and personal approach, not a verified career history.

## Contact behavior — important

The form prepares an email draft locally in the visitor's browser. It does **not** submit data to James or to a database. Visitors must open their own email app and send, or copy the draft into webmail. The recipient is `jamesoluwaleye@gmail.com`. A mailto link depends on a configured email client; the copy option provides a fallback.

No form details are saved by this application, including localStorage. Hosting infrastructure may still record requests/IP addresses. There is no document upload or secure portal. The copy asks visitors to agree handling arrangements before sending confidential material. If a future backend form is added, update privacy information, consent/retention controls, abuse prevention and tests accordingly.

## Public launch checklist

1. Review all service promises and sample wording. The interactive example is **fictional**, not legal advice or completed client work.
2. Add confirmed experience and any credentials only if accurate and publishable. Add a real photo if desired; the current monogram avoids a fabricated portrait.
3. Register/connect a real domain with your chosen hosting account. This workspace preview is not a permanent public deployment.
4. Set `NEXT_PUBLIC_SITE_URL` to your actual HTTPS origin **before building**. See `.env.example`; replace the example rather than publishing it. This sets metadataBase and enables absolute social image URLs. Without it, the site intentionally omits the social image metadata rather than publishing a made-up domain.
5. Update `src/app/privacy/page.tsx` for the actual host, relevant jurisdiction and your real business handling/retention practices. Obtain appropriate advice as needed.
6. Configure DNS/HTTPS, check mailto and copy fallback on your devices, and test every page on the public domain.
7. Consider an email address at the same domain for a stronger professional identity; replace the central email when available.
8. Add a sitemap and canonical URLs for the real domain if you want search discovery. `public/robots.txt` currently allows crawling; use platform-level deployment protection for private staging.
9. Review the original mark for trademark conflicts before investing in registration/printed branding. No trademark search has been performed.

No hosting purchase, DNS change, Gmail account connection or permanent public deployment has been performed. No analytics or third-party runtime assets are loaded.

## Validation

```sh
npm run build
npm run typecheck
npx playwright install chromium
npm start
# In a second terminal:
npm test
```

Browser checks use `http://127.0.0.1:3002` by default; override `TEST_URL` if needed. Tests cover routes/metadata, service accordion, interactive source references and keyboard tabs, FAQs, email-draft behavior, mobile menu, 404 status, browser errors, third-party requests, and horizontal fit across five viewport widths. Axe checks common WCAG A/AA rules on six pages. Automated results do not amount to a complete accessibility audit or guarantee.

`tests/results.json` and `tests/accessibility.json` record the final run. Design reference methodology and asset provenance: `DESIGN-RESEARCH.md`.
# JamesLease
