"use client";

import { motion } from "framer-motion";

export function BotanicalCornerLeaves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-10 mx-auto max-w-2xl overflow-hidden h-72"
    >
      {/* Top-Left Botanical Leaf Cluster (Animated wrapper per React best practices) */}
      <motion.div
        initial={{ opacity: 0, x: -24, y: -16 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, -7, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          opacity: { duration: 0.9, ease: "easeOut" },
          x: { duration: 0.9, ease: "easeOut" },
          y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -top-6 -left-8 w-44 sm:w-56 drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
      >
        <svg
          viewBox="0 0 240 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <defs>
            <linearGradient id="leafLeftMain" x1="0%" y1="0%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#69B550" />
              <stop offset="48%" stopColor="#3F8A2E" />
              <stop offset="100%" stopColor="#1E4D16" />
            </linearGradient>
            <linearGradient id="leafLeftBack" x1="15%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#83C968" />
              <stop offset="60%" stopColor="#4B9638" />
              <stop offset="100%" stopColor="#265A1C" />
            </linearGradient>
            <filter id="softLeafBlur" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
          </defs>

          {/* Secondary Upper-Right Leaf (Serrated botanical edge like reference) */}
          <g transform="translate(88, -10) rotate(14)">
            <path
              d="M10 10 C38 4, 72 16, 94 42 C72 62, 40 68, 8 54 Z"
              fill="url(#leafLeftBack)"
              opacity="0.92"
            />
            <path
              d="M8 32 L88 41 M30 22 L42 35 M50 24 L60 37 M28 48 L44 37 M52 50 L65 39"
              stroke="#A3E089"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>

          {/* Primary Foreground Leaf with soft natural depth */}
          <g filter="url(#softLeafBlur)">
            <path
              d="M-15 -10 C45 -12, 115 22, 148 96 C92 128, 25 112, -18 58 Z"
              fill="url(#leafLeftMain)"
            />
            {/* Organic leaf veins */}
            <path
              d="M-10 16 C42 36, 95 62, 144 95"
              stroke="#9CE07E"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.65"
            />
            <path
              d="M28 32 C48 18, 68 18, 86 24 M58 47 C78 35, 96 36, 114 46 M88 64 C104 55, 118 58, 130 66 M24 34 C34 56, 52 72, 74 84 M58 50 C68 68, 84 82, 104 91"
              stroke="#8CD66D"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        </svg>
      </motion.div>

      {/* Top-Right Botanical Leaf Cluster */}
      <motion.div
        initial={{ opacity: 0, x: 24, y: -12 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, 8, 0],
          rotate: [0, -2.2, 0],
        }}
        transition={{
          opacity: { duration: 1, ease: "easeOut", delay: 0.15 },
          x: { duration: 1, ease: "easeOut", delay: 0.15 },
          y: { duration: 7.2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 7.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-5 -right-6 w-28 sm:w-36 drop-shadow-[0_16px_24px_rgba(0,0,0,0.85)]"
      >
        <svg
          viewBox="0 0 160 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <defs>
            <linearGradient id="leafRightGrad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8BE06E" />
              <stop offset="52%" stopColor="#4EA139" />
              <stop offset="100%" stopColor="#255919" />
            </linearGradient>
          </defs>
          <path
            d="M165 18 C118 14, 74 42, 44 102 C38 114, 30 132, 24 148 C68 148, 118 128, 156 86 Z"
            fill="url(#leafRightGrad)"
          />
          {/* Serrated highlight & midrib */}
          <path
            d="M155 34 C112 64, 68 104, 26 146"
            stroke="#B6F29E"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M118 58 L84 52 M96 78 L64 72 M74 98 L48 94 M114 64 L126 92 M90 84 L102 110 M66 104 L78 124"
            stroke="#A5E88C"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </motion.div>
    </div>
  );
}
