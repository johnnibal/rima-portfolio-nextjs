"use client";

import * as React from "react";
import { Send, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = { toEmail: string };

export function ContactForm({ toEmail }: Props) {
  const [copied, setCopied] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(toEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const name = String(fd.get("name") ?? "");
    const email = String(fd.get("email") ?? "");
    const subject = String(fd.get("subject") ?? "");
    const message = String(fd.get("message") ?? "");

    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");

    const href =
      `mailto:${encodeURIComponent(toEmail)}` +
      `?subject=${encodeURIComponent(subject || "Website message")}` +
      `&body=${encodeURIComponent(body)}`;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 250));
    window.location.href = href;
    setLoading(false);
  }

  return (
    // Force the whole form to behave like your Experience section (dark, readable)
    <div className="grid gap-4 text-slate-950">
      {/* Email bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm">
        <div>
          <div className="text-sm text-slate-700">Email</div>
          <div className="font-medium tracking-tight text-slate-950">{toEmail}</div>
        </div>

        <button
          type="button"
          onClick={onCopy}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border border-slate-200/70 bg-white/70 px-3 py-2 text-sm font-medium text-slate-950 shadow-sm transition",
            "hover:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/15"
          )}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <form onSubmit={onSubmit} className="grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Full name" name="name" placeholder="Your name" />
          <Field label="Your email" name="email" type="email" placeholder="you@email.com" required />
        </div>

        <Field label="Subject" name="subject" placeholder="Hello from your website 👋" />
        <Field label="Message" name="message" placeholder="Write your message…" textarea required />

        <p className="text-xs text-slate-700">
          Please don’t include sensitive medical or personal health information in your message.
        </p>

        <motion.button
          whileTap={{ scale: 0.98 }}
          whileHover={{ y: -1 }}
          disabled={loading}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition",
            "hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20 disabled:opacity-60"
          )}
        >
          <Send className="h-4 w-4" />
          {loading ? "Opening email…" : "Send"}
        </motion.button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  textarea,
  required,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const common = cn(
    "w-full rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-950",
    "placeholder:text-slate-500 outline-none transition",
    "focus:border-teal-500/40 focus:ring-4 focus:ring-teal-500/15"
  );

  return (
    <label className="grid gap-2">
      <span className="pl-4 text-sm font-medium text-slate-950">{label}</span>

      {textarea ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required={required}
          rows={6}
          className={cn(common, "resize-y")}
        />
      ) : (
        <input
          name={name}
          placeholder={placeholder}
          type={type}
          required={required}
          className={common}
        />
      )}
    </label>
  );
}
