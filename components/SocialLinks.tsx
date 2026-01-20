import { Instagram, Mail } from "lucide-react";

export type Social = {
  label: string;
  href: string;
  icon: "instagram" | "email";
};

const ICONS = {
  instagram: Instagram,
  email: Mail,
} as const;

export function SocialLinks({ socials }: { socials: Social[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {socials.map((s) => {
        const Icon = ICONS[s.icon];
        return (
          <a
            key={s.href}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noreferrer" : undefined}
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200/70 bg-white/70 px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-teal-500/15"
          >
            <Icon className="h-4 w-4 text-teal-700 transition group-hover:text-teal-800" />
            <span>{s.label}</span>
          </a>
        );
      })}
    </div>
  );
}
