/* NumanX Ultra motion pack. Opt-in, no dependencies.
   Load after js/motion.js: <script src="js/motion-ultra.js" defer></script> */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const once = (els, fn, opts = { threshold: 0.2 }) => {
    if (!els.length) return;
    if (reduce || !("IntersectionObserver" in window)) return els.forEach(fn);
    const io = new IntersectionObserver((entries, obs) => entries.forEach((e) => {
      if (e.isIntersecting) { fn(e.target); obs.unobserve(e.target); }
    }), opts);
    els.forEach((el) => io.observe(el));
  };
  const show = (el) => el.classList.add("is-visible");
  let ticking = false; const onScroll = [];
  const loop = () => { ticking = false; onScroll.forEach((f) => f()); };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(loop); } }, { passive: true });
  addEventListener("resize", () => requestAnimationFrame(loop));

  /* [T2] Letter split: words stay unbroken, screen readers get the whole text */
  $$(".split").forEach((el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    let c = 0;
    el.innerHTML = text.split(" ").map((w) =>
      `<span class="w" aria-hidden="true">${[...w].map((ch) =>
        `<span class="ch" style="--c:${c++}">${ch.replace(/[&<>"']/g, (m) => `&#${m.charCodeAt(0)};`)}</span>`).join("")}</span>`).join(" ");
  });
  once($$(".split, .mark, .outline"), show, { threshold: 0.4 });

  /* [T2] Rotating words */
  $$(".rotator[data-words]").forEach((el) => {
    const words = el.dataset.words.split(",").map((w) => w.trim()).filter(Boolean);
    el.setAttribute("aria-label", words.join(", "));
    el.innerHTML = `<span aria-hidden="true">${words[0]}</span>`;
    if (reduce || words.length < 2) return;
    let i = 0, visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(el);
    setInterval(() => {
      if (!visible || document.hidden) return;
      const cur = el.firstElementChild;
      i = (i + 1) % words.length;
      const next = document.createElement("span");
      next.setAttribute("aria-hidden", "true");
      next.className = "pre"; next.textContent = words[i];
      el.append(next);
      cur.classList.add("out");
      requestAnimationFrame(() => requestAnimationFrame(() => next.classList.remove("pre")));
      setTimeout(() => cur.remove(), 500);
    }, 2400);
  });

  /* [T1] Scroll progress */
  $$(".progress").forEach((bar) => onScroll.push(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
  }));

  /* [T2] Colour scroll: the section in the middle of the screen sets the page colour */
  const cs = document.querySelector(".color-scroll");
  if (cs) {
    const secs = $$("[data-bg]", cs);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      cs.style.setProperty("--page-bg", e.target.dataset.bg);
      cs.style.setProperty("--page-ink", e.target.dataset.ink || "");
      if (!e.target.dataset.ink) cs.style.removeProperty("--page-ink");
    }), { rootMargin: "-50% 0px -50% 0px" });
    secs.forEach((s) => io.observe(s));
  }

  /* [T2] Split sticky: the step in the middle of the screen picks the picture */
  $$(".split-sticky").forEach((box) => {
    const media = $$(".ss-media > *", box), steps = $$(".ss-steps > *", box);
    const pick = (i) => { media.forEach((m, j) => m.classList.toggle("on", j === i)); steps.forEach((s, j) => s.classList.toggle("on", j === i)); };
    pick(0);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) pick(steps.indexOf(e.target));
    }), { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
  });

  /* [T2] Snap row buttons and arrow keys */
  $$("[data-snap]").forEach((ctrl) => {
    const row = document.getElementById(ctrl.dataset.snap);
    if (!row) return;
    const step = () => (row.firstElementChild?.offsetWidth || 300) + 16;
    ctrl.querySelector("[data-dir='-1']")?.addEventListener("click", () => row.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
    ctrl.querySelector("[data-dir='1']")?.addEventListener("click", () => row.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
    row.tabIndex = 0;
    row.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { row.scrollBy({ left: step() }); e.preventDefault(); }
      if (e.key === "ArrowLeft") { row.scrollBy({ left: -step() }); e.preventDefault(); }
    });
  });

  /* [T3] Pinned sideways gallery (desktop mouse only) */
  if (mouse && !reduce) $$(".pin-x").forEach((sec) => {
    const track = sec.querySelector(".pin-track");
    sec.classList.add("on");
    const size = () => {
      const extra = Math.max(0, track.scrollWidth - innerWidth);
      sec.style.height = innerHeight + extra + "px";
      return extra;
    };
    let extra = size();
    addEventListener("resize", () => { extra = size(); });
    onScroll.push(() => {
      const top = sec.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / (extra || 1)));
      track.style.setProperty("--tx", (-p * extra).toFixed(1) + "px");
    });
  });

  /* [T2] Full-screen menu: <button data-menu="id"> opens <dialog class="menu-overlay" id="id"> */
  $$("dialog.menu-overlay").forEach((d) => {
    $$("nav a", d).forEach((a, i) => a.style.setProperty("--n", i));
    const close = () => {
      d.classList.remove("open");
      setTimeout(() => d.close(), reduce ? 0 : 260);
    };
    d.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    d.addEventListener("click", (e) => { if (e.target.closest("[data-close], nav a")) close(); });
    $$(`[data-menu="${d.id}"]`).forEach((b) => b.addEventListener("click", () => {
      d.showModal();
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("open")));
    }));
  });

  /* [T2] Marquee: duplicate items once so the loop is seamless */
  $$(".marquee-track").forEach((t) => {
    if (reduce) return;
    [...t.children].forEach((c) => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); k.querySelectorAll("a,button").forEach((x) => x.tabIndex = -1); t.append(k); });
  });

  /* [T2] Count-up: counts from 0 to the number already in the HTML */
  once($$(".count"), (el) => {
    const raw = el.textContent.trim();
    const to = parseFloat(raw.replace(/[^\d.]/g, ""));
    if (!isFinite(to) || reduce) return;
    const dec = (raw.split(".")[1] || "").replace(/\D/g, "").length;
    const pre = raw.match(/^[^\d]*/)[0], post = raw.match(/[^\d.,]*$/)[0];
    el.setAttribute("aria-label", raw);
    const t0 = performance.now(), dur = 1300;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - p, 3));
      el.textContent = pre + v.toLocaleString("en", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + post;
      if (p < 1) requestAnimationFrame(tick); else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });

  /* [T3] Particles: <canvas class="particles" data-kind="steam|petals|dust"> */
  $$("canvas.particles").forEach((cv) => {
    if (reduce) return;
    const ctx = cv.getContext("2d"), kind = cv.dataset.kind || "dust";
    const color = cv.dataset.color || getComputedStyle(cv).color || "#fff";
    let W, H, dpr, parts = [], run = false, raf;
    const n = () => Math.round(Math.min(60, (W * H) / 14000));
    const make = (y) => ({
      x: Math.random() * W, y: y ?? Math.random() * H,
      r: kind === "steam" ? 40 + Math.random() * 60 : kind === "petals" ? 4 + Math.random() * 5 : 1 + Math.random() * 2.2,
      vx: (Math.random() - .5) * .3, vy: kind === "petals" ? .3 + Math.random() * .5 : -(.2 + Math.random() * .5),
      a: Math.random() * Math.PI * 2, life: Math.random()
    });
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: n() }, () => make());
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        p.a += .01; p.life += .002;
        p.x += p.vx + Math.sin(p.a) * (kind === "petals" ? .6 : .2);
        p.y += p.vy;
        if (p.y < -60 || p.y > H + 60 || p.x < -60 || p.x > W + 60) parts[i] = make(kind === "petals" ? -20 : H + 20);
        if (kind === "steam") {
          // soft puff: radial fade, fades in and out as it rises
          const fade = Math.max(0, Math.min(1, (H - p.y) / (H * .25))) * Math.max(0, Math.min(1, p.y / (H * .35)));
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          g.addColorStop(0, color); g.addColorStop(1, "transparent");
          ctx.globalAlpha = .07 * fade; ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          p.r += .04;
          return;
        }
        ctx.fillStyle = color;
        ctx.globalAlpha = kind === "petals" ? .7 : .5;
        ctx.beginPath();
        if (kind === "petals") ctx.ellipse(p.x, p.y, p.r, p.r * .55, p.a, 0, Math.PI * 2);
        else ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (run) raf = requestAnimationFrame(draw);
    };
    size(); addEventListener("resize", size);
    new IntersectionObserver(([e]) => {
      run = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf); if (run) raf = requestAnimationFrame(draw);
    }).observe(cv);
    document.addEventListener("visibilitychange", () => { run = !document.hidden; cancelAnimationFrame(raf); if (run) raf = requestAnimationFrame(draw); });
  });

  /* [T3] Orbit: spread items evenly */
  $$(".orbit").forEach((o) => {
    const items = $$(".orbit-item", o);
    items.forEach((it, i) => it.style.setProperty("--a", (360 / items.length) * i + "deg"));
  });

  /* [T3] Cut-out depth: word and subject drift in opposite directions */
  if (!reduce) $$(".cutout").forEach((box) => {
    const word = box.querySelector(".cutout-word"), fg = box.querySelector(".cutout-fg");
    onScroll.push(() => {
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      if (word) word.style.transform = `translate3d(0,${(p * 50).toFixed(1)}px,0)`;
      if (fg) fg.style.transform = `translate3d(0,${(p * -40).toFixed(1)}px,0) scale(${(1 + Math.max(0, -p) * .06).toFixed(3)})`;
    });
  });

  /* [T3] Stacking cards: shrink the card the next one covers */
  $$(".stack").forEach((st) => {
    const cards = $$(".stack-card", st);
    cards.forEach((c, i) => c.style.setProperty("--n", i));
    if (reduce) return;
    onScroll.push(() => cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
      c.style.setProperty("--s", (1 - p * .06).toFixed(3));
    }));
  });

  /* [T3] Tilt cards (mouse only) */
  if (mouse && !reduce) $$(".tilt3d").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.classList.add("live");
      c.style.setProperty("--ry", (((e.clientX - r.left) / r.width - .5) * 12).toFixed(2) + "deg");
      c.style.setProperty("--rx", (((e.clientY - r.top) / r.height - .5) * -12).toFixed(2) + "deg");
    });
    c.addEventListener("pointerleave", () => { c.classList.remove("live"); c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); });
  });

  /* [T3] Cursor follower: add class "has-cursor" to <body> */
  if (mouse && !reduce && document.body.classList.contains("has-cursor")) {
    const dot = document.createElement("div");
    dot.className = "nx-cursor"; dot.setAttribute("aria-hidden", "true");
    document.body.append(dot);
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; dot.classList.toggle("big", !!e.target.closest("a,button,[role=button]")); }, { passive: true });
    const follow = () => {
      cx += (x - cx) * .2; cy += (y - cy) * .2;
      dot.style.setProperty("--cx", cx.toFixed(1) + "px"); dot.style.setProperty("--cy", cy.toFixed(1) + "px");
      requestAnimationFrame(follow);
    };
    follow();
  }

  loop();
})();
