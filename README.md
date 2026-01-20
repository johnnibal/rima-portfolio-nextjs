# Rima — Personal Landing Page (Next.js + Tailwind + Framer Motion)

This is a modern, responsive one-page site based on your wireframe:
- Hero
- About
- Work & Education
- Contact

## Quick start (VS Code)

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit content
Update the constants in:
- `app/page.tsx` (name, email, bio, socials, experience, education)

## Contact form
By default the form uses **mailto** (no backend, no data storage).
You can switch to a real email provider later (Resend/Nodemailer/etc.).

## Deploy
- Vercel: import repo and deploy
- Netlify: build `npm run build` and start `npm run start`
