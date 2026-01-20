"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, HeartHandshake, Languages, Music, Film } from "lucide-react";
import Image from "next/image";

import { TopNav } from "@/components/TopNav";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { SocialLinks, type Social } from "@/components/SocialLinks";
import { ContactForm } from "@/components/ContactForm";
import { ScrollHint } from "@/components/ScrollHint";
import { MagneticButton } from "@/components/Magnetic";

import logo from "@/public/rimaLogo3.png";

const PROFILE = {
  name: "Dr. Rima ",
  headline: "Syrian Medical Doctor | OBGYN Master’s Degree Student",
  location: "Hannover, Germany",
  email: "rgt.rema.rgt@gmail.com",
  bio: [
    "I am Rima, a Syrian medical doctor with a strong passion for women’s health, education, and meaningful human connections.",
    "Alongside medicine, I am deeply interested in art, culture, and personal growth. I enjoy painting especially Mandala art reading books, discovering new music, and living new experiences that allow me to meet people from different backgrounds and cultures.",
  ],
  highlights: [
    { icon: Languages, label: "Languages", value: "Arabic • English • German" },
    { icon: HeartHandshake, label: "Strengths", value: "Patient communication • Teamwork • Calm under pressure" },
    { icon: GraduationCap, label: "Now", value: "FSP preparation • Medical German • Case presentations" },
  ],
  favorites: [
    { icon: Music, label: "Music", value: "Classical  • Oriental  • Soft Rock " },
    { icon: Film, label: "Movies", value: "Drama • Fantasy • Sci-fi" },
  ],
  socials: [
    
    { label: "Instagram", href: "https://instagram.com/rema_tumeh", icon: "instagram" },
  ] satisfies Social[],
};

const EXPERIENCE = [
  {
      title: "Master’s Degree Student in Obstetrics & Gynecology",
    org: "Homs University Hospital",
    date: "07 March 2022 – 01 February 2025",
    bullets: [
      "Conducted clinical pregnancy follow-ups and performed obstetric and gynecological ultrasound examinations",
      "Assisted in normal vaginal deliveries and performed cesarean sections",
      "Performed gynecological surgeries including: hysterectomies,Dilation and Curettage (D&C),Anterior and posterior repairs, Participated in gynecological cancer screening programs, Taught junior medical students basic surgical techniques and ultrasound skills, Delivered lectures for master’s degree candidates and undergraduate medical students, Worked within multidisciplinary medical teams in a university hospital setting.",
    ],
  },
  {
  title: "Clinical Observership — Obstetrics (Hospitation)",
  org: "St. Bernward Hospital, Hildesheim",
  date: "Sep 2025",
  bullets: [
    "Participated in daily ward rounds and discharge examinations",
    "Performed prenatal obstetric ultrasound examinations (supervised)",
    "Observed vaginal deliveries and assisted in C-sections under physician supervision",
  ],
},
{
  title: "Clinical Observership — Emergency Department (Hospitation)",
  org: "KRH Siloah Hospital",
  date: "Oct 2025",
  bullets: [
    "Took and documented medical histories (anamnesis) and performed physical exams",
    "Performed venipuncture for blood sampling (supervised)",
    "Established peripheral IV access (supervised)",
  ],
},
];

const EDUCATION = [
  {
    title: "Doctor of Human Medicine (MD)",
    org: "Homs University",
    date: "November 2020 – October 2024",
    bullets: [
      "Studied the theoretical foundations of medical sciences",
      "Completed extensive clinical training in hospital departments",
      "Received surgical and emergency medicine training",
      "Attended and audited medical lectures and academic sessions",
    ],
  },
];

function LogoAlive({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      animate={{ y: [0, -4, 0], scale: [1, 1.02, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "center" }}
    >
      {children}
    </motion.div>
  );
}

export default function Page() {
  const reduceMotion = useReducedMotion();

  return (
    <main id="home" className="relative min-h-screen text-slate-900">
      {/* Background (light clinic) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundColor: "#f8fafc",
          backgroundImage: [
            "radial-gradient(900px 500px at 10% 0%, rgba(56,189,248,0.18), transparent 55%)",
            "radial-gradient(900px 500px at 90% 10%, rgba(20,184,166,0.16), transparent 55%)",
            "radial-gradient(1200px 700px at 50% 120%, rgba(99,102,241,0.10), transparent 60%)",
          ].join(", "),
        }}
      />

      <TopNav />

      {/* Hero */}
      <div className="relative pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 min-h-[calc(100vh-120px)] flex items-center">
          <div className="w-full grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl"
              >
                Hi, I’m <span className="text-teal-700">{PROFILE.name}</span> :)
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg"
              >
                {PROFILE.headline}{" "}
                {PROFILE.location ? <span className="text-slate-700">· {PROFILE.location}</span> : null}
              </motion.p>

              {/* Buttons + badges animate on load */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={() => (window.location.href = `mailto:${PROFILE.email}`)}
                    className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-white"
                  >
                    Email me
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="rounded-2xl bg-teal-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-teal-700"
                  >
                    Contact section
                  </MagneticButton>

                  <div className="ml-2">
                    <ScrollHint href="#about" />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  <Badge>Patient communication</Badge>
                  <Badge>Case presentations</Badge>
                  <Badge>Teamwork</Badge>
                </div>
              </motion.div>
            </div>

            {/* Portrait / Logo card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Alive glow behind the card */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-2 rounded-[28px] bg-gradient-to-b from-teal-300/30 via-sky-300/15 to-transparent blur-2xl"
                animate={
                  reduceMotion
                    ? { opacity: [0.88, 1, 0.88] }
                    : { x: [0, 10, -8, 0], y: [0, -10, 8, 0], scale: [1, 1.08, 1.03, 1] }
                }
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />
              

              <Card className="relative overflow-hidden p-0">
                <div className="relative w-full">
                  <div className="relative h-56 w-full sm:h-64 md:h-72">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/80 to-transparent" />

                    <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-10">
                      <LogoAlive>
                        <div className="relative mx-auto w-[180px] sm:w-[220px] md:w-[260px]">
                          <Image src={logo} alt="Logo" priority className="h-auto w-full object-contain" />

                          {/* Gradient tint only on logo pixels (masked) */}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background: "linear-gradient(139deg, #0d9488 0%, #ffffff 100%)",
                              opacity: 0.35,
                              WebkitMaskImage: `url(${logo.src})`,
                              WebkitMaskRepeat: "no-repeat",
                              WebkitMaskPosition: "center",
                              WebkitMaskSize: "contain",
                              maskImage: `url(${logo.src})`,
                              maskRepeat: "no-repeat",
                              maskPosition: "center",
                              maskSize: "contain",
                            }}
                          />
                        </div>
                      </LogoAlive>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200/70 bg-white/40 backdrop-blur-md p-5">
                  <div className="grid gap-3">
                    {PROFILE.highlights.map((h) => (
                      <div key={h.label} className="flex items-start gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-slate-200/70 bg-white/70 leading-none">
                          <h.icon size={18} className="text-teal-700" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{h.label}</div>
                          <div className="text-sm text-slate-700">{h.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="h-16 sm:h-24" />

      {/* About */}
      <Section id="about" title="A little about me" className="scroll-mt-28 sm:scroll-mt-32 pt-2">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
         <Card className="overflow-hidden p-0">
  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-teal-50/30">
    <Image
      src="/rima.jpg"
      alt="Dr. Rima"
      fill
      priority
      sizes="(max-width: 1024px) 100vw, 45vw"
      className="object-contain"
    />

    {/* optional soft overlay */}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal-300/10 via-white/5 to-transparent" />
  </div>
</Card>




          <div className="grid gap-4">
            <Card>
              <div className="space-y-3 text-sm leading-relaxed text-slate-800">
                {PROFILE.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-5">
                <div className="text-sm font-medium text-slate-900">Social links</div>
                <div className="mt-3">
                  <SocialLinks socials={PROFILE.socials} />
                </div>
              </div>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              {PROFILE.favorites.map((f) => (
                <Card key={f.label}>
                  <div className="flex items-start gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200/70 bg-white/70">
                      <f.icon className="h-5 w-5 text-slate-800" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{f.label}</div>
                      <div className="text-sm text-slate-800">{f.value}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="h-16 sm:h-24 lg:h-40 2xl:h-44" />

      {/* Experience */}
      <Section id="experience" title="Work & Education" className="scroll-mt-24 sm:scroll-mt-28">
  <div className="grid items-start gap-6 lg:grid-cols-2">
    {/* Experience */}
    <Card className="border-teal-200/60 bg-teal-50/60 p-4 sm:p-5">
      <div className="text-sm font-semibold text-slate-900">Experience</div>

      <div className="mt-3 grid gap-3">
        {EXPERIENCE.map((x) => (
          <div
            key={x.title}
            className="rounded-2xl border border-teal-200/50 bg-white/60 p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-medium text-slate-900">{x.title}</div>
              <div className="text-xs text-slate-800">{x.date}</div>
            </div>
            <div className="mt-1 text-sm text-slate-800">{x.org}</div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-800">
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>

    {/* Education */}
    <Card className="border-teal-200/60 bg-teal-50/60 p-4 sm:p-5">
      <div className="text-sm font-semibold text-slate-900">Education</div>

      <div className="mt-3 grid gap-3">
        {EDUCATION.map((x) => (
          <div
            key={x.title}
            className="rounded-2xl border border-teal-200/50 bg-white/60 p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-medium text-slate-900">{x.title}</div>
              <div className="text-xs text-slate-700">{x.date}</div>
            </div>
            <div className="mt-1 text-sm text-slate-800">{x.org}</div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  </div>
</Section>



      <div className="h-16 sm:h-24" />

      {/* Contact */}
      <Section id="contact" title="Let’s connect" className="scroll-mt-24 sm:scroll-mt-28">
        <div className="grid gap-6">
          <Card>
            <div className="text-sm text-slate-700">
              If you’d like to reach out, use the form below or copy the email.
            </div>
            <div className="mt-5">
              <ContactForm toEmail={PROFILE.email} />
            </div>
          </Card>
        </div>
      </Section>

      <footer className="mx-auto mt-20 max-w-6xl px-4 pb-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-6 text-xs text-slate-700">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}
          </div>
        </div>
      </footer>
    </main>
  );
}
