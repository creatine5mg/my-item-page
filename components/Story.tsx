"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { story } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

/** Scroll-driven story: a pinned horizontal pan on desktop, a plain stack on mobile or reduced motion. */
export default function Story() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const w = wrap.current!;
      const t = track.current!;
      const distance = () => Math.max(0, t.scrollWidth - w.clientWidth);
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: w,
          start: "top top+=64",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      // each big number scales up as its panel arrives
      gsap.utils.toArray<HTMLElement>(".story-big").forEach((el) => {
        gsap.from(el, { scale: 0.6, opacity: 0.2, ease: "none", scrollTrigger: { trigger: w, start: "top top+=64", end: () => `+=${distance()}`, scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} className="relative overflow-hidden" aria-label="How it's made, in four facts">
      <div ref={track} className="flex w-full flex-col gap-6 px-5 py-8 md:h-[calc(100dvh-4rem)] md:w-max md:flex-row md:items-center md:gap-10 md:px-[8vw]">
        <div className="shrink-0 md:w-[34vw]">
          <h2 className="display text-5xl font-extrabold md:text-7xl">
            From the palm
            <br />
            to the <span className="text-mint">bottle</span>
          </h2>
          <p className="mt-4 max-w-[36ch] text-coconut/75">Four facts from Malee's own published info and the bottle label.</p>
        </div>
        {story.map((s) => (
          <article
            key={s.title}
            className="weave flex shrink-0 flex-col justify-end rounded-[28px] border border-coconut/10 p-8 md:h-[62vh] md:w-[min(46vw,560px)]"
          >
            <p className="story-big display origin-bottom-left text-[22vw] font-extrabold text-mint md:text-[11vw]">{s.big}</p>
            <h3 className="display mt-2 text-3xl font-semibold">{s.title}</h3>
            <p className="mt-3 max-w-[40ch] text-coconut/80">{s.body}</p>
            <p className="mt-4 text-xs text-coconut/50">Source: {s.source}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
