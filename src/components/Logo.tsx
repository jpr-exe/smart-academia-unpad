import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export function Logo({ size = "md", showText = true }: { size?: "sm" | "md" | "lg"; showText?: boolean }) {
  const dim = size === "sm" ? 32 : size === "lg" ? 56 : 40;
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="relative grid place-items-center rounded-xl shrink-0"
        style={{
          width: dim,
          height: dim,
          background: "var(--gradient-brand)",
          boxShadow: "var(--shadow-glow)",
        }}
      >
        <GraduationCap className="text-white" size={dim * 0.55} strokeWidth={2.2} />
        <motion.span
          className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full"
          style={{ background: "var(--knowledge)" }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span
          className="absolute -bottom-0.5 -left-0.5 h-1.5 w-1.5 rounded-full"
          style={{ background: "var(--warning)" }}
        />
      </div>
      {showText && (
        <div className="leading-tight">
          <div className="text-[13px] font-bold text-navy dark:text-foreground">Smart Academic</div>
          <div className="text-[11px] font-medium text-muted-foreground -mt-0.5">Policy Assistant</div>
        </div>
      )}
    </div>
  );
}
