"use client";

import { motion, useReducedMotion } from "motion/react";

/** "Coco", the studio's coconut mascot. Poses: wave (arm waves) and think (eyes look up). */
export default function Coco({ pose = "wave", className = "" }: { pose?: "wave" | "think"; className?: string }) {
  const reduce = useReducedMotion();
  const loop = (d: number) => (reduce ? { duration: 0 } : { duration: d, repeat: Infinity, ease: "easeInOut" as const });
  return (
    <motion.svg
      viewBox="0 0 200 220"
      className={className}
      role="img"
      aria-label="Coco, our coconut mascot"
      animate={reduce ? undefined : { y: [0, -6, 0] }}
      transition={loop(3.2)}
    >
      {/* straw */}
      <rect x="112" y="18" width="10" height="70" rx="5" fill="#f4b6bd" transform="rotate(18 117 53)" />
      {/* body */}
      <ellipse cx="100" cy="128" rx="78" ry="74" fill="#6cc36f" />
      <ellipse cx="100" cy="128" rx="78" ry="74" fill="url(#shade)" />
      {/* cut top with flesh */}
      <ellipse cx="100" cy="68" rx="46" ry="15" fill="#f3f7ee" />
      <ellipse cx="100" cy="69" rx="34" ry="9" fill="#dff3e9" />
      {/* face */}
      <motion.g
        style={{ originY: "130px", originX: "100px" }}
        animate={reduce ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
        transition={reduce ? undefined : { duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
      >
        <ellipse cx="76" cy={pose === "think" ? 118 : 124} rx="8" ry="10" fill="#0b2a21" />
        <ellipse cx="124" cy={pose === "think" ? 118 : 124} rx="8" ry="10" fill="#0b2a21" />
        <circle cx="79" cy={pose === "think" ? 114 : 120} r="3" fill="#fff" />
        <circle cx="127" cy={pose === "think" ? 114 : 120} r="3" fill="#fff" />
      </motion.g>
      <ellipse cx="62" cy="146" rx="10" ry="6" fill="#f4b6bd" opacity=".7" />
      <ellipse cx="138" cy="146" rx="10" ry="6" fill="#f4b6bd" opacity=".7" />
      {pose === "think" ? (
        <path d="M88 156 q12 -6 24 0" stroke="#0b2a21" strokeWidth="5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M84 150 q16 18 32 0" stroke="#0b2a21" strokeWidth="5" fill="#0b2a21" strokeLinecap="round" />
      )}
      {/* arms */}
      <path d="M28 150 q-14 10 -8 26" stroke="#4fa857" strokeWidth="12" fill="none" strokeLinecap="round" />
      <motion.path
        d={pose === "think" ? "M168 150 q10 -10 -8 -36" : "M170 140 q18 -12 14 -38"}
        stroke="#4fa857"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
        style={{ originX: "170px", originY: "140px" }}
        animate={reduce || pose === "think" ? undefined : { rotate: [0, -18, 0, -18, 0] }}
        transition={loop(1.8)}
      />
      <defs>
        <radialGradient id="shade" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#0b2a21" stopOpacity=".35" />
        </radialGradient>
      </defs>
    </motion.svg>
  );
}
