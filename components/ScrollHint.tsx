"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function ScrollHint({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900"
    >
      <motion.span
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="grid h-9 w-9 place-items-center rounded-2xl border border-slate-200/70 bg-white/70 text-slate-900 shadow-sm transition group-hover:bg-white"
      >
        <ArrowDown className="h-4 w-4" />
      </motion.span>

      <span className="hidden sm:block text-slate-700 group-hover:text-slate-900">
        Scroll
      </span>
    </a>
  );
}
