document.documentElement.classList.add("js");

// Remote product photos fall back to our own illustration if they fail to load
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  const useFallback = () => {
    if (img.src.endsWith(img.dataset.fallback)) return;
    img.src = img.dataset.fallback;
    img.alt = "Illustration of a coconut water bottle (product photo unavailable)";
    const cap = img.closest("figure")?.querySelector("figcaption");
    if (cap) cap.textContent = "Our own illustration, shown because the product photo could not load.";
  };
  img.addEventListener("error", useFallback);
  if (img.complete && img.naturalWidth === 0) useFallback();
});

// Mobile menu toggle
const toggle = document.querySelector(".nav__toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Highlight the nav link of the section in view
const navLinks = [...links.querySelectorAll("a")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// Reveal content as it enters the viewport (CSS skips this under reduced motion)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Contact form: validate inline, then open the visitor's mail app (static site, no backend)
// TODO: verify: replace studio@example.com with your real studio email (also in index.html)
const STUDIO_EMAIL = "studio@example.com";
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  [["f-name", "e-name"], ["f-msg", "e-msg"]].forEach(([fieldId, errId]) => {
    const field = document.getElementById(fieldId);
    const empty = !field.value.trim();
    field.setAttribute("aria-invalid", empty);
    document.getElementById(errId).hidden = !empty;
    if (empty) ok = false;
  });
  if (!ok) return;
  const data = new FormData(form);
  const subject = encodeURIComponent("Malee Coco page: message from " + data.get("name"));
  const body = encodeURIComponent(data.get("message"));
  window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
});
