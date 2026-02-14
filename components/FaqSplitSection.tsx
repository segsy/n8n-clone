"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FramedCanvas } from "@/components/FramedCanvas";

type FAQ = { q: string; a: React.ReactNode };

type FaqSplitSectionProps = {
  pill?: string;           // "FAQs"
  leftTitle: string;       // "FAQs about IT\nOps automation"
  faqs: FAQ[];
  mediaSrc?: string;       // optional: if you want to show a framed image/card above/beside FAQ
  mediaAlt?: string;
  className?: string;
};

function PlusXIcon({ open }: { open: boolean }) {
  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center">
      {/* horizontal */}
      <span className="absolute h-[1.5px] w-4 rounded bg-white/70" />
      {/* vertical (hide when open => looks like × with rotate) */}
      <span
        className={cn(
          "absolute h-4 w-[1.5px] rounded bg-white/70 transition-opacity duration-200",
          open ? "opacity-0" : "opacity-100"
        )}
      />
      {/* when open show X */}
      <span
        className={cn(
          "absolute h-[1.5px] w-4 rounded bg-white/70 transition-transform duration-200",
          open ? "rotate-45" : "rotate-0 opacity-0"
        )}
      />
      <span
        className={cn(
          "absolute h-[1.5px] w-4 rounded bg-white/70 transition-transform duration-200",
          open ? "-rotate-45" : "rotate-0 opacity-0"
        )}
      />
    </span>
  );
}

export function FaqSplitSection({
  pill = "FAQs",
  leftTitle,
  faqs,
  mediaSrc,
  mediaAlt,
  className,
}: FaqSplitSectionProps) {
  const [openItem, setOpenItem] = React.useState<string>("");

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden bg-[#07050c] text-white",
        className
      )}
    >
      {/* background vibe (close to screenshots) */}
      <div className="pointer-events-none absolute inset-0 opacity-90 [background:radial-gradient(80%_60%_at_40%_30%,rgba(120,55,190,0.18)_0%,rgba(0,0,0,0)_60%),radial-gradient(65%_55%_at_70%_55%,rgba(255,110,0,0.10)_0%,rgba(0,0,0,0)_55%),radial-gradient(90%_80%_at_50%_100%,rgba(120,55,190,0.10)_0%,rgba(0,0,0,0)_65%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background:linear-gradient(to_bottom,rgba(0,0,0,0.55),rgba(0,0,0,0.85))]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid grid-cols-12 gap-x-10 gap-y-12">
          {/* LEFT */}
          <div className="col-span-12 md:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] leading-none text-white/80">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[11px]">
                ?
              </span>
              <span className="tracking-wide">{pill}</span>
            </div>

            <h2 className="mt-6 whitespace-pre-line text-[44px] font-semibold leading-[1.06] tracking-[-0.03em] text-white/90 md:text-[56px]">
              {leftTitle}
            </h2>
          </div>

          {/* RIGHT */}
          <div className="col-span-12 md:col-span-7">
            {mediaSrc ? (
              <FramedCanvas
                src={mediaSrc}
                alt={mediaAlt ?? ""}
                className="mb-10"
                drift="subtle"
              />
            ) : null}

            <div className="border-t border-white/10">
              <Accordion
                type="single"
                collapsible
                value={openItem}
                onValueChange={(v) => setOpenItem(v)}
                className="w-full"
              >
                {faqs.map((item, idx) => {
                  const value = `item-${idx}`;
                  const isOpen = openItem === value;
                  return (
                    <AccordionItem
                      key={value}
                      value={value}
                      className="border-b border-white/10"
                    >
                      <AccordionTrigger
                        className={cn(
                          "group flex w-full items-center justify-between py-6 text-left",
                          "text-[18px] font-medium text-white/95 hover:no-underline",
                          "data-[state=open]:text-white"
                        )}
                      >
                        <span className="pr-6">{item.q}</span>
                        <span className="ml-auto shrink-0">
                          <PlusXIcon open={isOpen} />
                        </span>
                      </AccordionTrigger>

                      <AccordionContent className="pb-7 pt-1 text-[14.5px] leading-6 text-white/70">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
