// Our Trip — grocery list with live sync through Supabase.
const CFG = window.TRIP_CONFIG || {};
const TRIP = (new URLSearchParams(location.search).get("trip") || "main").slice(0, 40);
const LIVE = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);

const CATS = [
  ["produce", "Fruit & veg", "#5b8c4a"], ["bakery", "Bakery", "#c99a5b"], ["dairy", "Dairy & eggs", "#8fb3c9"],
  ["meat", "Meat & fish", "#b5644f"], ["pantry", "Pantry", "#9a7b5a"], ["frozen", "Frozen", "#9cc4cf"],
  ["drinks", "Drinks", "#4f7891"], ["snacks", "Snacks", "#d9a74a"], ["baby", "Baby & kids", "#c98aa8"],
  ["household", "Household", "#7d8a86"], ["toiletries", "Toiletries", "#9b8bb8"], ["other", "Other", "#a3a59a"],
];
const CN = Object.fromEntries(CATS.map(c => [c[0], c]));
const KW = [
  ["frozen", "frozen ice cream ice-cream fries pizza ice cubes"],
  ["baby", "diaper nappy nappies wipes formula baby puree pouch"],
  ["drinks", "water juice beer wine soda cola coke sparkling lemonade tonic gin rum vodka"],
  ["snacks", "chips crisps chocolate cookie biscuit nuts popcorn candy sweets crackers"],
  ["bakery", "bread baguette croissant bun roll bagel wrap tortilla cake pastry pita"],
  ["dairy", "milk cheese butter yogurt yoghurt cream egg feta mozzarella parmesan"],
  ["meat", "chicken beef pork lamb sausage bacon ham fish salmon tuna shrimp prawn mince steak turkey burger"],
  ["produce", "apple banana orange lemon lime tomato potato onion garlic lettuce salad cucumber pepper carrot avocado berr grape melon herb basil spinach mushroom fruit veg zucchini courgette broccoli peach pear"],
  ["pantry", "pasta rice flour sugar salt oil vinegar sauce ketchup mayo mustard spice beans soup honey jam cereal oats coffee tea granola"],
  ["household", "paper towel toilet trash bin bag foil dish detergent sponge soap napkin batteries candle charcoal lighter"],
  ["toiletries", "shampoo toothpaste toothbrush sunscreen suncream deodorant razor tampon pads lotion"],
];
const guess = n => { n = n.toLowerCase(); for (const [k, w] of KW) if (w.split(" ").some(x => n.includes(x))) return k; return "other"; };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);
const ls = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

/* ---------- data stores (same interface) ---------- */
function localStore() {
  const key = "trip.groceries." + TRIP;
  let rows = []; try { rows = JSON.parse(ls.get(key) || "[]"); } catch {}
  let cb = () => {};
  const save = () => { ls.set(key, JSON.stringify(rows)); cb(rows.slice()); };
  return {
    async start(onRows) { cb = onRows; cb(rows.slice()); return "Demo mode · saved on this device"; },
    async add(r) { rows.push({ id: crypto.randomUUID(), created_at: new Date().toISOString(), ...r }); save(); },
    async update(id, d) { const r = rows.find(x => x.id === id); if (r) Object.assign(r, d); save(); },
    async remove(ids) { rows = rows.filter(x => !ids.includes(x.id)); save(); },
    async restore(r) { rows.push(r); save(); },
    async infoStart(cb) { let d = {}; try { d = JSON.parse(ls.get("trip.info." + TRIP) || "{}"); } catch {} cb(d); },
    async infoSave(d) { ls.set("trip.info." + TRIP, JSON.stringify(d)); },
  };
}

async function supabaseStore() {
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm");
  const sb = createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
  const T = () => sb.from("groceries");
  let rows = new Map(), cb = () => {};
  const emit = () => cb([...rows.values()]);
  const ok = ({ error }) => { if (error) throw error; };
  async function load() {
    const { data, error } = await T().select("*").eq("trip", TRIP).order("created_at");
    if (error) throw error;
    rows = new Map(data.map(r => [r.id, r])); emit();
  }
  return {
    async start(onRows, onStatus) {
      cb = onRows;
      await load();
      sb.channel("groceries-" + TRIP)
        .on("postgres_changes", { event: "*", schema: "public", table: "groceries" }, p => {
          if (p.eventType === "DELETE") { if (rows.delete(p.old.id)) emit(); return; }
          if (p.new.trip !== TRIP) return;
          rows.set(p.new.id, p.new); emit();
        })
        .subscribe(s => {
          if (s === "SUBSCRIBED") { onStatus("Live · changes show up for everyone instantly"); load().catch(() => {}); }
          else if (s === "CHANNEL_ERROR" || s === "TIMED_OUT") onStatus("Reconnecting to the shared list…", true);
        });
      // Catch up after the phone wakes or the app comes back to the front.
      document.addEventListener("visibilitychange", () => { if (!document.hidden) load().catch(() => {}); });
      return "Connecting live…";
    },
    async add(r) { const row = { id: crypto.randomUUID(), trip: TRIP, ...r }; rows.set(row.id, { ...row, created_at: new Date().toISOString() }); emit(); ok(await T().insert(row)); },
    async update(id, d) { const r = rows.get(id); if (r) { rows.set(id, { ...r, ...d }); emit(); } ok(await T().update(d).eq("id", id)); },
    async remove(ids) { ids.forEach(id => rows.delete(id)); emit(); ok(await T().delete().in("id", ids)); },
    async restore(r) { rows.set(r.id, r); emit(); ok(await T().insert(r)); },
    async infoStart(cb) {
      const get = async () => { const { data, error } = await sb.from("trip_info").select("data").eq("trip", TRIP).maybeSingle(); if (!error) cb(data?.data || {}); };
      await get();
      sb.channel("info-" + TRIP)
        .on("postgres_changes", { event: "*", schema: "public", table: "trip_info", filter: "trip=eq." + TRIP }, p => { if (p.new?.data) cb(p.new.data); })
        .subscribe();
      document.addEventListener("visibilitychange", () => { if (!document.hidden) get().catch(() => {}); });
    },
    async infoSave(d) { ok(await sb.from("trip_info").upsert({ trip: TRIP, data: d, updated_by: me || null, updated_at: new Date().toISOString() })); },
  };
}

/* ---------- UI ---------- */
const opts = CATS.map(c => `<option value="${c[0]}">${c[1]}</option>`).join("");
$("ct").innerHTML = opts; $("ec").innerHTML = opts; $("ct").value = "other";
if (CFG.TRIP_NAME) { $("title").textContent = CFG.TRIP_NAME; document.title = CFG.TRIP_NAME; }

const route = () => {
  const h = location.hash.slice(1), t = ["groceries", "stay", "guide", "nearby"].includes(h) ? h : "groceries";
  document.querySelectorAll(".tabs a").forEach(a => a.dataset.tab === t ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== "v-" + t);
};
addEventListener("hashchange", route); route();

let items = [], store, hideDone = ls.get("trip.hide") === "1", catTouched = false;
let me = ls.get("trip.name") || "";
$("hide").setAttribute("aria-pressed", hideDone);
const setStatus = (t, w) => { $("st").textContent = t; $("st").classList.toggle("warn", !!w); };
const showMe = () => $("me").textContent = me ? me : "Set your name";
showMe();

function render() {
  const done = items.filter(i => i.done).length;
  $("pc").textContent = done + "/" + items.length;
  $("pb").style.width = (items.length ? done / items.length * 100 : 0) + "%";
  const q = $("q").value.trim().toLowerCase();
  const vis = items.filter(i => (!hideDone || !i.done) && (!q || String(i.name).toLowerCase().includes(q)));
  if (!items.length) { $("list").innerHTML = `<div class="empty"><h3>The list is empty</h3>Add the first item above. Everyone with the app sees it straight away.</div>`; return; }
  if (!vis.length) { $("list").innerHTML = `<div class="empty">Nothing matches.${hideDone ? " Bought items are hidden." : ""}</div>`; return; }
  $("list").innerHTML = CATS.map(([k, label, col]) => {
    const rows = vis.filter(i => (CN[i.category] ? i.category : "other") === k)
      .sort((a, b) => (a.done - b.done) || String(a.created_at).localeCompare(String(b.created_at)));
    if (!rows.length) return "";
    const left = rows.filter(r => !r.done).length;
    return `<section class="aisle"><h2><span class="dot" style="background:${col}"></span>${esc(label)}<em>${left ? left + " to get" : "all done"}</em></h2>` +
      rows.map(i => `<div class="it${i.done ? " done" : ""}" data-id="${esc(i.id)}">
        <button class="ck" data-a="t" aria-label="${i.done ? "Mark not bought" : "Mark bought"}: ${esc(i.name)}"><span></span></button>
        <button class="tx" data-a="e"><b>${esc(i.name)}</b>${i.added_by ? `<small>Added by ${esc(i.added_by)}</small>` : ""}</button>
        ${i.qty ? `<span class="q">${esc(i.qty)}</span>` : ""}
        <button class="x" data-a="d" aria-label="Remove ${esc(i.name)}">×</button></div>`).join("") + `</section>`;
  }).join("");
}

async function run(p) {
  try { await p; }
  catch (e) { console.error(e); setStatus("Couldn't save that change. Check your connection and try again.", true); }
}

let tt;
function toast(msg, undo) {
  $("tmsg").textContent = msg; $("tbtn").hidden = !undo;
  $("tbtn").onclick = () => { undo && undo(); $("toast").hidden = true; };
  $("toast").hidden = false; clearTimeout(tt); tt = setTimeout(() => $("toast").hidden = true, 6000);
}
const openDlg = d => { try { d.showModal(); } catch { d.setAttribute("open", ""); } };

$("nm").addEventListener("input", () => { if (!catTouched) $("ct").value = guess($("nm").value); });
$("ct").addEventListener("change", () => catTouched = true);
$("addf").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("nm").value.trim(); if (!name) return;
  run(store.add({ name, qty: $("qt").value.trim() || null, category: $("ct").value, done: false, added_by: me || null }));
  $("nm").value = ""; $("qt").value = ""; catTouched = false; $("ct").value = "other"; $("nm").focus();
});
$("q").addEventListener("input", render);
$("hide").addEventListener("click", () => { hideDone = !hideDone; $("hide").setAttribute("aria-pressed", hideDone); ls.set("trip.hide", hideDone ? "1" : "0"); render(); });

$("list").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b) return;
  const id = b.closest(".it").dataset.id, it = items.find(i => i.id === id); if (!it) return;
  if (b.dataset.a === "t") run(store.update(id, { done: !it.done }));
  else if (b.dataset.a === "d") { run(store.remove([id])); toast(`Removed ${it.name}`, () => run(store.restore(it))); }
  else openEdit(it);
});

let editId = null, mode = "edit";
function openEdit(it) {
  mode = "edit"; editId = it.id; $("dh").textContent = "Edit item"; $("dbody").hidden = false; $("eok").textContent = "Save";
  $("en").value = it.name; $("eq").value = it.qty || ""; $("ec").value = CN[it.category] ? it.category : "other";
  openDlg($("dlg"));
}
$("clr").addEventListener("click", () => {
  const n = items.filter(i => i.done).length;
  if (!n) { toast("Nothing bought yet"); return; }
  mode = "clear"; $("dh").textContent = `Remove ${n} bought item${n > 1 ? "s" : ""} for everyone?`;
  $("dbody").hidden = true; $("eok").textContent = "Remove"; openDlg($("dlg"));
});
$("ecan").addEventListener("click", () => $("dlg").close());
$("ef").addEventListener("submit", e => {
  e.preventDefault();
  if (mode === "edit") {
    const name = $("en").value.trim(); if (!name) return;
    run(store.update(editId, { name, qty: $("eq").value.trim() || null, category: $("ec").value }));
  } else {
    const gone = items.filter(i => i.done);
    run(store.remove(gone.map(i => i.id)));
    toast(`Cleared ${gone.length} bought item${gone.length > 1 ? "s" : ""}`);
  }
  $("dlg").close();
});

$("me").addEventListener("click", () => { $("who").value = me; openDlg($("namedlg")); });
$("nf").addEventListener("submit", e => {
  e.preventDefault(); const v = $("who").value.trim(); if (!v) return;
  me = v; ls.set("trip.name", me); showMe(); $("namedlg").close();
});

/* ---------- stay tab ---------- */
const CHECKIN = new Date(2026, 11, 18, 15, 0), CHECKOUT = new Date(2026, 11, 22, 10, 0);
const INFO = [["address", "Address"], ["door", "Door code"], ["wifi", "Wi-Fi name"], ["wifipw", "Wi-Fi password"], ["parking", "Parking"], ["notes", "Notes"]];
let info = {};
function countdown() {
  const now = new Date(), day = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const n = Math.round((day(CHECKIN) - day(now)) / 864e5);
  let big, small;
  if (now >= CHECKOUT) { big = "✓"; small = "trip done"; }
  else if (now >= day(CHECKIN)) { big = "Day " + (Math.round((day(now) - day(CHECKIN)) / 864e5) + 1); small = "of 5"; }
  else { big = n; small = n === 1 ? "day to go" : "days to go"; }
  $("cdn").textContent = big; $("cdl").textContent = small;
}
function renderInfo() {
  $("info").innerHTML = INFO.map(([k, label]) => {
    const v = (info[k] || "").trim();
    return `<dt>${label}</dt><dd class="${v ? "" : "none"}"><span>${v ? esc(v) : "Not added yet"}</span>${v && (k === "wifipw" || k === "door" || k === "address") ? `<button class="cp" type="button" data-cp="${k}">Copy</button>` : ""}</dd>`;
  }).join("");
  $("infohint").hidden = !!(info.address && info.door && info.wifipw);
  const q = encodeURIComponent(info.address || "Haus der alten Bäume, Hillesheim, Germany");
  $("maps").innerHTML = `<a href="https://www.google.com/maps/search/?api=1&query=${q}">Google Maps</a><a href="https://maps.apple.com/?q=${q}">Apple Maps</a>`;
}
$("info").addEventListener("click", async e => {
  const b = e.target.closest("[data-cp]"); if (!b) return;
  try { await navigator.clipboard.writeText(info[b.dataset.cp] || ""); toast("Copied"); } catch { toast("Couldn't copy"); }
});
$("editinfo").addEventListener("click", () => {
  $("inffields").innerHTML = INFO.map(([k, label]) => `<label for="f-${k}">${label}</label><input id="f-${k}" maxlength="${k === "notes" || k === "address" ? 200 : 60}" value="${esc(info[k] || "")}">`).join("");
  openDlg($("infodlg"));
});
$("infcan").addEventListener("click", () => $("infodlg").close());
$("inf").addEventListener("submit", e => {
  e.preventDefault();
  const d = { ...info }; INFO.forEach(([k]) => d[k] = $("f-" + k).value.trim());
  info = d; renderInfo(); $("infodlg").close();
  run(store.infoSave(d)); toast("House details saved for everyone");
});
countdown(); renderInfo(); setInterval(countdown, 60000);

/* ---------- house guide + nearby ---------- */
const G = window.GUIDE || [], EM = window.EMERGENCY, NB = window.NEARBY || [];
const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const tel = n => "tel:" + n.replace(/[^+\d]/g, "").replace(/^0/, "+49");
$("gnav").innerHTML = `<a href="#g-sos">Emergency</a>` + G.map(s => `<a href="#g-${s.id}">${esc(s.title)}</a>`).join("");
$("gwrap").innerHTML = G.map(s => `<section class="gsec" id="g-${s.id}"><h3>${esc(s.title)}</h3><p>${esc(s.intro)}</p><div class="gitems">` +
  s.items.map(i => `<div class="gi${i.img ? "" : " noimg"}">${i.img ? `<button class="ph" type="button" data-img="${i.img}" data-cap="${esc(i.t)}"><img src="guide/${i.img}.jpg" alt="${esc(i.t)}" loading="lazy"></button>` : ""}<div class="gt"><b>${esc(i.t)}</b><p>${esc(i.d)}</p></div></div>`).join("") +
  `</div></section>`).join("");
if (EM) $("sos").innerHTML = `<h3 id="g-sos">Emergency and doctors</h3><p>On an emergency call, give the address first: <b>${esc(EM.address)}</b></p>
  <div class="nums">${EM.numbers.map(([n, t, d]) => `<a href="tel:${n}"><b>${n}</b>${esc(t)}<span><br>${esc(d)}</span></a>`).join("")}</div>
  ${EM.places.map(x => `<div class="pl"><a class="mp" href="${maps(x.n + ", " + x.a)}"><b>${esc(x.n)}</b><span class="ad">${esc(x.a)}</span></a><a class="tel" href="${tel(x.p)}">${esc(x.p)}</a>${x.d ? `<p>${esc(x.d)}</p>` : ""}</div>`).join("")}`;
$("sos").id = "g-sos-card";
const slug = t => "n-" + t.toLowerCase().replace(/[^a-z]+/g, "-");
$("nnav").innerHTML = NB.map(s => `<a href="#${slug(s.title)}">${esc(s.title)}</a>`).join("");
$("nwrap").innerHTML = NB.map(s => `<section class="gsec card" id="${slug(s.title)}"><h3>${esc(s.title)}</h3>${s.note ? `<p class="hint" style="margin-top:0!important">${esc(s.note)}</p>` : ""}` +
  s.places.map(x => `<div class="pl"><a class="mp" href="${maps(x.n + ", " + x.a)}">${x.tag ? `<small>${esc(x.tag)}</small>` : ""}<b>${esc(x.n)}</b><span class="ad">${esc(x.a)}</span></a>${x.p ? `<a class="tel" href="${tel(x.p)}">${esc(x.p)}</a>` : ""}${x.d ? `<p>${esc(x.d)}</p>` : ""}</div>`).join("") +
  `</section>`).join("");
// in-page section links shouldn't change the tab
document.addEventListener("click", e => {
  const a = e.target.closest(".gnav a"); if (!a) return;
  e.preventDefault(); document.querySelector(a.getAttribute("href"))?.scrollIntoView({ behavior: "smooth", block: "start" });
});
$("gwrap").addEventListener("click", e => {
  const b = e.target.closest("button.ph"); if (!b) return;
  $("lbimg").src = "guide/" + b.dataset.img + ".jpg"; $("lbimg").alt = b.dataset.cap; $("lbcap").textContent = b.dataset.cap;
  openDlg($("lb"));
});
$("lbx").addEventListener("click", () => $("lb").close());
$("lb").addEventListener("click", e => { if (e.target === $("lb")) $("lb").close(); });

/* ---------- start ---------- */
render();
(async () => {
  try {
    store = LIVE ? await supabaseStore() : localStore();
    $("demo").hidden = LIVE;
    const s = await store.start(rows => { items = rows; render(); }, setStatus);
    setStatus(s);
    store.infoStart(d => { info = d || {}; renderInfo(); }).catch(() => {});
  } catch (e) {
    console.error(e);
    setStatus("Couldn't reach the shared list. Check the Supabase keys in config.js and that schema.sql was run.", true);
    store = localStore(); $("demo").hidden = false;
    await store.start(rows => { items = rows; render(); });
  }
  if (!me) openDlg($("namedlg"));
})();

if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
