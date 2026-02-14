"use client";

import * as React from "react";

type RagCardProps = {
  imageUrl: string; // banner image inside the “frame”
  tags?: string[]; // e.g. ["AI", "Guide"]
  title: string;
  description: string;
  href?: string;
};

export function RagBlogCard({
  imageUrl,
  tags = ["AI", "Guide"],
  title,
  description,
  href = "#",
}: RagCardProps) {
  return (
    <article className="w-full max-w-[520px] mx-auto">
      <a
        href={href}
        className="group block rounded-[28px] border border-white/10 bg-[#0b0713] shadow-[0_30px_120px_rgba(0,0,0,0.65)] overflow-hidden"
      >
        {/* Outer subtle glow */}
        <div className="relative">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(1200px_500px_at_30%_-20%,rgba(123,97,255,0.22),transparent_60%),radial-gradient(900px_480px_at_70%_0%,rgba(0,198,255,0.12),transparent_55%)]" />

          {/* Inner rounded “frame” */}
          <div className="relative px-5 pt-5">
            <div className="relative rounded-[22px] overflow-hidden">
              {/* Frame border + inner shadow */}
              <div className="absolute inset-0 pointer-events-none rounded-[22px] border border-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_-80px_120px_rgba(0,0,0,0.55)]" />

              {/* Vignette (dark corners) */}
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(120%_120%_at_50%_35%,rgba(0,0,0,0)_35%,rgba(0,0,0,0.55)_78%,rgba(0,0,0,0.85)_100%)]" />

              {/* Slight auto-scroll “moving canvas” image */}
              <div className="relative h-[230px] sm:h-[260px] bg-black">
                <img
                  src={imageUrl}
                  alt=""
                  className="absolute left-0 top-0 w-full h-auto min-h-full object-cover rag-moving-canvas will-change-transform"
                />
                {/* subtle glass sheen */}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_35%,transparent_70%,rgba(255,255,255,0.03))]" />
              </div>
            </div>
          </div>

          {/* Content spacing + typography (matching screenshot style) */}
          <div className="px-6 pt-6 pb-7">
            {/* Pills */}
            <div className="flex gap-3 mb-5">
              {tags.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center justify-center h-11 px-6 rounded-2xl border border-white/10 bg-white/[0.03] text-white/70 text-base font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] text-white/90">
              {title}
            </h3>

            {/* Description */}
            <p className="mt-5 text-[18px] leading-[1.75] text-white/55">
              {description}
            </p>
          </div>
        </div>
      </a>

      <style jsx>{`
        /* “moving canvas” effect */
        .rag-moving-canvas {
          animation: ragFloatY 9s ease-in-out infinite;
          transform: translate3d(0, 0, 0);
        }

        /* small parallax on hover (optional, feels premium) */
        a:hover .rag-moving-canvas {
          animation-play-state: running;
          filter: saturate(1.05) contrast(1.02);
        }

        @keyframes ragFloatY {
          0% {
            transform: translate3d(0, 0%, 0) scale(1.02);
          }
          50% {
            transform: translate3d(0, -6%, 0) scale(1.02);
          }
          100% {
            transform: translate3d(0, 0%, 0) scale(1.02);
          }
        }
      `}</style>
    </article>
  );
}
