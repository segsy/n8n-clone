"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type Props = {
  images: string[];
  title?: string;
  subtitle?: string;
  compact?: boolean;
};

/**
 * AnimatedShowcase
 * - crossfades between images
 * - adds subtle pan/zoom animation
 * - keeps the rounded n8n-like frame style
 */
export default function AnimatedShowcase({
  images,
  title,
  subtitle,
  compact,
}: Props) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (safeImages.length <= 1) return;
    const t = setInterval(() => setIdx((v) => (v + 1) % safeImages.length), 4200);
    return () => clearInterval(t);
  }, [safeImages.length]);

  return (
    <div
      className={[
        "relative overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02]",
        compact ? "p-3" : "p-4",
      ].join(" ")}
    >
      {(title || subtitle) && !compact ? (
        <div className="mb-4">
          {title ? (
            <div className="text-[14px] font-semibold text-white/80">
              {title}
            </div>
          ) : null}
          {subtitle ? (
            <div className="mt-1 text-[13px] text-white/55">{subtitle}</div>
          ) : null}
        </div>
      ) : null}

      <div className="relative overflow-hidden rounded-[22px] bg-black/40">
        {/* Inner glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[#ff4d00]/18 blur-[70px]" />
          <div className="absolute -right-24 -bottom-24 h-56 w-56 rounded-full bg-[#7c3aed]/18 blur-[70px]" />
        </div>

        <div className={compact ? "aspect-[16/10] w-full" : "aspect-[16/9] w-full"}>
          <AnimatePresence mode="wait">
            <motion.div
              key={safeImages[idx] ?? idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              className="absolute inset-0"
              style={{
                animation: "subtlePan 7s ease-in-out infinite",
              }}
            >
              <Image
                src={safeImages[idx] || "/placeholder.png"}
                alt="AI showcase"
                fill
                className="object-cover"
                priority={!compact}
              />
            </motion.div>
          </AnimatePresence>

          {/* Soft vignette */}
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15" />
        </div>
      </div>

      {/* Dots */}
      {safeImages.length > 1 ? (
        <div className="mt-3 flex items-center justify-center gap-2">
          {safeImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={[
                "h-1.5 rounded-full transition-all",
                i === idx ? "w-5 bg-white/70" : "w-2.5 bg-white/25",
              ].join(" ")}
              aria-label={`Show image ${i + 1}`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
