import { cn } from "@/lib/utils";

export function Card({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
  className={cn(
  "rounded-2xl border border-slate-200/70 bg-white/75 p-5 backdrop-blur shadow-[0_1px_0_rgba(15,23,42,0.06)]",
  className
)}

    >
      {children}
    </div>
  );
}
