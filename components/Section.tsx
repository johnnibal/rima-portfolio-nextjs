"use client";

import { motion } from "framer-motion";
import * as React from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 sm:scroll-mt-24 py-8 sm:py-12", className)}>
      <div className="mx-auto w-full max-w-6xl 2xl:max-w-7xl px-4 sm:px-6 2xl:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8">
            {eyebrow ? (
              <div className="text-sm font-medium tracking-wide text-slate-700">
                {eyebrow}
              </div>
            ) : null}

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h2>
          </div>

          {children}
        </motion.div>
      </div>
    </section>
  );
}
