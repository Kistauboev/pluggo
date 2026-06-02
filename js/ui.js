// ══════ DATA ══════
const DB = {
  stations: [
    {
      id: "s1",
      name: "PlugGo Fast Hub Central",
      addr: "Abay Ave, 12",
      lat: 28,
      lng: 38,
      status: "available",
      power: 150,
      type: "CCS",
      connectors: 6,
      free: 4,
      price: 0.38,
      rating: 4.8,
      dist: 0.6,
    },
    {
      id: "s2",
      name: "City Mall Charging Point",
      addr: "Dostyk St, 45",
      lat: 55,
      lng: 22,
      status: "available",
      power: 50,
      type: "CCS/CHAdeMO",
      connectors: 4,
      free: 2,
      price: 0.29,
      rating: 4.5,
      dist: 1.2,
    },
    {
      id: "s3",
      name: "Green Park EV Station",
      addr: "Park Blvd, 3",
      lat: 20,
      lng: 60,
      status: "busy",
      power: 22,
      type: "Type 2",
      connectors: 8,
      free: 1,
      price: 0.19,
      rating: 4.2,
      dist: 1.8,
    },
    {
      id: "s4",
      name: "Airport Express Charger",
      addr: "Airport Rd, 88",
      lat: 72,
      lng: 55,
      status: "available",
      power: 350,
      type: "CCS Ultra",
      connectors: 4,
      free: 3,
      price: 0.52,
      rating: 4.9,
      dist: 2.4,
    },
    {
      id: "s5",
      name: "Riverside AC Charging",
      addr: "River Embankment, 7",
      lat: 42,
      lng: 78,
      status: "offline",
      power: 22,
      type: "Type 2",
      connectors: 6,
      free: 0,
      price: 0.18,
      rating: 3.9,
      dist: 3.1,
    },
    {
      id: "s6",
      name: "Business District DC Hub",
      addr: "Finance St, 22",
      lat: 60,
      lng: 42,
      status: "available",
      power: 100,
      type: "CCS",
      connectors: 6,
      free: 5,
      price: 0.34,
      rating: 4.7,
      dist: 2.0,
    },
    {
      id: "s7",
      name: "SuperCharge Plaza",
      addr: "Mega Mall, B2",
      lat: 33,
      lng: 70,
      status: "busy",
      power: 50,
      type: "CCS/CHAdeMO",
      connectors: 10,
      free: 2,
      price: 0.28,
      rating: 4.4,
      dist: 0.9,
    },
    {
      id: "s8",
      name: "North District Fast Hub",
      addr: "Northern Ring, 15",
      lat: 15,
      lng: 42,
      status: "available",
      power: 150,
      type: "CCS",
      connectors: 4,
      free: 4,
      price: 0.37,
      rating: 4.6,
      dist: 3.5,
    },
    {
      id: "s9",
      name: "EcoCharge Garden",
      addr: "Botanical Ave, 4",
      lat: 80,
      lng: 28,
      status: "available",
      power: 22,
      type: "Type 2",
      connectors: 12,
      free: 8,
      price: 0.17,
      rating: 4.3,
      dist: 4.2,
    },
    {
      id: "s10",
      name: "Industrial Zone Rapid",
      addr: "Factory Rd, 99",
      lat: 68,
      lng: 75,
      status: "busy",
      power: 50,
      type: "CCS",
      connectors: 4,
      free: 0,
      price: 0.3,
      rating: 4.1,
      dist: 5.0,
    },
    {
      id: "s11",
      name: "Hotel Grand Valet EV",
      addr: "Grand Hotel, Lobby",
      lat: 46,
      lng: 18,
      status: "available",
      power: 11,
      type: "Type 2",
      connectors: 6,
      free: 3,
      price: 0.21,
      rating: 4.6,
      dist: 1.5,
    },
    {
      id: "s12",
      name: "Sports Arena Ultra Hub",
      addr: "Stadium Rd, 1",
      lat: 85,
      lng: 55,
      status: "available",
      power: 350,
      type: "CCS Ultra",
      connectors: 8,
      free: 6,
      price: 0.49,
      rating: 4.9,
      dist: 6.0,
    },
  ],
  reservations: [],
  payments: [],
  nR: 1000,
  nP: 2000,
  curSt: null,
  curRes: null,
  payTgt: null,
};
let fA = "all",
  fQ = "";

// ══════ APP ══════
function openApp() {
  // Open the hosted app directly (requested behavior).
  window.open("https://plug-go-app.netlify.app/", "_blank", "noopener");
}
function closeApp() {
  const ov = document.getElementById("app-ov");
  if (ov) ov.classList.remove("open");
  document.body.style.overflow = "";
}
function showPg(p) {
  document
    .querySelectorAll(".app-pg")
    .forEach((x) => x.classList.remove("active"));
  document
    .querySelectorAll(".app-tab")
    .forEach((t) => t.classList.remove("active"));
  document.getElementById("apg-" + p).classList.add("active");
  document.querySelectorAll(".app-tab").forEach((t) => {
    if (
      (p === "find" && t.textContent.includes("Find")) ||
      (p === "reserve" && t.textContent.includes("Reserv")) ||
      (p === "payment" && t.textContent.includes("Payment"))
    )
      t.classList.add("active");
  });
  if (p === "reserve") renderRes();
  if (p === "payment") updSum();
}

// ══════ STATIONS ══════
function renderSt() {
  const a = DB.stations.filter((s) => s.status === "available").length;
  const b = DB.stations.filter((s) => s.status === "busy").length;
  const o = DB.stations.filter((s) => s.status === "offline").length;
  document.getElementById("sv-t").textContent = DB.stations.length;
  document.getElementById("sv-a").textContent = a;
  document.getElementById("sv-b").textContent = b;
  document.getElementById("sv-o").textContent = o;
  const pins = document.getElementById("mpins");
  pins.innerHTML = "";
  DB.stations.forEach((s) => {
    const cl =
      s.status === "available" ? "mpa" : s.status === "busy" ? "mpb" : "mpo";
    const em =
      s.status === "available" ? "⚡" : s.status === "busy" ? "🔄" : "❌";
    pins.innerHTML += `<div class="mpin" style="top:${s.lat}%;left:${s.lng}%" onclick="openRM('${s.id}')"><div class="mpc ${cl}">${em}</div><div class="mpl">${s.name.split(" ")[0]}</div></div>`;
  });
  const filtered = DB.stations.filter((s) => {
    const ms =
      !fQ ||
      s.name.toLowerCase().includes(fQ) ||
      s.addr.toLowerCase().includes(fQ) ||
      s.type.toLowerCase().includes(fQ);
    const mf =
      fA === "all" ||
      (fA === "available" && s.status === "available") ||
      (fA === "fast" && s.power >= 50) ||
      (fA === "ultra" && s.power >= 150) ||
      (fA === "ccs" && s.type.includes("CCS")) ||
      (fA === "chademo" && s.type.includes("CHAdeMO"));
    return ms && mf;
  });
  const g = document.getElementById("sg");
  if (!filtered.length) {
    g.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="ei">🔌</div><h3>No stations found</h3><p>Try different filters.</p></div>`;
    return;
  }
  g.innerHTML = filtered
    .map((s) => {
      const pct = Math.round((s.free / s.connectors) * 100);
      const sc =
        s.status === "available"
          ? "var(--green)"
          : s.status === "busy"
            ? "var(--orange)"
            : "var(--red)";
      const st =
        s.status === "available"
          ? "Available"
          : s.status === "busy"
            ? "Occupied"
            : "Offline";
      const dc =
        s.status === "available" ? "dg" : s.status === "busy" ? "do" : "dr";
      const can = s.status !== "offline";
      return `<div class="sc"><div class="sc-top"><div><div class="sc-name">${s.name}</div><div class="sc-addr">📍 ${s.addr} · ${s.dist} km</div></div><div class="sdot ${dc}"></div></div><div class="sc-tags"><span class="sct hi">⚡ ${s.power}kW</span><span class="sct">${s.type}</span><span class="sct">€${s.price}/kWh</span><span class="sct">⭐ ${s.rating}</span></div><div class="av-w"><div class="av-h"><span class="av-s" style="color:${sc}">${st}</span><span>${s.free}/${s.connectors} free</span></div><div class="bar"><div class="bf${pct < 35 ? " low" : ""}" style="width:${pct}%"></div></div></div><button class="btn ${can ? "btn-primary" : "btn-ghost"} btn-full"${can ? ` onclick="openRM('${s.id}')"` : " disabled"}>${can ? "📅 Reserve" : "🚫 Offline"}</button></div>`;
    })
    .join("");
}
function filterSt() {
  fQ = document.getElementById("si").value.toLowerCase();
  renderSt();
}
function setF(el, v) {
  document.querySelectorAll(".fch").forEach((c) => c.classList.remove("on"));
  el.classList.add("on");
  fA = v;
  renderSt();
}

// ══════ RESERVE MODAL ══════
const TAKEN = [2, 5, 8];
const TIMES = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

function openRM(id) {
  const s = DB.stations.find((x) => x.id === id);
  if (!s) return;
  DB.curSt = s;
  window._t = null;
  window._d = null;
  document.getElementById("mt").textContent = "Reserve — " + s.name;
  document.getElementById("mb-body").innerHTML = `
    <div class="sib"><h4>${s.name}</h4><p>📍 ${s.addr} · ⚡ ${s.power}kW · ${s.type} · €${s.price}/kWh</p></div>
    <div class="fg"><label class="fl">Date</label><input class="fi" type="date" id="rd" value="${tod()}"/></div>
    <div class="fg"><label class="fl">Time Slot</label><div class="tg">${TIMES.map((t, i) => `<div class="ts${TAKEN.includes(i) ? " taken" : ""}" onclick="${TAKEN.includes(i) ? "" : ` selT(this,'${t}')`}">${t}${TAKEN.includes(i) ? '<br><small style="font-size:.6rem;color:var(--red)">Taken</small>' : ""}</div>`).join("")}</div></div>
    <div class="fg"><label class="fl">Duration</label><div class="dr-row">${[30, 60, 90, 120].map((d) => `<div class="db" onclick="selD(this,${d})">${d} min</div>`).join("")}</div></div>
    <div class="fg"><label class="fl">Connector</label><select class="fsel" id="rc"><option>CCS Type 2</option><option>CHAdeMO</option><option>Type 2 AC</option></select></div>
    <div class="est" id="est"><div class="er"><span class="el">Rate</span><span>€${s.price}/kWh</span></div><div class="er"><span class="el">Est. kWh</span><span id="ek">— (pick duration)</span></div><div class="er"><span class="el">Est. Cost</span><span class="et" id="ec">€—</span></div></div>
    <button class="btn btn-yellow btn-full" onclick="confRes()" style="font-size:.95rem;padding:13px;">⚡ Confirm Reservation</button>`;
  document.getElementById("rm-ov").classList.add("open");
}
function selT(el, t) {
  document.querySelectorAll(".ts").forEach((x) => x.classList.remove("sel"));
  el.classList.add("sel");
  window._t = t;
}
function selD(el, d) {
  document.querySelectorAll(".db").forEach((x) => x.classList.remove("sel"));
  el.classList.add("sel");
  window._d = d;
  updEst();
}
function updEst() {
  const s = DB.curSt;
  if (!s || !window._d) return;
  const k = parseFloat(((s.power * window._d) / 60).toFixed(1));
  const c = parseFloat((k * s.price).toFixed(2));
  const e1 = document.getElementById("ek");
  const e2 = document.getElementById("ec");
  if (e1) e1.textContent = k + " kWh";
  if (e2) e2.textContent = "€" + c;
}
function confRes() {
  const s = DB.curSt;
  if (!window._t) {
    toast("⚠️", "Pick a time slot", "Select when you want to charge");
    return;
  }
  if (!window._d) {
    toast("⚠️", "Pick duration", "How long do you need?");
    return;
  }
  const date = document.getElementById("rd").value || tod();
  const conn = document.getElementById("rc").value;
  const kwh = parseFloat(((s.power * window._d) / 60).toFixed(1));
  const sub = parseFloat((kwh * s.price).toFixed(2));
  const fee = parseFloat((sub * 0.05).toFixed(2));
  const tax = parseFloat(((sub + fee) * 0.2).toFixed(2));
  const total = parseFloat((sub + fee + tax).toFixed(2));
  const r = {
    id: "PG-" + ++DB.nR,
    stationId: s.id,
    stationName: s.name,
    stationAddr: s.addr,
    date,
    time: window._t,
    duration: window._d,
    connector: conn,
    kwh,
    sub,
    fee,
    tax,
    total,
    power: s.power,
    price: s.price,
    status: "upcoming",
    paid: false,
  };
  DB.reservations.unshift(r);
  DB.curRes = r;
  if (s.free > 0) s.free--;
  if (s.free === 0 && s.status === "available") s.status = "busy";
  closeRM();
  document.getElementById("s-ref").textContent = r.id;
  document.getElementById("s-det").innerHTML =
    `📍 ${s.name}<br>📅 ${r.date} at ${r.time}<br>⏱ ${r.duration} min · ⚡ ${r.kwh} kWh<br>💶 Total: <strong style="color:var(--y)">€${r.total.toFixed(2)}</strong>`;
  document.getElementById("sm-ov").classList.add("open");
  toast("✅", "Reservation Confirmed!", r.id);
  renderSt();
}
function goPayNow() {
  closeSM();
  if (DB.curRes) setPayTgt(DB.curRes);
  showPg("payment");
}
function closeRM() {
  document.getElementById("rm-ov").classList.remove("open");
}
function closeSM() {
  document.getElementById("sm-ov").classList.remove("open");
  showPg("reserve");
}
function closePM() {
  document.getElementById("pm-ov").classList.remove("open");
  showPg("reserve");
}

// ══════ RESERVATIONS ══════
function renderRes() {
  const el = document.getElementById("rlist");
  if (!DB.reservations.length) {
    el.innerHTML = `<div class="empty"><div class="ei">📭</div><h3>No reservations yet</h3><p>Find a station and book your first charging slot.</p><button class="btn btn-primary" style="margin-top:14px" onclick="showPg('find')">🗺 Find Stations</button></div>`;
    return;
  }
  el.innerHTML =
    `<div class="rl">` +
    DB.reservations
      .map(
        (r) =>
          `<div class="rc"><div><div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:8px;"><div class="rn">${r.stationName}</div><span class="rsb rs${r.status.charAt(0)}">${r.status.toUpperCase()}</span><span class="rsb ${r.paid ? "rsp" : "rsnp"}">${r.paid ? "PAID ✓" : "UNPAID"}</span></div><div class="rm2">📍 ${r.stationAddr}<br>📅 ${r.date} at ${r.time} · ⏱ ${r.duration} min<br>⚡ ${r.power}kW · ${r.kwh} kWh · ${r.connector}<br><strong style="color:var(--y)">€${r.total.toFixed(2)}</strong> &nbsp;·&nbsp; <span style="font-family:'DM Mono',monospace;font-size:.8rem">${r.id}</span></div></div><div class="rac">${!r.paid ? `<button class="btn btn-yellow btn-sm" onclick="payR('${r.id}')">💳 Pay</button>` : ""}${r.status === "upcoming" ? `<button class="btn btn-danger btn-sm" onclick="cancelR('${r.id}')">✕ Cancel</button>` : ""}</div></div>`,
      )
      .join("") +
    `</div>`;
}
function cancelR(id) {
  const r = DB.reservations.find((x) => x.id === id);
  if (!r) return;
  r.status = "cancelled";
  const s = DB.stations.find((x) => x.id === r.stationId);
  if (s) {
    s.free++;
    if (s.free > 0 && s.status === "busy") s.status = "available";
  }
  toast("🚫", "Cancelled", r.id);
  renderRes();
  renderSt();
}
function payR(id) {
  const r = DB.reservations.find((x) => x.id === id);
  if (r) {
    setPayTgt(r);
    showPg("payment");
  }
}

// ══════ PAYMENT ══════
function setPayTgt(r) {
  DB.payTgt = r;
  updSum();
}
function updSum() {
  const r =
    DB.payTgt ||
    (DB.reservations.length ? DB.reservations.find((x) => !x.paid) : null);
  if (!r) {
    document.getElementById("ptb").innerHTML =
      `<p style="color:var(--muted);font-size:.84rem;">No pending session. <a href="#" onclick="showPg('find');return false;" style="color:var(--p)">Find a station →</a></p>`;
    ["ssd", "ssp", "sss"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "—";
    });
    ["ssub", "sfee", "stax", "stot"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "€0.00";
    });
    return;
  }
  document.getElementById("ptb").innerHTML =
    `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div><div style="font-weight:700;font-size:.93rem;margin-bottom:3px;">${r.stationName}</div><div style="font-size:.77rem;color:var(--muted)">📅 ${r.date} at ${r.time} · <span style="font-family:'DM Mono',monospace">${r.id}</span></div></div><span style="color:var(--y);font-weight:800">€${r.total.toFixed(2)}</span></div>`;
  document.getElementById("ssd").textContent = r.duration + " min";
  document.getElementById("ssp").textContent = r.power + " kW";
  document.getElementById("sss").textContent = r.stationName
    .split(" ")
    .slice(0, 3)
    .join(" ");
  document.getElementById("ssub").textContent = "€" + r.sub.toFixed(2);
  document.getElementById("sfee").textContent = "€" + r.fee.toFixed(2);
  document.getElementById("stax").textContent = "€" + r.tax.toFixed(2);
  document.getElementById("stot").textContent = "€" + r.total.toFixed(2);
}
function selPM(el, m) {
  document.querySelectorAll(".pm").forEach((x) => x.classList.remove("on"));
  el.classList.add("on");
  document.getElementById("cff").style.display =
    m === "card" ? "block" : "none";
}
function fmtCN(i) {
  let v = i.value.replace(/\D/g, "").substring(0, 16);
  v = v.replace(/(.{4})/g, "$1 ").trim();
  i.value = v;
}
function fmtEX(i) {
  let v = i.value.replace(/\D/g, "");
  if (v.length >= 2) v = v.substring(0, 2) + "/" + v.substring(2, 4);
  i.value = v;
}
function updCV() {
  const n = document.getElementById("ccn").value || "•••• •••• •••• ••••";
  const e = document.getElementById("cce").value || "MM/YY";
  const nm = (
    document.getElementById("ccnm").value || "FULL NAME"
  ).toUpperCase();
  document.getElementById("cvn").textContent = n;
  document.getElementById("cvex").textContent = e;
  document.getElementById("cvnm").textContent = nm;
  const raw = document.getElementById("ccn").value.replace(/\s/g, "");
  document.getElementById("ccbr").textContent = raw.startsWith("4")
    ? "💳 Visa"
    : raw.startsWith("5")
      ? "💳 MC"
      : raw.startsWith("3")
        ? "💳 Amex"
        : "💳";
}
function doPay() {
  const r = DB.payTgt || DB.reservations.find((x) => !x.paid);
  if (!r) {
    toast("⚠️", "Nothing to pay", "Select a reservation first");
    return;
  }
  if (document.getElementById("cff").style.display !== "none") {
    if (document.getElementById("ccn").value.replace(/\s/g, "").length < 16) {
      toast("⚠️", "Invalid card", "Enter 16-digit number");
      return;
    }
    if (document.getElementById("cce").value.length < 5) {
      toast("⚠️", "Invalid expiry", "Enter MM/YY");
      return;
    }
    if (document.getElementById("ccc").value.length < 3) {
      toast("⚠️", "Invalid CVV", "3 digits required");
      return;
    }
    if (!document.getElementById("ccnm").value.trim()) {
      toast("⚠️", "Missing name", "Enter cardholder name");
      return;
    }
  }
  toast("🔄", "Processing…", "Contacting payment gateway");
  setTimeout(() => {
    r.paid = true;
    r.status = "active";
    DB.payments.push({
      id: "PAY-" + ++DB.nP,
      resId: r.id,
      amount: r.total,
      at: new Date().toISOString(),
    });
    DB.payTgt = null;
    document.getElementById("ps-ref").textContent = r.id;
    document.getElementById("ps-det").innerHTML =
      `💶 €${r.total.toFixed(2)} charged<br>⚡ ${r.stationName}<br>📅 ${r.date} at ${r.time}`;
    document.getElementById("pm-ov").classList.add("open");
    toast("✅", "Payment Confirmed!", "€" + r.total.toFixed(2));
    updSum();
  }, 1600);
}

// ══════ UTILS ══════
function tod() {
  return new Date().toISOString().split("T")[0];
}
let _tt;
function toast(icon, txt, sub) {
  clearTimeout(_tt);
  document.getElementById("ti").textContent = icon;
  document.getElementById("tt").textContent = txt;
  document.getElementById("ts2").textContent = sub || "";
  const t = document.getElementById("toast");
  t.classList.add("show");
  _tt = setTimeout(() => t.classList.remove("show"), 3500);
}
function joinWL(e) {
  e.preventDefault();
  toast(
    "🎉",
    "You're on the waitlist!",
    document.getElementById("wl-em").value,
  );
  document.getElementById("wl-em").value = "";
}

// ══════ TICKER ══════
const items = [
  "Find chargers faster",
  "Book before arrival",
  "Pay in one app",
  "Plan smarter routes",
  "Real-time availability",
  "500+ planned stations",
  "24/7 support",
  "One unified platform",
];
const tr = document.getElementById("ticker");
const full = [...items, ...items]
  .map((i) => `<div class="bitem"><em>⚡</em>${i}</div>`)
  .join("");
tr.innerHTML = full + full;

// ══════ LIVE UPDATES ══════
setInterval(() => {
  const live = DB.stations.filter((s) => s.status !== "offline");
  const s = live[Math.floor(Math.random() * live.length)];
  if (s.status === "available" && s.free > 1) {
    s.free--;
    if (s.free === 0) s.status = "busy";
    toast("📡", "Live Update", s.name.split(" ")[0] + ": " + s.free + " free");
  } else if (s.status === "busy") {
    s.free = Math.min(s.free + 1, s.connectors);
    if (s.free > 0) s.status = "available";
    toast("⚡", "Connector freed", s.name.split(" ")[0]);
  }
  renderSt();
}, 18000);
// ══════ ALMATY APP (inlined) ══════
// Notes:
// - This code is copied from `pluggo-almaty (1).html`
// - DOMContentLoaded wrapper was removed, because `openApp()` starts the app.
// - `startAlmatyApp()` is idempotent (runs init only once).

const FAVORITES_KEY = "pluggoFavorites";
let favorites = new Set(
  JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"),
);
function persistFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
}

function brandClass(b) {
  return BRAND_CLASS[b] || "brand-other";
}

function starsHTML(r) {
  if (!r)
    return '<span style="color:var(--muted);font-size:10px;">No rating</span>';
  const n = Math.round(r);
  return (
    "★".repeat(n) +
    "☆".repeat(5 - n) +
    ` <span style="color:var(--muted2);font-size:9px;">${r.toFixed(1)}</span>`
  );
}

function isOpen(s) {
  return s.hours === "Open 24 hours";
}

function getFiltered() {
  const q = document.getElementById("search-input").value.toLowerCase();
  let list = STATIONS.filter((s) => {
    const mf =
      activeFilter === "all" ||
      s.brand === activeFilter ||
      (activeFilter === "Other" &&
        !["Tesla", "BMW", "Porsche", "MyCharge", "VOLTAU"].includes(s.brand));
    const ms = fastOnly ? s.fast : true;
    const mq =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q) ||
      s.brand.toLowerCase().includes(q);
    return mf && ms && mq;
  });
  if (sortMode === "rating")
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else if (sortMode === "name")
    list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sortMode === "distance" && userLat !== null)
    list.sort((a, b) => getDist(a) - getDist(b));
  return list;
}

function renderList() {
  const list = document.getElementById("station-list");
  const noRes = document.getElementById("no-results");
  const stations = getFiltered();
  list.innerHTML = "";
  if (!stations.length) {
    noRes.style.display = "block";
    document.getElementById("list-count").textContent = "0";
    return;
  }
  noRes.style.display = "none";
  document.getElementById("list-count").textContent = stations.length;
  document.getElementById("s-count").textContent = stations.length;

  stations.forEach((s) => {
    const dist = getDist(s);
    const card = document.createElement("div");
    card.className =
      "station-card" +
      (activeStation === s.id ? " active" : "") +
      (favorites.has(s.id) ? " favorited" : "");
    card.dataset.id = s.id;
    card.innerHTML = `
      <div class="card-top">
        <div class="card-name">${s.name}</div>
        <div class="card-badges">
          ${s.fast ? '<span class="fast-badge">⚡ DC</span>' : ""}
          <span class="card-brand ${brandClass(s.brand)}">${s.brand}</span>
        </div>
      </div>
      <div class="card-addr">${s.address}</div>
      <div class="card-bottom">
        <div class="stars">${starsHTML(s.rating)}</div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${dist !== null ? `<span class="dist-badge">${dist.toFixed(1)} km</span>` : ""}
          <div class="card-hours ${isOpen(s) ? "open" : ""}">
            ${isOpen(s) ? "● 24/7" : s.hours.split(" ")[0]}
          </div>
        </div>
      </div>
      <button class="fav-btn fav-star" title="Save" onclick="toggleFav(event,${s.id})">
        ${favorites.has(s.id) ? "★" : "☆"}
      </button>
    `;
    card.addEventListener("click", () => openStation(s.id));
    list.appendChild(card);
  });
}

function openStation(id) {
  const s = STATIONS.find((x) => x.id === id);
  if (!s) return;
  activeStation = id;
  document
    .querySelectorAll(".station-card")
    .forEach((c) =>
      c.classList.toggle("active", parseInt(c.dataset.id) === id),
    );

  map.flyTo([s.lat, s.lng], 15, { duration: 1 });

  const dist = getDist(s);
  const bat = parseInt(document.getElementById("bat-slider").value);
  const rng = parseInt(document.getElementById("range-slider").value);
  const curRange = (bat / 100) * rng;
  const reachable = dist !== null && curRange >= dist;

  const rangeHtml =
    dist !== null
      ? `Distance: <span style="color:var(--neon-sat)">${dist.toFixed(
          1,
        )} km</span> — <span class="${reachable ? "reachable" : "unreachable"}">${
          reachable ? "✓ Reachable" : "✗ Out of range"
        } (${curRange.toFixed(0)} km left)</span>`
      : `Enable location for range check.`;
  document.getElementById("range-result").innerHTML = rangeHtml;

  const reviewsHtml = s.reviews.length
    ? `<div class="review-list">${s.reviews
        .slice(0, 3)
        .map((r) => `<div class="review-item">"${r}"</div>`)
        .join("")}</div>`
    : "";

  const isFav = favorites.has(id);

  document.getElementById("detail-content").innerHTML = `
    <div class="detail-brand-tag ${brandClass(s.brand)}">${s.brand}</div>
    ${s.fast ? '<span class="speed-chip chip-fast">⚡ DC Fast</span> ' : ""}
    <div class="detail-name">${s.name}</div>
    <div class="detail-addr">${s.address}, Almaty</div>
    <div class="detail-row"><span class="detail-key">Status</span><span class="detail-val ${
      isOpen(s) ? "green" : "amber"
    }">${isOpen(s) ? "● Open 24/7" : s.hours}</span></div>
    <div class="detail-row"><span class="detail-key">Type</span><span class="detail-val blue">${s.type}</span></div>
    <div class="detail-row"><span class="detail-key">Power</span><span class="detail-val amber">${s.power}</span></div>
    <div class="detail-row"><span class="detail-key">Rating</span><span class="detail-val">${
      s.rating ? s.rating.toFixed(1) + "/5 (" + s.rc + " reviews)" : "No rating"
    }</span></div>
    ${dist !== null ? `<div class="detail-row"><span class="detail-key">Distance</span><span class="detail-val blue">${dist.toFixed(1)} km away</span></div>` : ""}
    ${
      s.phone
        ? `<div class="detail-row"><span class="detail-key">Phone</span><span class="detail-val">${s.phone}</span></div>`
        : ""
    }
    ${reviewsHtml}
    <div class="detail-actions">
      <a class="btn-dir" href="https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}" target="_blank">↗ Google Maps</a>
      <a class="btn-waze" href="https://waze.com/ul?ll=${s.lat},${s.lng}&navigate=yes" target="_blank">◈ Waze</a>
      <a class="btn-yandex" href="https://maps.yandex.ru/?rtext=~${s.lat},${s.lng}&rtt=auto" target="_blank">⊛ Yandex Maps</a>
      <a class="btn-2gis" href="https://2gis.kz/almaty/routes/points/%3F%2C%3F~${s.lng}%2C${s.lat}" target="_blank">◉ 2GIS</a>
    </div>
    <button class="detail-fav-btn ${isFav ? "saved" : ""}" onclick="toggleFavDetail(${id})">
      ${isFav ? "★ Saved" : "☆ Save station"}
    </button>
  `;

  document.getElementById("detail-panel").style.display = "block";
}

function closeDetail() {
  document.getElementById("detail-panel").style.display = "none";
  activeStation = null;
  document
    .querySelectorAll(".station-card")
    .forEach((c) => c.classList.remove("active"));
}

function toggleFav(e, id) {
  e.stopPropagation();
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  persistFavorites();
  renderList();
  renderFavs();
  if (activeStation === id) openStation(id);
}

function toggleFavDetail(id) {
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  persistFavorites();
  renderList();
  renderFavs();
  openStation(id);
}

function renderFavs() {
  const el = document.getElementById("favs-list");
  const empty = document.getElementById("favs-empty");
  if (!favorites.size) {
    el.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";
  el.innerHTML = [...favorites]
    .map((id) => {
      const s = STATIONS.find((x) => x.id === id);
      if (!s) return "";
      return `<div class="fav-item">
        <span class="fav-item-name" onclick="openStation(${id});showTab('range')">${s.name}</span>
        <button class="fav-remove" onclick="toggleFavDetail(${id})">✕</button>
      </div>`;
    })
    .join("");
}

function showTab(tab) {
  document.querySelectorAll(".tab-btn").forEach((b, i) => {
    b.classList.toggle("active", ["range", "cost", "favs"][i] === tab);
  });
  document
    .querySelectorAll(".tab-content")
    .forEach((t) => t.classList.remove("active"));
  document.getElementById("tab-" + tab).classList.add("active");
}

function startAlmatyApp() {
  if (!almatyStarted) {
    almatyStarted = true;
    initMap();
    renderList();
    renderFavs();
    updateCost();

    // Ensure Leaflet recalculates layout now that it's visible.
    setTimeout(() => {
      if (map && typeof map.invalidateSize === "function") map.invalidateSize();
    }, 100);

    document.getElementById("search-input").addEventListener("input", () => {
      renderList();
      updateMapMarkers();
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        activeFilter = this.dataset.filter;
        renderList();
        updateMapMarkers();
      });
    });

    document
      .getElementById("sort-select")
      .addEventListener("change", function () {
        sortMode = this.value;
        renderList();
      });

    document
      .getElementById("speed-toggle")
      .addEventListener("click", function () {
        fastOnly = !fastOnly;
        this.classList.toggle("active", fastOnly);
        this.dataset.fast = fastOnly ? "1" : "0";
        renderList();
        updateMapMarkers();
      });

    document
      .getElementById("bat-slider")
      .addEventListener("input", updateRange);
    document
      .getElementById("range-slider")
      .addEventListener("input", updateRange);

    document.getElementById("kwh-slider").addEventListener("input", () => {
      document.getElementById("kwh-val").textContent =
        document.getElementById("kwh-slider").value + " kWh";
      updateCost();
    });

    document
      .getElementById("net-select")
      .addEventListener("change", updateCost);
  } else {
    if (map && typeof map.invalidateSize === "function") map.invalidateSize();
    renderList();
    renderFavs();
    updateCost();
    updateMapMarkers();
  }
}
