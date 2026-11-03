"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ActionPillButtonProps {
  title: string;
  subtitle: string;
  icon?: ReactNode;
  rightIndicator?: ReactNode;
  href?: string;
  onClick?: () => void;
  isActive?: boolean;
  delay?: number;
}

export function ActionPillButton({
  title,
  subtitle,
  icon,
  rightIndicator,
  href,
  onClick,
  isActive = false,
  delay = 0,
}: ActionPillButtonProps) {
  const sharedClassName = `
    group relative w-full rounded-full
    bg-[#3A2210]/90 hover:bg-[#452914]
    border ${isActive ? "border-amber-400/60 shadow-[0_0_28px_rgba(217,119,6,0.22)]" : "border-[#5A381E]"}
    backdrop-blur-md
    py-4 sm:py-4.5 px-7
    flex items-center justify-center
    transition-all duration-300 ease-out
    hover:scale-[1.02] active:scale-[0.99]
    hover:border-amber-500/45
    hover:shadow-[0_12px_32px_-6px_rgba(90,56,30,0.65)]
    overflow-hidden cursor-pointer select-none
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70
  `;

  const innerContent = (
    <>
      {/* Subtle Top Specular Glass Highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-200/25 to-transparent"
      />

      {/* Warm Hover Glow Sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-amber-500/0 via-amber-400/10 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Left Minimalist Icon */}
      {icon ? (
        <span className="absolute left-6 sm:left-7 text-amber-200/70 group-hover:text-amber-200 transition-colors duration-300">
          {icon}
        </span>
      ) : null}

      {/* Two Centered Lines (Exact match to reference hierarchy, elevated) */}
      <span className="relative z-10 flex flex-col items-center justify-center text-center leading-tight">
        <span className="text-[17px] sm:text-[19px] font-semibold tracking-wide text-white group-hover:text-amber-50 transition-colors">
          {title}
        </span>
        <span className="mt-0.5 text-[14px] sm:text-[15px] font-normal text-[#D5C0AA] group-hover:text-amber-200/90 transition-colors">
          {subtitle}
        </span>
      </span>

      {/* Right Status/Chevron Indicator */}
      {rightIndicator ? (
        <span className="absolute right-6 sm:right-7 text-amber-200/70 group-hover:text-amber-200 group-hover:translate-x-0.5 transition-all duration-300">
          {rightIndicator}
        </span>
      ) : null}
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClassName}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-expanded={isActive}
          className={sharedClassName}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
