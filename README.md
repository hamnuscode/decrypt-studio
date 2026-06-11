# Decrypt · One Page Site

> We decode what others cannot.

A single page marketing site for **Decrypt**, a product studio in Tempe, Arizona that builds apps, websites, UI/UX, and payment systems. Payments is the specialty.

Dark, monospace-accented, with a signature **decryption resolve** effect: text mounts as ciphertext (cipher blue) and resolves into plaintext (decoded green).

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** with CSS-variable design tokens
- **Motion** (Framer Motion) for whileInView reveals and the orchestrated hero load
- Custom **useScramble** hook for the decode signature (no library)
- **Lenis** smooth scroll, gated behind reduced motion / coarse pointer
- **@splinetool/react-spline** for the interactive 3D robot (lazy loaded, poster fallback)
- **Resend** for the contact form email
- Self-hosted **Clash Display** (display), **Geist** (body), **JetBrains Mono** (utility)

## Signature & accessibility

- The hero headline and every section header run the decode effect (hero on load, sections once on scroll-in).
- Custom magnetic bracket-reticle cursor, disabled on touch and reduced motion.
- Ambient drifting-glyph canvas background, frozen under reduced motion.
- prefers-reduced-motion settles all text instantly, freezes the background, disables cursor magnetism and Lenis, and renders the robot as a static poster.
- Only transform and opacity are animated. Real labels, visible focus rings, AA contrast.

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm lint
```

## Contact form email (Resend)

The form posts to app/api/contact/route.ts, which emails the brief to hamnan03@gmail.com.

Set environment variables (see .env.example):

```
RESEND_API_KEY=re_xxx
RESEND_FROM=Decrypt <hello@yourdomain.com>   # optional; defaults to the Resend test sender
```

Without a key the route validates, logs the submission server-side, and returns ok so local development works. For production, add a verified sending domain in Resend and set RESEND_FROM.

## Notes before launch

- **Testimonials in the Proof section are sample placeholders.** Replace every quote, name, company, and logo with genuine ones before going live.
- Metrics (184 projects, 76 clients, 9 years, $2.4B processed) are illustrative. Replace with real figures.
- The copy follows one hard rule: no em dashes and no en dashes. Use the middle dot, slashes, commas, and the word "to" for ranges.

---

Hero robot component sourced via the 21st.dev Magic MCP (Interactive 3D Robot / Spline Scene). Design follows the distinctive-frontend system.
