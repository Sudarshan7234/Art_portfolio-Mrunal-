(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const qs = new URLSearchParams(location.search);
  const ARROW = "→";

  /* ---------- preloader (once per session) ---------- */
  const pre = document.createElement("div");
  pre.className = "preloader";
  pre.innerHTML = `<div class="brand">${SITE.name}</div><div class="count">0</div>`;
  let seen = false;
  try { seen = sessionStorage.getItem("pre") === "1"; } catch (e) {}
  if (!seen && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.prepend(pre);
    let n = 0;
    const c = $(".count", pre);
    const t = setInterval(() => {
      n += Math.ceil(Math.random() * 9);
      if (n >= 100) { n = 100; clearInterval(t); setTimeout(() => { pre.classList.add("done"); startReveal(); setTimeout(() => pre.remove(), 1200); }, 250); }
      c.textContent = n;
    }, 45);
    try { sessionStorage.setItem("pre", "1"); } catch (e) {}
  } else { setTimeout(startReveal, 50); }

  /* ---------- header / footer ---------- */
  const links = [["Home", "index.html"], ["About", "index.html#about"], ["Works", "work.html"], ["Blog", "blog.html"]];
  const activeMap = { home: "Home", work: "Works", detail: "Works", blog: "Blog", post: "Blog" };
  const header = document.createElement("header");
  header.className = "header";
  header.innerHTML = `<div class="in">
    <a class="logo" href="index.html"><i></i>${SITE.name.split(" ")[0]}</a>
    <nav class="nav">${links.map(l => `<a href="${l[1]}" class="${activeMap[page] === l[0] ? "active" : ""}">${l[0]}</a>`).join("")}</nav>
    <a class="btn cta" href="index.html#contact"><span>Get in touch</span><b class="arr">${ARROW}</b></a>
    <button class="burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>`;
  document.body.prepend(header);
  const mm = document.createElement("div");
  mm.className = "mobile-menu";
  mm.innerHTML = `<nav>${[...links, ["Contact", "index.html#contact"]].map(l => `<a href="${l[1]}">${l[0]}</a>`).join("")}</nav><small>${SITE.email}</small>`;
  document.body.append(mm);
  const burger = $(".burger", header);
  const toggle = open => { burger.classList.toggle("open", open); mm.classList.toggle("open", open); document.body.style.overflow = open ? "hidden" : ""; };
  burger.addEventListener("click", () => toggle(!mm.classList.contains("open")));
  $$("a", mm).forEach(a => a.addEventListener("click", () => toggle(false)));

  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("scrolled", y > 30);
    header.classList.toggle("hide", y > lastY && y > 400 && !mm.classList.contains("open"));
    lastY = y;
  }, { passive: true });

  const foot = document.createElement("footer");
  foot.className = "footer";
  foot.innerHTML = `<div class="wrap">
    <div class="top"><div><h2>Let's make something <em>beautiful</em>.</h2><p>Art direction, UI/UX and illustration. Always happy to talk, even early.</p></div>
    <a class="mail" href="mailto:${SITE.email}">${SITE.email}</a></div>
    <div class="cols">
      <div><h4>Main</h4><ul><li><a href="index.html">Home</a></li><li><a href="work.html">Works</a></li><li><a href="index.html#service">Services</a></li></ul></div>
      <div><h4>Links</h4><ul><li><a href="index.html#about">About</a></li><li><a href="blog.html">Blog</a></li><li><a href="index.html#contact">Contact</a></li></ul></div>
      <div><h4>Social</h4><ul><li><a href="${SITE.social.linkedin}">LinkedIn</a></li><li><a href="${SITE.social.x}">X / Twitter</a></li><li><a href="${SITE.social.youtube}">YouTube</a></li></ul></div>
      <div><h4>Studio</h4><ul><li>${SITE.person}</li><li>${SITE.title}</li></ul></div>
    </div>
    <div class="big">Artova</div>
    <div class="copy"><span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span><span>Designed &amp; built with care</span></div>
  </div>`;
  document.body.append(foot);

  /* ---------- templates ---------- */
  const workCard = p => `<a class="work-card reveal" href="work-detail.html?p=${p.slug}" data-cat="${p.cat}">
    <div class="thumb"><img src="${IMG(p.img)}" alt="${p.title} – ${p.cat}" loading="lazy"><span class="tag">${p.cat}</span><span class="go">${ARROW}</span></div>
    <div class="meta"><h3>${p.title}</h3><span>${p.year}</span></div><p>${p.desc}</p></a>`;
  const postRow = p => `<a class="post-row reveal" href="post.html?p=${p.slug}" data-cat="${p.cat}"><span class="cat">${p.cat}</span><h3>${p.title}</h3><span class="ar">${ARROW}</span></a>`;
  const postCard = p => `<a class="post-card reveal" href="post.html?p=${p.slug}" data-cat="${p.cat}"><div class="thumb"><img src="${IMG(p.img)}" alt="${p.title}" loading="lazy"></div><span class="cat">${p.cat} · ${p.date}</span><h3>${p.title}</h3><p>${p.excerpt}</p></a>`;
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  /* ---------- page logic ---------- */
  if (page === "home") {
    put("selected", PROJECTS.slice(0, 4).map(workCard).join(""));
    put("exp", EXPERIENCE.map(e => `<div class="exp reveal"><h3>${e[0]}</h3><p>${e[1]}</p><span class="yr">${e[2]}</span></div>`).join(""));
    put("svc", SERVICES.map((s, i) => `<div class="svc reveal" data-d="${i % 4}"><div class="pic"><img src="${IMG(s.img)}" alt="${s.t}" loading="lazy"></div><h3>${s.t}</h3><p>${s.d}</p><span class="time">${s.time}</span></div>`).join(""));
    put("steps", STEPS.map((s, i) => `<div class="step"><div class="num">0${i + 1}</div><div><h3>${s[0]}</h3><p>${s[1]}</p></div><div class="pic"><img src="${IMG(s[2])}" alt="${s[0]}" loading="lazy"></div></div>`).join(""));
    put("blogrows", POSTS.slice(0, 4).map(postRow).join(""));
    const mq = [...SITE.clients, ...SITE.clients].map(c => `<span>${c}</span>`).join("");
    put("marquee-track", mq);
    put("tools", SITE.tools.map(t => `<span>${t}</span>`).join(""));
    // rotating roles
    const ul = $(".rotator ul");
    if (ul) {
      const items = $$("li", ul);
      ul.appendChild(items[0].cloneNode(true));
      let i = 0;
      setInterval(() => {
        i++; ul.style.transform = `translateY(-${i * (100 / (items.length + 1))}%)`;
        if (i === items.length) setTimeout(() => { ul.style.transition = "none"; ul.style.transform = "translateY(0)"; i = 0; requestAnimationFrame(() => requestAnimationFrame(() => ul.style.transition = "")); }, 820);
      }, 2200);
    }
    // parallax hero image
    const hi = $(".hero-media img");
    if (hi) addEventListener("scroll", () => { const y = Math.min(scrollY, 900); hi.style.transform = `translateY(${-y * 0.06}px) scale(1.02)`; }, { passive: true });
    // contact form
    const f = $("#contact-form");
    if (f) f.addEventListener("submit", e => { e.preventDefault(); $(".form-ok", f).classList.add("show"); f.reset(); });
  }

  if (page === "work") {
    const cats = ["All Types", ...new Set(PROJECTS.map(p => p.cat))];
    put("filters", cats.map((c, i) => `<button class="chip ${i ? "" : "active"}" data-f="${c}">${c}</button>`).join(""));
    put("grid", PROJECTS.map(workCard).join(""));
    bindFilter("#filters", "#grid .work-card");
  }

  if (page === "blog") {
    const cats = ["All", ...new Set(POSTS.map(p => p.cat))];
    put("filters", cats.map((c, i) => `<button class="chip ${i ? "" : "active"}" data-f="${c}">${c}</button>`).join(""));
    put("grid", POSTS.map(postCard).join(""));
    bindFilter("#filters", "#grid .post-card");
  }

  if (page === "detail") {
    const idx = Math.max(0, PROJECTS.findIndex(p => p.slug === qs.get("p")));
    const p = PROJECTS[idx];
    document.title = `${p.title} – ${SITE.name}`;
    $("#cs-title").textContent = p.title;
    $("#cs-sub").textContent = p.desc;
    $("#cs-intro").textContent = p.intro;
    $("#cs-hero").src = IMG(p.img);
    $("#cs-hero").alt = p.title;
    $("#m-year").textContent = p.year; $("#m-client").textContent = p.client; $("#m-type").textContent = p.cat;
    $("#cs-blocks").innerHTML = p.blocks.map((b, i) => `<div class="cs-block reveal"><h2>${b[0]}</h2><p>${b[1]}</p></div>
      <div class="cs-pair"><div class="img-reveal"><img src="${IMG(((p.img + i * 2) % 12) + 1)}" alt=""></div><div class="img-reveal"><img src="${IMG(((p.img + i * 2 + 1) % 12) + 1)}" alt=""></div></div>`).join("");
    const more = [PROJECTS[(idx + 1) % PROJECTS.length], PROJECTS[(idx + 2) % PROJECTS.length]];
    put("more", more.map(workCard).join(""));
  }

  if (page === "post") {
    const p = POSTS.find(x => x.slug === qs.get("p")) || POSTS[0];
    document.title = `${p.title} – ${SITE.name}`;
    $("#p-cat").textContent = `${p.cat} · ${p.date}`;
    $("#p-title").textContent = p.title;
    $("#p-img").src = IMG(p.img);
    const body = [p.excerpt + " This is placeholder article text — replace it with your own writing.",
      "Great design is rarely about adding more. It is about choosing carefully, removing what does not serve the idea, and giving the remaining pieces room to breathe.",
      "<h2>Start with a clear intent</h2>Before opening any tool, write down what the work should make people feel and do. Every later decision can be checked against that sentence.",
      "<h2>Iterate in the open</h2>Share early sketches, collect honest reactions and keep what survives. Speed matters less than the number of loops you complete.",
      "<h2>Ship and learn</h2>Launching is the beginning of the real feedback. Measure, listen, then refine the details that matter most."];
    $("#p-body").innerHTML = body.map(t => t.startsWith("<h2>") ? t.replace(/<\/h2>(.*)/, "</h2><p>$1</p>") : `<p>${t}</p>`).join("");
    put("more", POSTS.filter(x => x.slug !== p.slug).slice(0, 3).map(postCard).join(""));
  }

  function bindFilter(fSel, itemSel) {
    const wrap = $(fSel);
    wrap.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", wrap).forEach(c => c.classList.toggle("active", c === b));
      const f = b.dataset.f, all = /^All/.test(f);
      $$(itemSel).forEach(el => { const show = all || el.dataset.cat === f; el.classList.toggle("hidden", !show); if (show) { el.classList.remove("in"); void el.offsetWidth; el.classList.add("in"); } });
    });
  }

  /* ---------- scroll reveal + counters ---------- */
  function startReveal() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);
    }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal,.img-reveal,[data-count]").forEach(el => io.observe(el));
    window.__io = io;
  }
  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    const t0 = performance.now(), dur = 1600;
    (function tick(t) { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); })(t0);
  }
  // elements injected after first observe (e.g. filtered cards) – re-observe
  setTimeout(() => { if (window.__io) $$(".reveal:not(.in),.img-reveal:not(.in)").forEach(el => window.__io.observe(el)); }, 300);
})();
