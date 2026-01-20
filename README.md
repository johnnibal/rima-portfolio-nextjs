# Dr. Rima — Personal Website (Next.js + Tailwind)

A modern, responsive one-page website for a doctor profile (Hero, About, Work & Education, Contact).  
Built to showcase polished frontend UI/UX, smooth section navigation, and subtle motion.

## Preview
- Live: https://YOUR_DOMAIN.com *(optional)*
- Screenshots: *(optional)*

---

## Features
- **Responsive layout** (mobile → desktop)
- **Smooth section navigation** + scroll-to-section links
- **Framer Motion** for subtle entrance animations
- **Magnetic hover buttons** (desktop pointer interaction)
- **Contact form (mailto)**: opens the visitor’s email client with a pre-filled message (no backend)
- **Reusable UI components** (Card, Section, Badge, SocialLinks)
- **Easy customization** via `PROFILE`, `EXPERIENCE`, `EDUCATION` objects in `page.tsx`

---

## Tech Stack
- **Next.js** (App Router)
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide Icons**

---

## Getting Started

npm install
app/
  page.tsx            # Main page content + sections
  layout.tsx          # Root layout
  globals.css         # Global styles / Tailwind directives
components/
  TopNav.tsx          # Navigation (desktop + mobile)
  Section.tsx         # Section wrapper w/ spacing + heading
  Card.tsx            # Reusable card container
  Badge.tsx           # Tag / pill component
  SocialLinks.tsx     # Social buttons list
  ContactForm.tsx     # Mailto-based form + copy email
  Magnetic.tsx        # MagneticButton component
public/
  rimaLogo3.png       # Logo
  rima.jpg            # Profile image
Customization
Update profile details
Edit the PROFILE object in:

app/page.tsx

Example:

name, headline, location, email

social links (Instagram, LinkedIn, etc.)

Update Experience / Education
Edit:

EXPERIENCE array in app/page.tsx

EDUCATION array in app/page.tsx

Replace images
Put your images in:

public/

Then reference them like:

<Image src="/rima.jpg" ... />
<Image src="/rimaLogo3.png" ... />
Contact Form Behavior (No Backend)
The contact form uses mailto: to open the visitor’s email client and prefill:

subject

message body

sender details entered in the form

This means:

✅ no server required

✅ no data stored

⚠️ requires the visitor to have an email client configured