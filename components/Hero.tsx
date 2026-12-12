"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ShoppingBag } from "@phosphor-icons/react";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { asset, variants, type VariantId } from "@/lib/data";

const BottleScene = dynamic(() => import("./BottleScene"), { ssr: false });

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero({ variant, setVariant }: { variant: VariantId; setVariant: (v: VariantId) => void }) {
  const reduce = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(hasWebGL()), []);
  // Only render the 3D scene while the hero is on screen
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const heroObserver = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    heroObserver.observe(el);
    return () => heroObserver.disconnect();
  }, []);
  const v = variants[variant];

  const still = (
    <motion.img
      key={v.image}
      src={asset(v.image)}
      alt={`Malee Coco ${v.name} bottle`}
      className="mx-auto h-full max-h-[70vh] w-auto object-contain drop-shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    />
  );

  const word = "COCO".split("");

  return (
    <section ref={sectionRef} id="product" className="relative isolate overflow-hidden" aria-label="Product">
      {/* oversized type behind the bottle */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[8vh] z-0 flex justify-center select-none">
        {word.map((ch, i) => (
          <motion.span
            key={i}
            className="display text-[34vw] font-extrabold leading-none text-jungle-3/70 md:text-[30vw]"
            initial={reduce ? false : { y: "40%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 z-0 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${v.accent}55, transparent 65%)` }}
      />

      <div
        className="absolute inset-x-0 top-0 z-[1] h-[calc(58vh+2.5rem)] md:inset-0 md:h-auto"
        data-testid="hero-visual"
      >
        {webgl === null ? null : webgl ? (
          <SceneBoundary fallback={still}>
            <BottleScene variant={variant} reduce={reduce} eventSource={sectionRef} active={onScreen} />
          </SceneBoundary>
        ) : (
          <div className="flex h-full items-center justify-center pt-10">{still}</div>
        )}
      </div>

      <div className="relative z-[2] mx-auto grid min-h-[calc(100dvh-4rem)] max-w-[1240px] grid-cols-1 items-center gap-6 px-5 py-10 md:grid-cols-[1fr_1.1fr_0.8fr]">
        <motion.div
          className="order-2 md:order-1"
          initial={reduce ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="display text-5xl font-extrabold md:text-7xl">
            Malee
            <br />
            <span className="text-mint">Coco</span>
          </h1>
          <p className="mt-5 max-w-[30ch] text-lg text-coconut/80">
            100% coconut water from Thailand. 60 kcal a bottle, in two versions.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#buy"
              className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 font-semibold text-jungle transition-transform hover:-translate-y-0.5 active:scale-[.98]"
            >
              <ShoppingBag size={20} weight="bold" /> Where to buy
            </a>
            <a
              href="#details"
              className="inline-flex items-center gap-2 rounded-full border-2 border-coconut/30 px-6 py-3 font-semibold transition-colors hover:border-mint hover:text-mint"
            >
              <ArrowDown size={20} weight="bold" /> The story
            </a>
          </div>
        </motion.div>

        {/* spacer: on desktop the 3D scene fills the whole hero behind the text */}
        <div className="order-1 h-[58vh] md:order-2 md:h-auto" aria-hidden />

        <motion.div
          className="order-3 flex flex-col gap-3 md:items-end"
          initial={reduce ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-semibold text-coconut/70" id="variant-label">
            Pick a bottle
          </p>
          <div role="radiogroup" aria-labelledby="variant-label" className="isolate flex gap-2 rounded-full bg-jungle-2 p-1.5">
            {(Object.keys(variants) as VariantId[]).map((id) => (
              <button
                key={id}
                role="radio"
                aria-checked={variant === id}
                onClick={() => setVariant(id)}
                className={`relative rounded-full px-5 py-2.5 font-semibold transition-colors ${
                  variant === id ? "text-jungle" : "text-coconut/80 hover:text-coconut"
                }`}
              >
                {variant === id && (
                  <motion.span layoutId="variant-pill" className="absolute inset-0 -z-10 rounded-full" style={{ background: variants[id].accent }} />
                )}
                <span className="relative">{variants[id].name}</span>
              </button>
            ))}
          </div>
          <p className="max-w-[24ch] text-sm text-coconut/65 md:text-right">{variants[variant].tagline}. Drag your pointer to tilt it.</p>
        </motion.div>
      </div>
    </section>
  );
}
