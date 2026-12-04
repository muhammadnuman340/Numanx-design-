/* NumanX motion helpers. No dependencies. Load with <script src="js/motion.js" defer>. */
(() => {
  document.documentElement.classList.remove("no-js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll reveal + masked images, staggered per parent, each runs once
  const targets = document.querySelectorAll(".reveal, .mask");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty("--i", i);
        e.target.classList.add("is-visible");
        obs.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    targets.forEach((el) => io.observe(el));
  }

  // Kinetic headline: number its lines for the stagger
  document.querySelectorAll(".kinetic").forEach((h) =>
    h.querySelectorAll(".line > span").forEach((s, i) => s.style.setProperty("--i", i)));

  // Magnetic CTA: drift up to 6px toward a mouse pointer
  if (!reduce && matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        b.style.setProperty("--mx", (dx * 6).toFixed(1) + "px");
        b.style.setProperty("--my", (dy * 4).toFixed(1) + "px");
      });
      b.addEventListener("pointerleave", () => { b.style.removeProperty("--mx"); b.style.removeProperty("--my"); });
    });
  }

  // Accordion
  document.querySelectorAll(".acc-item").forEach((item) => {
    const head = item.querySelector(".acc-head");
    head.setAttribute("aria-expanded", item.dataset.open === "true");
    head.addEventListener("click", () => {
      const open = item.dataset.open !== "true";
      item.dataset.open = open;
      head.setAttribute("aria-expanded", open);
    });
  });

  // Tabs with sliding underline
  document.querySelectorAll(".tabs").forEach((tabs) => {
    const bar = tabs.querySelector(".bar");
    const all = [...tabs.querySelectorAll(".tab")];
    const move = (t) => { bar.style.setProperty("--x", t.offsetLeft + "px"); bar.style.setProperty("--w", t.offsetWidth + "px"); };
    const pick = (t) => {
      all.forEach((x) => {
        const on = x === t;
        x.setAttribute("aria-selected", on);
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      move(t);
    };
    all.forEach((t, i) => {
      t.addEventListener("click", () => pick(t));
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { const n = all[(i + d + all.length) % all.length]; pick(n); n.focus(); }
      });
    });
    pick(all.find((t) => t.getAttribute("aria-selected") === "true") || all[0]);
    addEventListener("resize", () => move(tabs.querySelector('[aria-selected="true"]')));
  });

  // Before / after scrubber: drag, click, or arrow keys
  document.querySelectorAll(".ba-scrub").forEach((box) => {
    const handle = box.querySelector(".handle");
    let pos = 50;
    const set = (p) => {
      pos = Math.max(0, Math.min(100, p));
      box.style.setProperty("--pos", pos + "%");
      handle.setAttribute("aria-valuenow", Math.round(pos));
    };
    const fromX = (x) => { const r = box.getBoundingClientRect(); set(((x - r.left) / r.width) * 100); };
    box.addEventListener("pointerdown", (e) => { box.setPointerCapture(e.pointerId); fromX(e.clientX); });
    box.addEventListener("pointermove", (e) => { if (box.hasPointerCapture(e.pointerId)) fromX(e.clientX); });
    handle.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 10 : 2;
      if (e.key === "ArrowLeft") { set(pos - step); e.preventDefault(); }
      if (e.key === "ArrowRight") { set(pos + step); e.preventDefault(); }
      if (e.key === "Home") set(0);
      if (e.key === "End") set(100);
    });
    set(50);
  });
})();
