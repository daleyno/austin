/* ==========================================================================
   AUSTIN ITINERARY: rendering and interaction. Content is in data.js.
   ========================================================================== */
(function () {
  "use strict";
  const A = window.AUS, O = A.orn, root = document.getElementById("aus-agenda");
  if (!root) return;
  const KEY = "austin-itinerary-v1";
  const $ = (s, el) => (el || root).querySelector(s);
  const $$ = (s, el) => Array.from((el || root).querySelectorAll(s));
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const mapUrl = q => "https://maps.apple.com/?q=" + encodeURIComponent(q);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let uid = 0;

  /* ---------------------------------------------------------------- state */
  const defaults = () => Object.fromEntries(Object.entries(A.choices).map(([k, c]) => [k, c.options[0].id]));
  let picks = defaults();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    Object.keys(picks).forEach(k => { if (A.choices[k].options.some(o => o.id === saved[k])) picks[k] = saved[k]; });
  } catch (e) { /* private browsing: choices last for this visit only */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(picks)); } catch (e) { /* same */ } };
  const picked = id => A.choices[id].options.find(o => o.id === picks[id]);

  /* -------------------------------------------------------------- walking */
  const miles = n => (Math.round(n * 10) / 10).toFixed(1);
  const steps = n => (Math.round(n * A.STEPS_PER_MILE / 100) * 100).toLocaleString("en-US");
  function dayMiles(d) {
    return d.entries.reduce((sum, e) => {
      if (e.route) return sum + (e.route.counted ? e.route.mi : 0);
      if (e.choice) { const o = picked(e.choice); return sum + (o.addWalk || 0) + o.entries.reduce((s, x) => s + (x.walk || 0), 0); }
      return sum + (e.walk || 0);
    }, 0);
  }

  /* ---------------------------------------------------------------- parts */
  const link = ([label, url]) => {
    const m = url.startsWith("map:");
    return `<a class="ax-link" href="${esc(m ? mapUrl(url.slice(4)) : url)}" target="_blank" rel="noopener">${esc(label)}${O.arrow()}</a>`;
  };
  const links = list => list && list.length ? `<p class="ax-links">${list.map(link).join("")}</p>` : "";
  /* Phone numbers become tap-to-call (or tap-to-text) links */
  const phone = (k, v) => /^\(?\d{3}\)?[ -]\d{3}-\d{4}$/.test(v) ? (k === "Text" ? "sms:" : "tel:") + "+1" + v.replace(/\D/g, "") : null;
  const facts = (list, cls) => list && list.length ? `<dl class="ax-facts ${cls || ""}">${list.map(([k, v, h]) => [k, v, h || phone(k, v)]).map(([k, v, href]) => `<div><dt>${esc(k)}</dt><dd>${href ? `<a class="ax-tel" href="${esc(href)}">${esc(v)}</a>` : esc(v)}</dd></div>`).join("")}</dl>` : "";
  function fold(label, body, cls) {
    const id = "ax-f" + (++uid);
    return `<div class="ax-fold ${cls || ""}"><button type="button" class="ax-fold__btn" aria-expanded="false" aria-controls="${id}"><span>${label}</span>${O.arrow("ax-turn")}</button><div class="ax-fold__clip" id="${id}"><div class="ax-fold__in">${body}</div></div></div>`;
  }
  const STATE = { confirmed: "Confirmed", rsvp: "RSVP needed", optional: "Optional", verify: "Verify" };
  const stateTag = (s, text) => s ? `<span class="ax-tag ax-tag--${s}">${s === "confirmed" ? O.star() : ""}${esc(text || STATE[s])}</span>` : "";
  const SKY = { along: "Sky comes along", leash: "Sky on leash", patio: "Sky on the patio", turns: "Take turns inside", check: "Pet access not confirmed" };
  const skyLine = s => s ? `<p class="ax-sky ax-sky--${s[0]}">${O.glyph("sky")}<span><b>${SKY[s[0]]}</b>${s[1] ? `<i>${esc(s[1])}</i>` : ""}</span></p>` : "";
  const KIND = { wake: "Morning", walk: "Walk", drive: "Drive", ride: "Rideshare", meal: "Eat", coffee: "Coffee", see: "See", shop: "Shop", hotel: "Hotel", sky: "Sky", drinks: "Drinks", music: "Music", swim: "Pool", airport: "Airport", car: "Car", flight: "Flight" };
  const time = e => `<time class="ax-time">${esc(e.t).replace("–", "–<wbr>").replace(/ (AM|PM)/g, "&nbsp;<small>$1</small>")}${e.tz ? `<em>${esc(e.tz)}</em>` : ""}</time>`;

  function ticket(f) {
    const end = (p, l) => `<div class="ax-ticket__end"><span>${l}</span><strong>${p[0]}</strong><b>${p[1]}</b><time>${p[2]} ${p[3]}</time></div>`;
    return `<div class="ax-ticket"><p class="ax-ticket__top"><b>${f.code}</b><span>${f.line}</span></p><div class="ax-ticket__route">${end(f.from, "Depart")}${O.glyph("flight")}${end(f.to, "Arrive")}</div><p class="ax-ticket__date">${f.date}</p></div>`;
  }

  /* Three kinds of stop: ROAD (arrow sign), PLAIN (routine line), PLACE (full entry) */
  const ROAD = ["drive", "ride"], PLAIN = ["wake", "hotel", "airport", "car"];
  function entry(e) {
    const more = (e.more ? facts(e.more) : "") + links((e.map ? [["Open in Apple Maps", "map:" + e.map]] : []).concat(e.links || []));
    const hasMore = e.more || e.links;
    const kind = e.hold ? "hold" : e.burst ? "burst" : e.state === "confirmed" ? "booked" : ROAD.includes(e.k) ? "road" : PLAIN.includes(e.k) ? "plain" : "place";
    const extra = `${e.why ? `<p class="ax-why">${esc(e.why)}</p>` : ""}
      ${e.state ? `<p class="ax-tags">${stateTag(e.state, e.stateText)}</p>` : ""}
      ${e.at && !e.d.includes(e.at) ? `<p class="ax-at">${esc(e.at)}</p>` : ""}
      ${e.walk ? `<p class="ax-at">~${miles(e.walk)} mi · ~${steps(e.walk)} steps, estimate</p>` : ""}
      ${skyLine(e.sky)}
      ${e.alert ? facts(e.alert, "ax-facts--alert") : ""}${e.order ? facts(e.order, "ax-facts--order") : ""}
      ${e.flight != null ? ticket(A.trip.flights[e.flight]) : ""}
      ${hasMore ? fold("Details", more) : e.map ? links([["Open in Apple Maps", "map:" + e.map]]) : ""}`;
    return `<li class="ax-stop is-${kind} k-${e.k}">
      <div class="ax-stop__sign">${e.burst ? O.burst() : ""}
        <p class="ax-stop__when">${time(e)}<span class="ax-kind">${O.glyph(e.k)}${KIND[e.k]}</span></p>
        ${e.hold ? `<p class="ax-hold">${esc(e.hold)}</p>` : ""}<h4>${esc(e.n)}</h4><p class="ax-desc">${esc(e.d)}</p>${kind === "booked" || kind === "hold" ? extra : ""}
      </div>${kind === "booked" || kind === "hold" ? "" : `<div class="ax-stop__more">${extra}</div>`}</li>`;
  }

  function route(r) {
    const stops = r.stops.map(([n, q, leg]) => `<li>${leg ? `<i>${leg}</i>` : ""}<a href="${esc(mapUrl(q))}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("");
    return `<li class="ax-route">
      <p class="ax-route__top"><span>Walk ${r.no}</span><time>${esc(r.t.replace(" +", ""))}</time></p>
      <h4>${esc(r.name)}</h4>
      <p class="ax-route__nums"><strong>~${miles(r.mi)} mi</strong><span>~${steps(r.mi)} steps</span><span>${esc(r.min)}</span></p>
      <p class="ax-route__path">${r.stops.map((s, i) => `<span>${esc(s[0])}${i < r.stops.length - 1 ? O.arrow() : ""}</span>`).join("")}</p>
      <p class="ax-desc">${esc(r.note)}</p>
      ${fold("More on this route", `<ol class="ax-stops">${stops}</ol><p class="ax-hint">Tap a stop to open it in Apple Maps.</p>${facts([["Distance", r.basis]].concat(r.more || []))}${links(r.links)}`)}
    </li>`;
  }

  function choice(id) {
    const c = A.choices[id];
    return `<li class="ax-choice" data-choice="${id}">
      <p class="ax-choice__label">${esc(c.label)}</p><h4 id="ax-c-${id}">${esc(c.title)}</h4><p class="ax-desc">${esc(c.intro)}</p>
      <div class="ax-choice__opts" role="group" aria-labelledby="ax-c-${id}">${c.options.map(o => `<button type="button" class="ax-opt" data-opt="${o.id}" aria-pressed="false"><span class="ax-opt__tag">${esc(o.tag)}</span><b>${esc(o.name)}</b><span>${esc(o.sub)}</span></button>`).join("")}</div>
      <div class="ax-choice__facts" aria-live="polite"></div>
    </li><li class="ax-slot" data-slot="${id}"><ol></ol></li>`;
  }

  /* ------------------------------------------------------------- sections */
  /* Slab words are set to fill their column: --w is the word's width in ems */
  const WIDTH = { AUSTIN: 4.78, MONDAY: 5.39, TUESDAY: 5.89, WEDNESDAY: 8.12, THURSDAY: 6.77, FRIDAY: 4.61, SATURDAY: 6.67 };
  const slab = (w, cls) => `<span class="ax-slab ${cls || ""}" style="--w:${WIDTH[w]}">${w}</span>`;

  function hero() {
    const src = root.dataset.hero || "assets/austin-bigtex.webp", small = root.dataset.heroSmall;
    return `<header class="ax-hero"><div class="ax-hero__stage">
      <div class="ax-mark"><h1 aria-label="Austin, Texas">${slab("AUSTIN", "ax-mark__austin")}<span class="ax-mark__texas"><i>Texas</i></span></h1>
        <p class="ax-mark__date">Dec 28 – Jan 02</p></div>
      <img class="ax-hero__art" src="${esc(src)}" ${small ? `srcset="${esc(small)} 1000w, ${esc(src)} 2000w" sizes="(min-width:1140px) 1100px, 100vw"` : ""} width="2000" height="667" fetchpriority="high" alt="Black and white halftone photo collage of an American Airlines jet with a red lightning stripe. Above it, Big Tex in a cowboy hat waves and points toward a navy lone star sign and a red arrow.">
    </div></header>`;
  }

  /* Halftone pieces in the style of the hero art, pasted behind the signs */
  const cut = (n, w, h) => `<img class="ax-cut ax-cut--${n}" src="assets/cut-${n}.webp" width="${w}" height="${h}" alt="" loading="lazy">`;
  /* The show bill: six overlapping signs, each opens its day */
  const bill = () => `<section class="ax-bill" aria-label="The six days"><div class="ax-bill__stage">
    <ol>${A.days.map(d => `<li class="d-${d.id}"><a href="#${d.id}" class="ax-bill__sign">${d.id === "thu" ? O.burst() : ""}<span class="ax-bill__day">${d.wk} ${d.dd}</span><b>${esc(d.title)}</b><span class="ax-bill__key">${esc(d.key).replace(/ (AM|PM)/, "&nbsp;$1")}</span>${O.arrow("ax-bill__go")}</a></li>`).join("")}</ol>
    ${cut("silos", 1032, 789)}${cut("bucees", 652, 1076)}${cut("flag", 932, 1192)}${cut("cow", 1132, 715)}${[1, 2, 3, 4].map(n => O.star("ax-bill__star s" + n)).join("")}</div></section>`;

  /* The dock: a star for home and one road sign per day, within thumb reach */
  const nav = () => `<nav class="ax-dock" aria-label="Days"><div><a href="#home" class="ax-dock__a" data-day="home" aria-label="Home"><span class="ax-dock__sign">${O.star()}</span></a>${A.days.map(d => `<a href="#${d.id}" class="ax-dock__a d-${d.id}" data-day="${d.id}" aria-label="${d.day} ${d.dd}"><span class="ax-dock__sign">${d.id === "thu" ? O.burst() : ""}<b>${d.wk}</b><i>${d.dd}</i></span></a>`).join("")}</div></nav>`;

  const partOf = t => {
    if (t === "Noon") return "Afternoon";
    const m = /^(\d+)(?::\d+)?(?:–\S+)? (AM|PM)/.exec(t);
    if (!m) return "Evening";
    const h = +m[1] % 12;
    return m[2] === "AM" ? (h === 0 ? "Evening" : "Morning") : h < 5 ? "Afternoon" : "Evening";
  };
  function program(d) {
    let part = null;
    return d.entries.map(e => {
      const t = e.route ? e.route.t : e.choice ? null : e.t;
      const p = !t ? e.part || part : e.route && !/M/.test(t.split("–")[0]) ? partOf(t.replace(/–\S+/, "")) : partOf(t);
      const head = p && p !== part ? `<li class="ax-part"><h3>${p}</h3></li>` : "";
      if (p) part = p;
      return head + (e.route ? route(e.route) : e.choice ? choice(e.choice) : entry(e));
    }).join("");
  }

  function dayHtml(d, i) {
    const next = A.days[i + 1];
    return `<section class="ax-day ax-view d-${d.id}" id="${d.id}" aria-labelledby="ax-h-${d.id}" tabindex="-1"><div class="ax-col ax-day__cols"><div class="ax-day__side">
      <header class="ax-day__head">
        <h2 id="ax-h-${d.id}" aria-label="${d.day}, ${d.date}: ${esc(d.title)}">${slab(d.day.toUpperCase())}</h2>
        <div class="ax-tiles" aria-hidden="true"><span class="ax-tiles__pat"><span class="ax-tiles__sign">${d.id === "thu" ? O.burst() : ""}<i>${d.date.split(" ")[0].slice(0, 3)}</i><b>${d.dd}</b></span></span><span class="ax-tiles__title">${esc(d.title)}</span></div>
      </header>
      <p class="ax-place">${d.place}</p><p class="ax-intro">${esc(d.intro)}</p>
      <dl class="ax-lines"><div><dt>Walking</dt><dd data-miles="${d.id}"></dd></div><div><dt>Getting around</dt><dd>${d.around}</dd></div><div><dt>Fixed</dt><dd>${d.fixed}</dd></div></dl></div>
      <div class="ax-day__main"><ol class="ax-program">${program(d)}</ol>
      <section class="ax-remember"><h3 class="ax-h">Remember</h3>${facts(d.notes)}</section>
      ${fold("If you’re running late", `<p>Drop these, in order:</p><ol class="ax-drop">${d.late.drop.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="ax-protect"><b>Protect</b> ${esc(d.late.protect)}</p>`, "ax-late")}
      <div class="ax-total"><h3>On foot</h3><p class="ax-total__mi" data-total="${d.id}"></p><p class="ax-total__picks" data-picks="${d.id}"></p></div>
      <a class="ax-next d-${next ? next.id : "mon"}" href="#${next ? next.id : "home"}"><span>${next ? `${next.wk} ${next.dd}` : "Home"}</span><b>${next ? esc(next.title) : "All six days"}</b></a>
    </div></div></section>`;
  }

  /* --------------------------------------------------------------- render */
  root.innerHTML = `<div class="ax-view" id="home" tabindex="-1">${hero()}${bill()}</div>` + A.days.map(dayHtml).join("") + nav();

  function paintChoice(id, animate) {
    const c = A.choices[id], o = picked(id), box = $(`[data-choice="${id}"]`), slot = $(`[data-slot="${id}"]`);
    $$(".ax-opt", box).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.opt === o.id)));
    $(".ax-choice__facts", box).innerHTML = facts(o.facts) || `<p class="ax-hint">${esc(o.entries[0] ? "Showing below: " + o.entries[0].n : o.name)}</p>`;
    $("ol", slot).innerHTML = o.entries.map(entry).join("");
    slot.hidden = !o.entries.length;
    if (animate && !reduced.matches) { slot.classList.remove("is-new"); void slot.offsetWidth; slot.classList.add("is-new"); }
  }
  function paintTotals() {
    A.days.forEach(d => {
      const m = dayMiles(d);
      const mine = d.entries.filter(e => e.choice).map(e => picked(e.choice).name);
      $$(`[data-miles="${d.id}"]`).forEach(n => { n.textContent = `~${miles(m)} mi · ~${steps(m)} steps`; });
      $(`[data-total="${d.id}"]`).innerHTML = `<strong>~${miles(m)} mi</strong><span>~${steps(m)} steps</span>`;
      $(`[data-picks="${d.id}"]`).innerHTML = mine.length ? `<b>Selected</b> ${mine.map(esc).join(" · ")}` : "Planned route. Excludes incidental walking.";
    });
  }
  Object.keys(A.choices).forEach(id => paintChoice(id)); paintTotals();

  /* ---------------------------------------------------------------- views */
  const views = $$(".ax-view"), order = views.map(v => v.id), docks = $$(".ax-dock__a");
  let now = null;
  function show(id) {
    now = id;
    views.forEach(v => v.classList.toggle("is-off", v.id !== id));
    docks.forEach(t => { const on = t.dataset.day === id; t.classList.toggle("is-on", on); if (on) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current"); });
  }
  /* id is a view, or something inside one (such as a heading) */
  function go(id, push) {
    const el = document.getElementById(id), view = el && root.contains(el) && el.closest(".ax-view");
    if (!view) return false;
    if (push) history.replaceState({ y: window.scrollY }, "");
    show(view.id); tuck();
    if (push) { history.pushState({ y: null }, "", "#" + id); el.focus({ preventScroll: true }); }
    window.scrollTo({ top: el === view ? 0 : el.getBoundingClientRect().top + window.scrollY - 12, behavior: "instant" });
    return true;
  }
  /* The show bill is the menu on the home screen, so the dock appears on the days */
  const dock = $(".ax-dock"), tuck = () => dock.classList.toggle("is-tucked", now === "home");
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("popstate", ev => { go(location.hash.slice(1) || "home", false); if (ev.state && ev.state.y != null) window.scrollTo({ top: ev.state.y, behavior: "instant" }); });

  /* Swipe sideways to turn to the next or previous sign. Edges are left to iOS. */
  let from = null;
  root.addEventListener("touchstart", ev => { const t = ev.touches[0]; from = ev.touches.length === 1 && t.clientX > 28 && t.clientX < window.innerWidth - 28 ? [t.clientX, t.clientY] : null; }, { passive: true });
  root.addEventListener("touchend", ev => {
    if (!from) return;
    const t = ev.changedTouches[0], dx = t.clientX - from[0], dy = t.clientY - from[1]; from = null;
    if (Math.abs(dx) < 90 || Math.abs(dy) > 45) return;
    const to = order[order.indexOf(now) + (dx < 0 ? 1 : -1)];
    if (to) go(to, true);
  }, { passive: true });

  root.addEventListener("click", ev => {
    const btn = ev.target.closest(".ax-fold__btn");
    if (btn) { btn.setAttribute("aria-expanded", String(btn.getAttribute("aria-expanded") !== "true")); return; }
    const opt = ev.target.closest(".ax-opt");
    if (opt) {
      const id = opt.closest("[data-choice]").dataset.choice;
      if (picks[id] !== opt.dataset.opt) { picks[id] = opt.dataset.opt; save(); paintChoice(id, true); paintTotals(); }
      return;
    }
    const a = ev.target.closest('a[href^="#"]');
    if (a && !ev.metaKey && !ev.ctrlKey && go(a.getAttribute("href").slice(1), true)) ev.preventDefault();
  });

  root.classList.add("is-ready");
  if (!go(location.hash.slice(1) || "home", false)) go("home", false);
})();
