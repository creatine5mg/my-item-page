"use client";

import { AnimatePresence, motion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { sections } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("product");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const links = sections.map(([id, label]) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "true" : undefined}
        className={`relative block rounded-full px-4 py-2 font-semibold transition-colors ${
          active === id ? "text-jungle" : "text-coconut/75 hover:text-coconut"
        }`}
      >
        {active === id && (
          <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-mint" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
        )}
        {label}
      </a>
    </li>
  ));

  return (
    <header className="nav sticky top-0 z-50 border-b border-coconut/10 bg-jungle/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5">
        <a href="#product" className="display text-2xl font-extrabold tracking-tight">
          Malee <span className="text-mint">Coco</span>
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="nav__links isolate flex gap-1">{links}</ul>
        </nav>
        <button
          className="nav__toggle grid h-11 w-11 place-items-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <List size={26} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-links"
            aria-label="Sections"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-coconut/10 bg-jungle px-4 pb-4 md:hidden"
          >
            <ul className="nav__links isolate flex flex-col gap-1 pt-2">{links}</ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
