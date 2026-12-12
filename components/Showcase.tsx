"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Cube } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { asset, certifications, variants, type VariantId } from "@/lib/data";

/** Counts up the number inside a label value like "800 mg" when it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!m || !inView) return;
    if (reduce) return setN(Number(m[1]));
    const c = animate(0, Number(m[1]), { duration: 1.2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {n}
      <span className="text-[.45em] font-semibold">{m[2]}</span>
    </span>
  );
}

/** Product card with a gentle 3D tilt that follows the pointer. */
function TiltCard({ id, onSpin }: { id: VariantId; onSpin: (v: VariantId) => void }) {
  const v = variants[id];
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  return (
    <motion.article
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-[auto_1fr] gap-6 rounded-[28px] bg-jungle-2 p-6 md:p-8"
    >
      <div className="relative w-28 md:w-36">
        <div className="absolute inset-x-0 bottom-2 h-1/2 rounded-full blur-2xl" style={{ background: `${v.accent}66` }} />
        <img src={asset(v.image)} alt={`Malee Coco ${v.name} bottle`} width={450} height={1600} className="relative h-auto w-full drop-shadow-xl" loading="lazy" />
      </div>
      <div className="flex flex-col">
        <h3 className="display text-4xl font-extrabold" style={{ color: v.accent }}>
          {v.name}
        </h3>
        <p className="text-coconut/70">{v.tagline}</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
          {v.label.map((l) => (
            <div key={l.k}>
              <dt className="text-xs text-coconut/60">{l.k}</dt>
              <dd className="display text-3xl font-extrabold">
                <CountUp value={l.v.split(" ").join("")} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm font-semibold" style={{ color: v.accent }}>
          {v.claims.join(". ")}
        </p>
        <p className="mt-2 text-sm text-coconut/70">{v.ingredients}</p>
        <button
          onClick={() => onSpin(id)}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border-2 border-coconut/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-mint hover:text-mint"
        >
          <Cube size={18} weight="bold" /> Spin it in 3D
        </button>
      </div>
    </motion.article>
  );
}

export default function Showcase({ onSpin }: { onSpin: (v: VariantId) => void }) {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-20">
      <h2 className="display text-4xl font-extrabold md:text-6xl">
        Two bottles, <span className="text-mint">one coconut</span>
      </h2>
      <p className="mt-3 max-w-[60ch] text-coconut/75">Numbers per bottle, straight from each nutrition label.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <TiltCard id="original" onSpin={onSpin} />
        <TiltCard id="liposos" onSpin={onSpin} />
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-3">
        <p className="mr-2 font-semibold text-coconut/70">Factory certified:</p>
        {certifications.map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-full border border-mint/40 px-4 py-1.5 text-sm text-mint"
          >
            {c}
          </motion.span>
        ))}
      </div>
      <p className="mt-6 text-sm text-coconut/55">
        Sources: bottle labels; <a className="underline" href="https://world.openfoodfacts.org/product/8853333026924" target="_blank" rel="noopener">Open Food Facts</a>;{" "}
        <a className="underline" href="https://www.nationthailand.com/pr-news/40065107" target="_blank" rel="noopener">The Nation (Malee press release)</a>.
      </p>
    </div>
  );
}
