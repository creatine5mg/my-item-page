"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Drop,
  EnvelopeSimple,
  Heartbeat,
  Lightning,
  Plant,
  SealCheck,
  Star,
  Storefront,
  WarningCircle,
} from "@phosphor-icons/react";
import { useState } from "react";
import Coco from "./Coco";
import { cons, pros, reviews, STUDIO_EMAIL, stores } from "@/lib/data";

const icons = { Drop, Lightning, Heartbeat, Plant, SealCheck, Storefront };
const ease = [0.16, 1, 0.3, 1] as const;
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, delay: i * 0.07, ease },
});

export function Pros() {
  return (
    <section id="pros" className="weave py-24">
      <div className="mx-auto max-w-[1240px] px-5">
        <motion.h2 {...rise()} className="display text-5xl font-extrabold md:text-7xl">
          Why we <span className="text-mint">like it</span>
        </motion.h2>
        <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {pros.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <motion.li key={p.title} {...rise(i)} className="group flex gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mint text-jungle transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={28} weight="duotone" />
                </span>
                <div>
                  <h3 className="display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-coconut/70">{p.body}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Cons() {
  return (
    <section id="cons" className="py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 md:grid-cols-[1fr_auto]">
        <div>
          <motion.h2 {...rise()} className="display text-5xl font-extrabold md:text-7xl">
            Worth <span className="text-warn">knowing</span>
          </motion.h2>
          <ul className="mt-10 max-w-[680px]">
            {cons.map((c, i) => (
              <motion.li key={c.title} {...rise(i)} className="flex items-start gap-4 border-coconut/10 py-5 [&+&]:border-t">
                <WarningCircle size={28} weight="duotone" className="mt-0.5 shrink-0 text-warn" />
                <p>
                  <strong className="font-semibold">{c.title}.</strong> <span className="text-coconut/75">{c.body}</span>
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
        <Coco pose="think" className="mx-auto w-40 md:w-56" />
      </div>
    </section>
  );
}

export function Review() {
  const [main, ...rest] = reviews;
  return (
    <section id="review" className="weave py-24">
      {/* TODO: verify: review quotes are placeholders until the studio's real taste test */}
      <div className="mx-auto max-w-[1240px] px-5">
        <div className="flex items-end justify-between gap-6">
          <motion.h2 {...rise()} className="display text-5xl font-extrabold md:text-7xl">
            Our taste <span className="text-mint">test</span>
          </motion.h2>
          <Coco pose="wave" className="hidden w-32 shrink-0 md:block" />
        </div>
        <p className="mt-3 text-coconut/70">Opinions from the three of us, not customer reviews.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          <motion.figure {...rise()} className="row-span-2 flex flex-col justify-center rounded-[28px] bg-mint p-8 text-jungle md:p-12">
            <Stars n={main.stars} />
            <blockquote className="display mt-4 text-3xl font-semibold leading-tight md:text-4xl">“{main.quote}”</blockquote>
            <figcaption className="mt-6 font-semibold">
              {main.who}, {main.role}
            </figcaption>
          </motion.figure>
          {rest.map((r, i) => (
            <motion.figure key={r.who} {...rise(i + 1)} className="rounded-[28px] bg-jungle p-7">
              <Stars n={r.stars} />
              <blockquote className="mt-3 text-xl">“{r.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-coconut/70">
                {r.who}, {r.role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <p className="flex gap-1 text-[#f2b33d]" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={22} weight={i < n ? "fill" : "regular"} />
      ))}
    </p>
  );
}

export function Buy() {
  return (
    <section id="buy" className="py-24">
      <div className="mx-auto max-w-[1240px] px-5">
        <motion.h2 {...rise()} className="display text-5xl font-extrabold md:text-7xl">
          Where to <span className="text-mint">buy</span>
        </motion.h2>
        <p className="mt-3 text-coconut/70">We don't sell anything. These go to real stores.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stores.map((s, i) => (
            <motion.a
              key={s.name}
              {...rise(i)}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              href={s.href}
              target="_blank"
              rel="noopener"
              className="group flex min-h-40 flex-col justify-between rounded-[28px] border border-coconut/10 bg-jungle-2 p-6 transition-colors hover:border-mint"
            >
              <ArrowUpRight size={28} className="self-end text-mint transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              <span>
                <span className="display block text-3xl font-extrabold">{s.name}</span>
                <span className="text-sm text-coconut/65">{s.note}</span>
              </span>
            </motion.a>
          ))}
        </div>
        <p className="mt-5 text-sm text-coconut/55">Prices and stock change, so check the store.</p>
      </div>
    </section>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<{ name?: boolean; message?: boolean }>({});
  const [ready, setReady] = useState(false);
  const field =
    "w-full rounded-2xl border bg-jungle px-4 py-3 text-base text-coconut outline-none transition-colors focus:border-mint";
  return (
    <section id="contact" className="weave py-24">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:grid-cols-2">
        <div>
          <motion.h2 {...rise()} className="display text-5xl font-extrabold md:text-7xl">
            Say <span className="text-mint">hi</span>
          </motion.h2>
          <p className="mt-4 max-w-[40ch] text-coconut/75">Questions about this page or our studio? Send us a message.</p>
          {/* TODO: verify: STUDIO_EMAIL is a placeholder (lib/data.ts) */}
          <p className="mt-6 flex items-center gap-2">
            <EnvelopeSimple size={22} className="text-mint" />
            <a className="underline" href={`mailto:${STUDIO_EMAIL}`}>
              {STUDIO_EMAIL}
            </a>
          </p>
          <p className="mt-2 text-sm text-coconut/55">For questions about the drink itself, please contact Malee Group.</p>
          <Coco pose="wave" className="mt-8 w-36" />
        </div>
        <form
          id="contact-form"
          noValidate
          className="flex flex-col gap-5 rounded-[28px] bg-jungle-2 p-6 md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            const name = String(d.get("name") || "").trim();
            const message = String(d.get("message") || "").trim();
            const errs = { name: !name, message: !message };
            setErrors(errs);
            if (errs.name || errs.message) return;
            setReady(true);
            window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent("Malee Coco page: message from " + name)}&body=${encodeURIComponent(message)}`;
          }}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="f-name" className="font-semibold">Name</label>
            <input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} className={`${field} ${errors.name ? "border-warn" : "border-coconut/25"}`} />
            {errors.name && <p id="e-name" className="text-sm text-warn">Please add your name.</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="f-msg" className="font-semibold">Message</label>
            <textarea id="f-msg" name="message" rows={5} aria-invalid={!!errors.message} className={`${field} ${errors.message ? "border-warn" : "border-coconut/25"}`} />
            {errors.message && <p id="e-msg" className="text-sm text-warn">Please write a message.</p>}
          </div>
          <motion.button whileTap={{ scale: 0.97 }} type="submit" className="rounded-full bg-mint px-6 py-3.5 font-semibold text-jungle">
            Send message
          </motion.button>
          {ready && <p className="text-sm text-coconut/70">Your mail app should open. If not, email us at {STUDIO_EMAIL}.</p>}
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#061a14] py-12 text-sm text-coconut/70">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5">
        <p>
          <strong className="text-coconut">Student project.</strong> Made by a 3-person studio for the Agentic Software course, KMITL. Not affiliated with or endorsed by Malee Group.
          "Malee", "Malee Coco", "Liposos" and the bottle designs are trademarks of their owners; bottle images are used only to identify the product.
        </p>
        <p>
          Nutrition data from the bottle labels and{" "}
          <a className="underline" href="https://world.openfoodfacts.org/product/8853333026924" target="_blank" rel="noopener">Open Food Facts</a> (ODbL).
        </p>
        <a href="#product" className="w-fit underline">Back to top</a>
      </div>
    </footer>
  );
}
