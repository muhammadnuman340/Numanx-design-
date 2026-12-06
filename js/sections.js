/* NumanX sections: behaviour for css/sections.css. No dependencies.
   <script src="js/sections.js" defer></script> */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => `&#${m.charCodeAt(0)};`);
  const wa = (num, text) => `https://wa.me/${(num || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

  /* [T2] Smart sticky nav */
  const bar = document.querySelector(".nav-bar");
  if (bar && !reduce) {
    let last = scrollY, ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        bar.classList.toggle("away", y > last && y > 160 && !bar.contains(document.activeElement));
        last = y; ticking = false;
      });
    }, { passive: true });
  }

  /* [T2] Filter grid: <div class="chips" data-filter="grid-id"><button data-cat="all"> … ; cards carry data-cat */
  $$(".chips[data-filter]").forEach((chips) => {
    const grid = document.getElementById(chips.dataset.filter);
    if (!grid) return;
    const btns = $$("button[data-cat]", chips);
    const pick = (cat) => {
      btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === cat));
      [...grid.children].forEach((c) => {
        const show = cat === "all" || (c.dataset.cat || "").split(" ").includes(cat);
        const was = !c.hidden;
        c.hidden = !show;
        if (show && !was && !reduce) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
      });
    };
    btns.forEach((b) => b.addEventListener("click", () => pick(b.dataset.cat)));
    pick((btns.find((b) => b.getAttribute("aria-pressed") === "true") || btns[0]).dataset.cat);
  });

  /* [T2] Masonry lightbox: every .m-tile opens its media large; arrows and Esc work */
  const tiles = $$(".masonry .m-tile");
  if (tiles.length) {
    const lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = `<div class="lb-media"></div><div class="lb-bar"><button type="button" data-d="-1" aria-label="Previous photo">←</button><span class="lb-cap"></span><span><button type="button" data-d="1" aria-label="Next photo">→</button> <button type="button" data-x aria-label="Close">✕</button></span></div>`;
    document.body.append(lb);
    const media = lb.querySelector(".lb-media"), cap = lb.querySelector(".lb-cap");
    let i = 0;
    const show = (n) => {
      i = (n + tiles.length) % tiles.length;
      const t = tiles[i];
      media.style.animation = "none"; void media.offsetWidth; media.style.animation = "";
      const big = t.firstElementChild.cloneNode(true);
      big.style.removeProperty("height"); big.removeAttribute("height");
      media.replaceChildren(big);
      cap.textContent = `${t.dataset.caption || ""} (${i + 1}/${tiles.length})`;
    };
    tiles.forEach((t, n) => t.addEventListener("click", () => { show(n); lb.showModal(); }));
    lb.addEventListener("click", (e) => {
      const d = e.target.closest("[data-d]");
      if (d) return show(i + +d.dataset.d);
      if (e.target.closest("[data-x]") || e.target === lb) lb.close();
    });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(i + 1);
      if (e.key === "ArrowLeft") show(i - 1);
    });
    lb.addEventListener("close", () => tiles[i].focus());
  }

  /* [T2] Stepper: fieldsets .st-step; last step sends the answers to WhatsApp */
  $$(".stepper").forEach((form) => {
    const steps = $$(".st-step", form), prog = form.querySelector(".st-progress i");
    const back = form.querySelector("[data-back]"), next = form.querySelector("[data-next]"), count = form.querySelector(".st-count");
    let k = 0;
    const go = (n) => {
      k = Math.max(0, Math.min(steps.length - 1, n));
      steps.forEach((s, j) => { s.hidden = j !== k; });
      prog?.style.setProperty("--p", ((k + 1) / steps.length).toFixed(3));
      if (count) count.textContent = `Step ${k + 1} of ${steps.length}`;
      back.hidden = k === 0;
      next.textContent = k === steps.length - 1 ? "Send on WhatsApp" : "Next";
      steps[k].querySelector("legend")?.setAttribute("tabindex", "-1");
    };
    back.addEventListener("click", () => { go(k - 1); steps[k].querySelector("legend")?.focus(); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = $$("input,select", steps[k]).find((f) => !f.checkValidity());
      if (bad) { bad.reportValidity(); return; }
      if (k < steps.length - 1) { go(k + 1); steps[k].querySelector("legend")?.focus(); return; }
      const lines = $$("input,select", form).map((f) => `${f.dataset.label || f.name}: ${f.value}`);
      const url = wa(form.dataset.wa, `Booking request\n${lines.join("\n")}`);
      const done = form.querySelector(".st-done");
      if (done) { done.hidden = false; done.querySelector("a").href = url; done.querySelector("a").focus(); }
    });
    go(0);
  });

  /* [T2] Slot picker: builds the next days from today; data-times="5:00 pm, 6:00 pm" */
  $$(".slots").forEach((box) => {
    const days = box.querySelector("[data-days]"), times = box.querySelector("[data-times]"), cta = box.querySelector("[data-book]");
    const n = +(days.dataset.days || 6), closed = (days.dataset.closed || "").split(",").map((s) => s.trim()).filter(Boolean);
    const fmt = new Intl.DateTimeFormat("en", { weekday: "short" }), fmtD = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
    let day = null, time = null;
    const today = new Date();
    days.innerHTML = Array.from({ length: n }, (_, j) => {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + j);
      const wd = fmt.format(d), shut = closed.includes(wd);
      return `<button type="button" class="slot" aria-pressed="false" data-v="${esc(j === 0 ? "Today" : wd + " " + fmtD.format(d))}" ${shut ? "disabled" : ""}>${j === 0 ? "Today" : esc(wd)}<small>${shut ? "Closed" : esc(fmtD.format(d))}</small></button>`;
    }).join("");
    times.innerHTML = times.dataset.times.split(",").map((t) => `<button type="button" class="slot" aria-pressed="false" data-v="${esc(t.trim())}">${esc(t.trim())}</button>`).join("");
    const update = () => {
      const ok = day && time;
      cta.setAttribute("aria-disabled", !ok);
      cta.textContent = ok ? `Book ${time}, ${day}` : "Pick a day and a time";
      cta.href = ok ? wa(box.dataset.wa, `Hi, I'd like to book ${time}, ${day}.`) : "#";
    };
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".slot");
      if (!b || b.disabled) return;
      const group = b.parentElement;
      $$(".slot", group).forEach((x) => x.setAttribute("aria-pressed", x === b));
      if (group === days) day = b.dataset.v; else time = b.dataset.v;
      update();
    });
    update();
  });

  /* [T2] Scroll fill words */
  $$(".scroll-words").forEach((el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((w) => `<span class="sw" aria-hidden="true">${esc(w)}</span>`).join(" ");
    const words = $$(".sw", el);
    if (reduce) return words.forEach((w) => w.classList.add("on"));
    let ticking = false;
    const fill = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (innerHeight * .6 + r.height * .5)));
      const upto = Math.round(p * words.length);
      words.forEach((w, j) => w.classList.toggle("on", j < upto));
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(fill); } }, { passive: true });
    fill();
  });
})();
