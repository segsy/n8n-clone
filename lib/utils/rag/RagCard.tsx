// RAGCard.tsx
import * as React from "react";

type RAGCardTag = {
  label: string;
};

type RAGCardStat = {
  icon?: React.ReactNode;
  label: string; // e.g. "+21" or "Templates"
};

export type RAGCardProps = {
  imageUrl: string;
  imageAlt?: string;

  tags?: RAGCardTag[]; // e.g. [{label:"AI"},{label:"Guide"}]
  title: string;
  description?: string;

  authorName?: string;
  authorAvatarUrl?: string;
  verified?: boolean;

  stats?: RAGCardStat[]; // top-right mini squares

  href?: string;
  onClick?: () => void;

  className?: string;
};

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export function RAGCard({
  imageUrl,
  imageAlt = "",
  tags = [],
  title,
  description,
  authorName,
  authorAvatarUrl,
  verified = false,
  stats = [],
  href,
  onClick,
  className,
}: RAGCardProps) {
  const CardWrapper: React.ElementType = href ? "a" : "button";
  const wrapperProps = href
    ? { href }
    : { type: "button", onClick };

  return (
    <CardWrapper
      {...wrapperProps}
      className={cn(
        "group relative w-full text-left",
        "rounded-[28px] p-[1px]",
        // outer glow border
        "bg-gradient-to-b from-white/10 via-white/5 to-white/10",
        "shadow-[0_20px_60px_rgba(0,0,0,0.45)]",
        "transition-transform duration-300 hover:-translate-y-1 active:translate-y-0",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[27px]",
          "bg-[#120B1F]",
          // subtle inner gradient like your screenshots
          "bg-[radial-gradient(120%_80%_at_50%_0%,rgba(155,81,224,0.20)_0%,rgba(18,11,31,0.85)_45%,rgba(18,11,31,1)_80%)]"
        )}
      >
        {/* IMAGE HEADER */}
        <div className="relative h-[210px] w-full overflow-hidden rounded-t-[27px]">
          {/* soft image tint */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-[#120B1F]" />
          <img
            src={imageUrl}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />

          {/* top-right mini stat squares */}
          {stats?.length > 0 && (
            <div className="absolute right-4 top-4 flex gap-2">
              {stats.slice(0, 4).map((s, idx) => (
                <div
                  key={`${s.label}-${idx}`}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl",
                    "bg-white/10 backdrop-blur-md",
                    "border border-white/10",
                    "shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
                  )}
                  title={s.label}
                >
                  {s.icon ? (
                    <span className="text-white/90">{s.icon}</span>
                  ) : (
                    <span className="text-[13px] font-semibold text-white/90">
                      {s.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* BODY */}
        <div className="px-6 pb-6 pt-5">
          {/* TAG PILLS */}
          {tags?.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-3">
              {tags.slice(0, 3).map((t) => (
                <span
                  key={t.label}
                  className={cn(
                    "inline-flex items-center justify-center",
                    "h-10 px-5 rounded-2xl",
                    "border border-white/10 bg-white/5",
                    "text-sm font-medium text-white/80",
                    "backdrop-blur-md"
                  )}
                >
                  {t.label}
                </span>
              ))}
            </div>
          )}

          {/* TITLE */}
          <h3
            className={cn(
              "text-[26px] leading-[1.15] font-semibold tracking-[-0.02em]",
              "text-white",
              "group-hover:text-white"
            )}
          >
            {title}
          </h3>

          {/* DESCRIPTION */}
          {description && (
            <p className="mt-4 text-[16px] leading-[1.7] text-white/60 line-clamp-4">
              {description}
            </p>
          )}

          {/* FOOTER */}
          {(authorName || authorAvatarUrl) && (
            <div className="mt-6 flex items-center gap-3">
              {authorAvatarUrl ? (
                <img
                  src={authorAvatarUrl}
                  alt={authorName ?? "Author"}
                  className="h-10 w-10 rounded-full object-cover border border-white/10"
                  loading="lazy"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-white/10 border border-white/10" />
              )}

              <div className="flex items-center gap-2">
                <span className="text-[15px] font-medium text-white/80">
                  {authorName}
                </span>

                {verified && (
                  <span
                    className={cn(
                      "inline-flex h-5 w-5 items-center justify-center rounded-full",
                      "bg-orange-500/90 text-white text-[12px]",
                      "shadow-[0_10px_25px_rgba(255,128,0,0.20)]"
                    )}
                    aria-label="Verified"
                    title="Verified"
                  >
                    ✓
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* HOVER GLOW */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100",
            "transition-opacity duration-500",
            "bg-[radial-gradient(80%_60%_at_50%_0%,rgba(255,140,0,0.10)_0%,rgba(155,81,224,0.12)_35%,rgba(18,11,31,0)_70%)]"
          )}
        />
      </div>
    </CardWrapper>
  );
}
