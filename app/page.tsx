"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Showcase from "@/components/Showcase";
import { Buy, Cons, Contact, Footer, Pros, Review } from "@/components/Sections";
import type { VariantId } from "@/lib/data";

export default function Page() {
  const [variant, setVariant] = useState<VariantId>("original");
  const spin = (v: VariantId) => {
    setVariant(v);
    document.getElementById("product")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <a href="#product" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-jungle">
        Skip to content
      </a>
      <p className="bg-mint px-4 py-1.5 text-center text-sm font-semibold text-jungle">
        Student project for a KMITL course. Not an official Malee website.
      </p>
      <Nav />
      <main>
        <Hero variant={variant} setVariant={setVariant} />
        <section id="details" aria-label="Details">
          <Story />
          <Showcase onSpin={spin} />
        </section>
        <Pros />
        <Cons />
        <Review />
        <Buy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
