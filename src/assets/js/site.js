// Phone menu
(() => {
  const toggle = document.querySelector(".index__toggle");
  const menu = document.getElementById("index-menu");
  if (!toggle || !menu) return;
  const root = document.documentElement;

  const setOpen = (open, { returnFocus = true } = {}) => {
    toggle.setAttribute("aria-expanded", String(open));
    root.classList.toggle("menu-open", open);
    if (open) menu.querySelector("a")?.focus();
    else if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) setOpen(false);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false, { returnFocus: false });
  });
  matchMedia("(min-width: 60em)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false, { returnFocus: false });
  });
})();

// Underline the menu item for the section on screen.
(() => {
  // Only links to sections on this page (the menu points at /home/#work etc.)
  const links = [...document.querySelectorAll(".index__menu a")].filter((a) => a.hash && a.pathname === location.pathname);
  const sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  const visible = new Set();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      const current = sections.find((s) => visible.has(s));
      links.forEach((a) => a.classList.toggle("is-current", !!current && a.hash === `#${current.id}`));
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );
  sections.forEach((s) => io.observe(s));
})();

// Floating "Get in touch": hidden while the intro, the form or the footer is on screen.
(() => {
  const cta = document.querySelector(".float-cta");
  const watch = [document.querySelector(".intro"), document.getElementById("contact"), document.querySelector(".foot")].filter(Boolean);
  if (!cta || !watch.length) return;
  const onScreen = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
    cta.classList.toggle("is-hidden", onScreen.size > 0);
  });
  watch.forEach((el) => io.observe(el));
})();

// Enquiry form: send without leaving the page. Goes to the shared inquiry router
// (Google Apps Script), which emails a readable enquiry to Gmail labelled "Casa Sera".
const ENQUIRY_ENDPOINT = "https://script.google.com/macros/s/AKfycbwneZda57copa8LvqxqCrbJ3WWQylRJTDhCzmtP1dHLdz9bg-Sb5_5k3a7uyC8Jymel/exec";
(() => {
  const form = document.getElementById("enquiry");
  const done = document.querySelector(".form__done");
  if (!form || !done) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    try {
      const data = new FormData(form);
      if (data.get("bot-field")) throw new Error("bot");
      const payload = { Source: "casasera" };
      data.forEach((v, k) => { if (k !== "form-name" && k !== "bot-field") payload[k] = v; });
      // the script can't answer cross-origin, so this only fails if the network does
      await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      form.hidden = true;
      done.hidden = false;
      done.focus?.();
    } catch {
      button.disabled = false;
      alert("Sorry, that didn't send. Please email us instead.");
    }
  });
})();

// Super 8 loops: play while on screen, respect reduced motion, always pausable.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".reel").forEach((reel) => {
    const video = reel.querySelector("video");
    const button = reel.querySelector(".reel__toggle");
    let userPaused = still;

    const label = () => (button.textContent = video.paused ? "Play" : "Pause");
    video.addEventListener("play", label);
    video.addEventListener("pause", label);

    button.addEventListener("click", () => {
      userPaused = !video.paused;
      if (userPaused) video.pause();
      else video.play().catch(() => {});
    });

    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) {
          video.preload = "auto";
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    ).observe(video);
  });
})();
