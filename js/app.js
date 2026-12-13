/* Raseed — app logic (local data, forms, pages, notifications). */
/* ============ ICONS ============ */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  subs: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.3c2.4.2 4 1.8 4.6 4.7"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18M6 6l9-3 1.5 3"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.01"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  renew: '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  wa: '<path d="M20.5 3.5A11 11 0 0 0 3.2 16.9L2 22l5.2-1.4A11 11 0 0 0 20.5 3.5zM12 20a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.3 8.3 0 1 1 12 20zm4.5-6.2c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" fill="currentColor" stroke="none"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 8H6"/>',
  down: '<path d="M12 4v12M6 11l6 6 6-6M4 20h16"/>',
  up: '<path d="M12 20V8M6 13l6-6 6 6M4 4h16"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 11h8M8 15h8M8 19h5"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  back: '<path d="M20 7H9l-5 5 5 5h11zM12 10l4 4M16 10l-4 4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  finger:
    '<path d="M12 11v4a6 6 0 0 1-1 3.3M8.5 7.2A5 5 0 0 1 17 11v2.5M7 11a5 5 0 0 1 .3-1.7M17 17.5a13 13 0 0 1-.6 2.5M4.5 15.5a9 9 0 0 1-.5-3V11a8 8 0 0 1 14.5-4.6M20 11v1.5M9 14a12 12 0 0 1-.3 4.6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  mega: '<path d="M3 10v4h3l7 5V5L6 10zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>',
  share:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  report:
    '<path d="M3.5 20.5h17"/><rect x="5" y="14" width="3.2" height="6" rx="1.2" fill="currentColor" stroke="none"/><rect x="10.4" y="10.5" width="3.2" height="9.5" rx="1.2" fill="currentColor" stroke="none"/><rect x="15.8" y="12.5" width="3.2" height="7.5" rx="1.2" fill="currentColor" stroke="none"/><path d="m4 9 5-3.2 4 2.2 6.5-5"/><path d="M16 3h3.6v3.6"/>',
  menu: '<rect x="3" y="3" width="7.5" height="7.5" rx="2.2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2"/>',
  msg: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/><path d="M8 10h8M8 13h5"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevU: '<path d="m6 15 6-6 6 6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  chevL: '<path d="m15 6-6 6 6 6"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.4 4.2-6.5 8-6.5s7 2.1 8 6.5"/>',
  phone:
    '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
};
const LOGO = `<rect width="48" height="48" rx="13" fill="#11142a"/><g transform="scale(.4)"><path d="M59.26 92 46.94 69.12H45.09V92H27.84V29.96H55.04Q62.52 29.96 67.71 32.56Q72.9 35.15 75.54 39.68Q78.18 44.22 78.18 49.85Q78.18 56.18 74.7 60.98Q71.23 65.78 64.54 67.8L78.53 92ZM45.09 57.33H53.63Q57.15 57.33 58.91 55.66Q60.67 53.98 60.67 50.82Q60.67 47.82 58.86 46.11Q57.06 44.39 53.63 44.39H45.09Z" fill="#ffffff"/><g transform="translate(52 40) scale(1.3)"><path d="M26.5 9.5 15 26.5h8l-1.8 12L33 21.5h-8.2z" fill="#4cc9f0" stroke="#11142a" stroke-width="3" stroke-linejoin="round"/></g></g>`;
const I = (n, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${P[n] || ""}</svg>`;

const t = (k, v) => {
  let s = (L[S.settings.lang] || L.ar)[k] ?? L.en[k] ?? k;
  if (v) for (const x in v) s = s.replaceAll("{" + x + "}", v[x]);
  return s;
};

/* ============ STATE ============ */
const KEY = "subman_v1";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addMonths = (s, n) => {
  const d = parse(s);
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
  return ymd(d);
};
const fmtTime = (hm) => {
  const [h, m] = hm.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? t("am") : t("pm")}`;
};
const NOEND = "9999-12-31";
const daysLeft = (s) => Math.round((parse(s) - parse(today())) / 864e5);
const COLORS = [
  "#e50914",
  "#00b388",
  "#7c5cff",
  "#f59e0b",
  "#0ea5e9",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
];
function defaults() {
  return {
    v: 2,
    settings: {
      lang: "ar",
      theme: "dark",
      currency: "$",
      remindDays: 3,
      notifTime: "10:00",
    },
    notes: [],
    security: { enabled: false, autoLock: 60 },
    services: [
      { id: "ushare", name: "Ushare", color: "#0ea5e9", unit: "GB" },
      { id: "netflix", name: "Netflix", color: "#e50914", unit: "Profile" },
      { id: "shahid", name: "Shahid", color: "#00b388", unit: "Profile" },
    ],
    accounts: [],
    customers: [],
    subs: [],
    products: [],
    tx: [],
  };
}
let S;
try {
  S = JSON.parse(localStorage.getItem(KEY));
} catch (e) {
  S = null;
}
if (!S || !S.settings) S = defaults();
function migrate() {
  for (const k of ["accounts", "customers", "subs", "products", "tx", "services", "notes"]) S[k] = S[k] || [];
  S.security = S.security || { enabled: false, autoLock: 60 };
  // The old "opening balance" setting is now a normal deposit, so it shows in the wallet history
  const ob = parseFloat(S.settings.openingBalance) || 0;
  if (ob)
    S.tx.push({
      id: uid(),
      type: ob > 0 ? "in" : "out",
      amount: Math.abs(ob),
      category: ob > 0 ? "deposit" : "withdraw",
      note: t("openingNote"),
      date: today(),
    });
  delete S.settings.openingBalance;
  if (!S.settings.notifTime) {
    const h = Math.min(23, Math.max(0, parseInt(S.settings.notifHour) || 10));
    S.settings.notifTime = pad(h) + ":00";
  }
  delete S.settings.notifHour;
  S.meta = S.meta || {};
  S.sent = S.sent || {};
  const st = S.settings;
  if (st.bizName === undefined) st.bizName = "Digital TopUP";
  if (st.rate === undefined) st.rate = 89500;
  if (st.widgetBal === undefined) st.widgetBal = true;
  if (!S.templates) {
    S.templates = [
      { id: "rem", cat: "rem" },
      { id: "debt", cat: "debt" },
      { id: "out", cat: "out" },
      { id: "offer", cat: "offer" },
      { id: "thanks", cat: "thanks" },
    ];
    if (st.waTpl) S.templates[0].text = st.waTpl;
    if (st.waDebtTpl) S.templates[1].text = st.waDebtTpl;
  }
  delete st.waTpl;
  delete st.waDebtTpl;
  for (const x of S.subs) {
    if (x.charges === undefined) {
      x.charges =
        x.history && x.history.length ? x.history.reduce((a, h) => a + num(h.price), 0) : num(x.price);
    }
    delete x.paid;
  }
}
migrate();
const COLLS = ["customers", "subs", "accounts", "products", "tx", "notes", "services", "templates"];
const sig = (r) => JSON.stringify(r, (k, v) => (k === "u" ? undefined : v));
let SNAP = {};
function snapshot() {
  SNAP = {};
  for (const c of COLLS) {
    const m = {};
    for (const r of S[c] || []) m[r.id] = sig(r);
    SNAP[c] = m;
  }
}
function track() {
  const now = Date.now();
  S.deleted = S.deleted || {};
  for (const c of COLLS) {
    const old = SNAP[c] || {};
    const seen = {};
    for (const r of S[c] || []) {
      seen[r.id] = 1;
      if (old[r.id] !== sig(r)) r.u = now;
    }
    for (const id in old) if (!seen[id]) S.deleted[id] = now;
  }
  snapshot();
}
snapshot();
function save() {
  track();
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
  scheduleNotifs();
}

const UI = {
  tab: "home",
  subSeg: "subs",
  svcFilter: "all",
  statusFilter: "all",
  q: "",
  month: today().slice(0, 7),
};

/* ============ HELPERS ============ */
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const num = (v) => {
  let str = String(v ?? "").trim();
  // "1,234,567.5" -> thousands separators; "2,5" -> decimal comma
  str = /^-?\d{1,3}(,\d{3})+(\.\d*)?$/.test(str) ? str.replace(/,/g, "") : str.replace(",", ".");
  const n = parseFloat(str);
  return isFinite(n) ? n : 0;
};
// Format what the user types in a number field: 1234567.5 -> 1,234,567.5
function fmtNumStr(v) {
  let str = String(v ?? "").replace(/[^\d.\-]/g, "");
  if (!str) return "";
  const neg = str.startsWith("-") ? "-" : "";
  str = str.replace(/-/g, "");
  const dot = str.indexOf(".");
  let int = dot >= 0 ? str.slice(0, dot) : str;
  const dec = dot >= 0 ? "." + str.slice(dot + 1).replace(/\./g, "") : "";
  int = int.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return neg + int + dec;
}
// Live formatting for every number field, keeping the cursor after the same digit
document.addEventListener(
  "input",
  (e) => {
    const el = e.target;
    if (!el.matches || !el.matches("input[data-num]")) return;
    const caret = el.selectionStart ?? el.value.length;
    const digitsBefore = el.value.slice(0, caret).replace(/[^\d.]/g, "").length;
    const out = fmtNumStr(el.value);
    if (out === el.value) return;
    el.value = out;
    let pos = 0;
    for (let seen = 0; pos < out.length && seen < digitsBefore; pos++) if (/[\d.]/.test(out[pos])) seen++;
    try {
      el.setSelectionRange(pos, pos);
    } catch (err) {}
  },
  true,
); // capture phase: format before form listeners read the value
function money(n) {
  n = Math.round(num(n) * 100) / 100;
  const c = S.settings.currency || "$";
  const s = Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
  const sign = n < 0 ? "-" : "";
  return c === "$" || c === "€" || c === "£" ? `${sign}${c}${s}` : `${sign}${s} ${c}`;
}
// Signed amounts: no minus sign. Red = negative, normal = zero, green = profit
const tone = (value, cls) =>
  `<i class="v ${Math.round(num(value) * 100) ? cls : ""}">${money(Math.abs(num(value)))}</i>`;
const signed = (n) => tone(n, num(n) < 0 ? "neg" : "pos");
const owed = (n) => tone(n, "neg");
const earned = (n) => tone(n, "pos");
const profit = (n) => earned(Math.max(0, num(n)));
const toCover = (n, key = "toCoverCost") =>
  Math.round(num(n) * 100) < 0
    ? `<div class="to-cover">${t(key, { v: `<i class="v neg">${money(-num(n))}</i>` })}</div>`
    : "";
const costLine = (m) =>
  (m.cost ? `<div class="to-cover">${t("monthCostLine", { v: `<i class="v">${money(m.cost)}</i>` })}</div>` : "") +
  toCover(m.net);
function fmtDate(s) {
  if (!s) return "—";
  if (s >= NOEND) return t("noEnd");
  const d = parse(s);
  return d.toLocaleDateString(S.settings.lang === "ar" ? "ar-LB-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
const svc = (id) => S.services.find((x) => x.id === id) || { name: "?", color: "#888", unit: "" };
const cust = (id) => S.customers.find((x) => x.id === id) || { name: "?", phone: "" };
const acc = (id) => S.accounts.find((x) => x.id === id);
const initials = (n) =>
  (n || "?")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
function status(end) {
  const d = daysLeft(end);
  if (d < 0) return "expired";
  if (d <= num(S.settings.remindDays)) return "soon";
  return "active";
}
function whenTxt(end) {
  if (end >= NOEND) return "∞ " + t("noEnd");
  const d = daysLeft(end);
  if (d < 0) return t("endedAgo", { n: -d });
  if (d === 0) return t("today");
  return t("daysLeft", { n: d });
}
function stChip(end) {
  const s = status(end);
  const c = s === "expired" ? "c-bad" : s === "soon" ? "c-warn" : "c-ok";
  return `<span class="chip ${c}">${I("clock", "width=13 height=13")} ${whenTxt(end)}</span>`;
}
function addTx(type, amount, category, note, date, meta) {
  S.tx.push({
    id: uid(),
    type,
    amount: num(amount),
    category,
    note: note || "",
    date: date || today(),
    ...(S.settings.userName ? { by: S.settings.userName } : {}),
    ...(meta || {}),
  });
}
// "memo" records hold what a sale cost: they count in profit, never in the balance
const cashOf = (x) => (x.type === "in" ? x.amount : x.type === "out" ? -x.amount : 0);
const addCost = (amount, ref, note, date, period) =>
  addTx("memo", amount, "subcost", note, date, { ref, period });
const periodOf = (s) => (s.history || []).length || 1;
const costRec = (s) => S.tx.find((x) => x.category === "subcost" && x.ref === s.id && x.period === periodOf(s));
// deleting a subscription drops its cost only if nothing was ever paid for it
function dropUnpaidCost(ids) {
  const paid = new Set(S.tx.filter((x) => x.category === "sub").map((x) => x.ref));
  S.tx = S.tx.filter((x) => !(x.category === "subcost" && ids.includes(x.ref) && !paid.has(x.ref)));
}
function balance() {
  return S.tx.reduce((a, x) => a + cashOf(x), 0);
}
const REV = ["sub", "sale", "income"];
function monthStats(m) {
  const tx = S.tx.filter((x) => x.date.slice(0, 7) === m);
  const sum = (list, get = (x) => x.amount) => list.reduce((a, x) => a + get(x), 0);
  const rev = sum(tx.filter((x) => REV.includes(x.category)));
  const topup = sum(tx.filter((x) => x.category === "expense"));
  // packages bought + cost of single subscriptions + buy price of sold products
  const cost =
    sum(tx.filter((x) => x.category === "account" || x.category === "subcost")) +
    sum(tx.filter((x) => x.category === "sale"), (x) => num(x.costBasis));
  return { tx, rev, topup, cost, net: rev - cost };
}
const paidOf = (s) =>
  S.tx
    .filter((x) => x.ref === s.id && x.category === "sub")
    .reduce((a, x) => a + (x.type === "in" ? x.amount : -x.amount), 0);
const chargesOf = (s) => s.charges ?? num(s.price);
const dueOf = (s) => Math.max(0, Math.round((chargesOf(s) - paidOf(s)) * 100) / 100);
const payState = (s) => (dueOf(s) <= 0 ? "paid" : paidOf(s) > 0 ? "partial" : "unpaid");
function payChip(s) {
  const st = payState(s);
  return st === "paid"
    ? `<span class="chip c-ok">${t("paid")}</span>`
    : st === "partial"
      ? `<span class="chip c-part">${t("remainingDue")} <span class="ltr">${money(dueOf(s))}</span></span>`
      : `<span class="chip c-bad">${t("unpaid")}</span>`;
}
function debtsTotal() {
  return S.subs.reduce((a, s) => a + dueOf(s), 0);
}
function money2(n) {
  const st = S.settings;
  if (!st.second || !num(st.rate)) return "";
  const c = st.currency;
  if (c === "$") return Math.round(num(n) * num(st.rate)).toLocaleString("en-US") + " ل.ل";
  if (c === "ل.ل" || c === "LBP")
    return "$" + (num(n) / num(st.rate)).toLocaleString("en-US", { maximumFractionDigits: 2 });
  return "";
}
const m2 = (n) => {
  const x = money2(n);
  return x ? `<span class="sec2">≈ ${x}</span>` : "";
};
function fillTpl(tpl, s, c) {
  c = c || (s ? cust(s.customerId) : { name: "" });
  const sv = s ? svc(s.serviceId) : null;
  const pk = s ? acc(s.accountId) : null;
  const due = s ? dueOf(s) : S.subs.filter((x) => x.customerId === c.id).reduce((a, x) => a + dueOf(x), 0);
  const biz = (pk && pk.sig) || S.settings.bizName || "";
  const out = String(tpl)
    .replaceAll("{name}", c.name || "")
    .replaceAll("{service}", sv ? sv.name : "")
    .replaceAll("{date}", s ? fmtDate(s.end) : "")
    .replaceAll("{price}", s ? money(s.price) : "")
    .replaceAll("{due}", money(due))
    .replaceAll("{business}", biz);
  return biz
    ? out
    : out
        .split("\n")
        .map((l) => l.replace(/\s*[—–]\s*$/, ""))
        .join("\n")
        .trim();
}
const TPL_EM = { rem: "⏰", debt: "💰", out: "⚠️", offer: "🎉", thanks: "🙏", other: "💬" };
const tplById = (id) => S.templates.find((x) => x.id === id);
const tplName = (tp) => tp.name || t("tn_" + tp.id);
const tplText = (tp) => tp.text || { rem: t("waTpl"), debt: t("waDebtTpl") }[tp.id] || t("tt_" + tp.id);
function fillSample(txt) {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return String(txt)
    .replaceAll("{name}", t("sampleName"))
    .replaceAll("{service}", "Netflix")
    .replaceAll("{date}", fmtDate(ymd(d)))
    .replaceAll("{price}", money(5))
    .replaceAll("{due}", money(2))
    .replaceAll("{business}", S.settings.bizName || "Digital TopUP");
}
const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
// on phones the app link opens in place; on computers WhatsApp Web opens in a new tab
const WA_T = isPhone ? "" : ' target="_blank" rel="noopener"';
function waPhone(phone) {
  let p = String(phone || "")
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (d) => d.charCodeAt(0) & 15) // Arabic digits
    .replace(/[^\d+]/g, "");
  if (p.startsWith("+")) p = p.slice(1);
  else if (p.startsWith("00")) p = p.slice(2);
  else if (p.startsWith("0") && p.length <= 9) p = "961" + p.slice(1);
  else if (p.length <= 8 && p.length >= 7) p = "961" + p;
  p = p.replace(/\+/g, "");
  return p.startsWith("9610") ? "961" + p.slice(4) : p;
}
function waLink(phone, text) {
  const p = waPhone(phone),
    q = encodeURIComponent(text);
  return isPhone
    ? `whatsapp://send?${p ? `phone=${p}&` : ""}text=${q}`
    : `https://wa.me/${p}?text=${q}`;
}
function accUsage(a) {
  const subs = S.subs.filter((s) => s.accountId === a.id && status(s.end) !== "expired");
  const used = subs.reduce((x, s) => x + num(s.qty), 0);
  const rev = S.subs.filter((s) => s.accountId === a.id).reduce((x, s) => x + num(s.price), 0);
  const members = subs.length,
    slots = num(a.slots),
    cap = num(a.capacity);
  return {
    subs,
    used,
    rev,
    profit: rev - num(a.cost),
    members,
    slots,
    freeSlots: slots ? slots - members : null,
    left: cap ? Math.round((cap - used) * 100) / 100 : null,
    full: !!slots && members >= slots,
    over: !!cap && used > cap,
  };
}
let toastT;
function toast(m) {
  const el = document.getElementById("toast");
  el.textContent = m;
  el.classList.add("on");
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove("on"), m.length > 40 ? 4200 : 1900);
}

/* ============ ALERTS ============ */
function alerts() {
  const out = [];
  const rd = num(S.settings.remindDays);
  for (const s of S.subs) {
    const d = daysLeft(s.end);
    if (d <= rd && d >= -7)
      out.push({
        kind: d < 0 ? "bad" : "warn",
        d,
        txt: s.target
          ? t("memberAlert", {
              name: cust(s.customerId).name,
              target: LRI(s.target),
              svc: svc(s.serviceId).name + (acc(s.accountId) ? " «" + acc(s.accountId).label + "»" : ""),
              when: whenTxt(s.end),
            })
          : t("subExpAlert", {
              name: cust(s.customerId).name,
              svc: svc(s.serviceId).name,
              when: whenTxt(s.end),
            }),
        sub: s.id,
      });
  }
  for (const a of S.accounts) {
    const u = accUsage(a);
    const sv = svc(a.serviceId);
    if (a.end) {
      const d = daysLeft(a.end);
      if (d <= rd && d >= -7)
        out.push({
          kind: d < 0 ? "bad" : "warn",
          d,
          txt: t("accExpAlert2", {
            svc: sv.name,
            acc: a.label,
            line: a.login ? "(" + LRI(a.login) + ") " : "",
            when: whenTxt(a.end),
            n: u.members,
          }),
          acc: a.id,
        });
    }
    if (u.over && status(a.end || today()) !== "expired")
      out.push({
        kind: "bad",
        d: 0,
        txt: t("accOverAlert", {
          svc: sv.name,
          acc: a.label,
          u: u.used + " " + (sv.unit || ""),
          c: num(a.capacity) + " " + (sv.unit || ""),
        }),
        accE: a.id,
      });
  }
  for (const n of S.notes) {
    if (!n.remindAt) continue;
    const d = Math.round((parse(n.remindAt.slice(0, 10)) - parse(today())) / 864e5);
    if (d <= 0 && d >= -2)
      out.push({ kind: "warn", d, txt: "📝 " + (n.title || (n.body || "").slice(0, 40)), note: n.id });
  }
  for (const p of S.products) {
    if (num(p.low) > 0 && num(p.stock) < num(p.low))
      out.push({ kind: "warn", d: 0, txt: t("lowStockAlert", { name: p.name, n: p.stock }), prod: p.id });
  }
  return out.sort((a, b) => a.d - b.d);
}

/* ============ NATIVE NOTIFICATIONS (Capacitor) ============ */
const Cap = () =>
  window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()
    ? window.Capacitor.Plugins
    : null;
let notifT;
function scheduleNotifs() {
  clearTimeout(notifT);
  notifT = setTimeout(() => {
    doSchedule();
    updateWidget();
  }, 800);
}
async function doSchedule() {
  const C = Cap();
  if (!C || !C.LocalNotifications) return;
  const LN = C.LocalNotifications;
  try {
    const perm = await LN.checkPermissions();
    if (perm.display !== "granted") return;
    const pend = await LN.getPending();
    if (pend.notifications.length)
      await LN.cancel({ notifications: pend.notifications.map((n) => ({ id: n.id })) });
    const list = [];
    const now = new Date();
    const [hr, mn] = (S.settings.notifTime || "10:00").split(":").map(Number);
    const rd = num(S.settings.remindDays);
    const at = (dateStr, offset) => {
      const d = parse(dateStr);
      d.setDate(d.getDate() - offset);
      d.setHours(hr, mn, 0, 0);
      return d;
    };
    const push = (date, title, body) => {
      if (date.getFullYear() > 3000) return;
      if (date > now && list.length < 200)
        list.push({
          id: list.length + 1,
          title,
          body,
          schedule: { at: date, allowWhileIdle: true },
          smallIcon: "ic_stat_name",
        });
    };
    for (const n of S.notes) {
      if (n.remindAt) {
        const d = new Date(n.remindAt);
        push(d, "📝 " + (n.title || t("notes")), (n.body || "").slice(0, 120));
      }
    }
    for (const s of S.subs) {
      const c = cust(s.customerId).name,
        sv = svc(s.serviceId).name + (acc(s.accountId) ? " «" + acc(s.accountId).label + "»" : "");
      const msg = (w) =>
        s.target
          ? t("memberAlert", { name: c, target: LRI(s.target), svc: sv, when: w })
          : t("subExpAlert", { name: c, svc: sv, when: w });
      if (rd > 0) push(at(s.end, rd), `⏳ ${svc(s.serviceId).name}`, msg(t("daysLeft", { n: rd })));
      push(at(s.end, 0), `⚠️ ${svc(s.serviceId).name}`, msg(t("today")));
    }
    for (const a of S.accounts) {
      if (!a.end) continue;
      const sv = svc(a.serviceId).name;
      const n = accUsage(a).members,
        line = a.login ? "(" + LRI(a.login) + ") " : "";
      if (rd > 0)
        push(
          at(a.end, rd),
          `⏳ ${sv}`,
          t("accExpAlert2", { svc: sv, acc: a.label, line, when: t("daysLeft", { n: rd }), n }),
        );
      push(at(a.end, 0), `⚠️ ${sv}`, t("accExpAlert2", { svc: sv, acc: a.label, line, when: t("today"), n }));
    }
    list.forEach((n) => delete n.smallIcon);
    {
      const base = S.meta.lastShared || S.meta.firstRun || today();
      const d = parse(base);
      d.setDate(d.getDate() + 7);
      d.setHours(hr, mn, 0, 0);
      if (d <= now) {
        d.setTime(now.getTime());
        d.setDate(d.getDate() + 1);
        d.setHours(hr, mn, 0, 0);
      }
      push(d, "📦 Raseed", t("backupNotif"));
    }
    if (list.length) await LN.schedule({ notifications: list });
  } catch (e) {
    console.warn(e);
  }
}
async function enableNotifs() {
  const C = Cap();
  if (C && C.LocalNotifications) {
    try {
      const r = await C.LocalNotifications.requestPermissions();
      if (r.display === "granted") {
        toast(t("notifOn"));
        doSchedule();
      } else toast("✗");
    } catch (e) {
      toast(t("notifOff"));
    }
    return;
  }
  try {
    if ("Notification" in window) {
      const r = await Notification.requestPermission();
      if (r === "granted") {
        toast(t("notifOn"));
        webNotify();
        return;
      }
    }
  } catch (e) {}
  toast(t("notifOff"));
}
function webNotify() {
  try {
    if (Cap() || !("Notification" in window) || Notification.permission !== "granted") return;
    const a = alerts();
    if (!a.length) return;
    const body = a
      .slice(0, 3)
      .map((x) => x.txt)
      .join("\n");
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then((r) =>
        r.showNotification(t("appName"), { body, icon: "icons/icon-192.png", tag: "raseed-daily" }),
      );
      return;
    }
    new Notification(t("appName"), {
      body: a
        .slice(0, 3)
        .map((x) => x.txt)
        .join("\n"),
    });
  } catch (e) {}
}

/* ============ SHEET / FORMS ============ */
const ov = document.getElementById("ov"),
  sheet = document.getElementById("sheet"),
  sb = document.getElementById("sheetBody");
function openSheet(html) {
  sb.innerHTML = html;
  ov.classList.add("on");
  sheet.classList.add("on");
  sheet.scrollTop = 0;
}
function closeSheet() {
  ov.classList.remove("on");
  sheet.classList.remove("on");
}
ov.onclick = closeSheet;
document.getElementById("sheetX").onclick = closeSheet;
function confirmBox(msg, cb) {
  openSheet(
    `<h2>${I("alert", "width=22 height=22")} ${esc(msg)}</h2><div class="btns"><button class="btn danger" id="cY">${t("yes")}</button><button class="btn ghost" id="cN">${t("no")}</button></div>`,
  );
  document.getElementById("cY").onclick = () => {
    closeSheet();
    cb();
  };
  document.getElementById("cN").onclick = closeSheet;
}

/* generic form builder */
const MONEY_KEYS = ["price", "paidNow", "amount", "cost", "buy", "sell"];
function altCur() {
  const st = S.settings,
    r = num(st.rate);
  if (!r) return null;
  if (st.currency === "$")
    return {
      sym: "ل.ل",
      main: "$",
      toMain: (v) => Math.round((v / r) * 100) / 100,
      toAlt: (v) => Math.round(v * r),
      fmt: (v) => Math.round(v).toLocaleString("en-US") + " ل.ل",
    };
  if (st.currency === "ل.ل" || st.currency === "LBP")
    return {
      sym: "$",
      main: st.currency,
      toMain: (v) => Math.round(v * r),
      toAlt: (v) => Math.round((v / r) * 100) / 100,
      fmt: (v) => "$" + v.toLocaleString("en-US", { maximumFractionDigits: 2 }),
    };
  return null;
}
function field(f, val) {
  if (f.money) {
    const a = altCur();
    return `<div class="f" data-k="${f.k}"><label for="f_${f.k}">${esc(f.label)}${f.req ? " *" : ""}</label><div class="money-in"><input id="f_${f.k}" name="${f.k}" type="text" inputmode="decimal" autocomplete="off" data-num value="${esc(fmtNumStr(val))}"><select name="${f.k}__cur" data-cur="${f.k}"><option value="main">${esc(a.main)}</option><option value="alt">${esc(a.sym)}</option></select></div><div class="conv" data-conv="${f.k}"></div></div>`;
  }
  const id = "f_" + f.k;
  const lab = f.label ? `<label for="${id}">${esc(f.label)}${f.req ? " *" : ""}</label>` : "";
  if (f.type === "select")
    return `<div class="f" data-k="${f.k}">${lab}<select id="${id}" name="${f.k}">${f.options.map((o) => `<option value="${esc(o.v)}" ${String(o.v) === String(val) ? "selected" : ""}>${esc(o.l)}</option>`).join("")}</select></div>`;
  if (f.type === "textarea")
    return `<div class="f" data-k="${f.k}">${lab}<textarea id="${id}" name="${f.k}">${esc(val)}</textarea></div>`;
  if (f.type === "toggle")
    return `<div class="f" data-k="${f.k}"><button type="button" class="tog" data-tog="${f.k}" style="width:100%"><span>${esc(f.label)}</span><span class="sw ${val ? "on" : ""}"></span></button><input type="hidden" name="${f.k}" value="${val ? 1 : ""}"></div>`;
  if (f.type === "color")
    return `<div class="f" data-k="${f.k}">${lab}<div class="colors">${COLORS.map((c) => `<button type="button" data-col="${c}" class="${c === val ? "on" : ""}" style="background:${c}"></button>`).join("")}</div><input type="hidden" name="${f.k}" value="${esc(val || COLORS[0])}"></div>`;
  return `<div class="f" data-k="${f.k}">${lab}<input id="${id}" name="${f.k}" type="${f.type === "number" ? "text" : f.type || "text"}" ${f.type === "number" ? 'inputmode="decimal" autocomplete="off" data-num' : ""} ${f.ph ? `placeholder="${esc(f.ph)}"` : ""} value="${esc(f.type === "number" ? fmtNumStr(val) : val)}"></div>`;
}
function formHTML(fields, data) {
  let h = "";
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (f.half && fields[i + 1] && fields[i + 1].half) {
      h += `<div class="row2">${field(f, data[f.k] ?? f.def ?? "")}${field(fields[i + 1], data[fields[i + 1].k] ?? fields[i + 1].def ?? "")}</div>`;
      i++;
    } else h += field(f, data[f.k] ?? f.def ?? "");
  }
  return h;
}
function collect(root) {
  const o = {};
  root.querySelectorAll("[name]").forEach((el) => (o[el.name] = el.value));
  return o;
}
let FORMN = 0;
const pageEl = document.getElementById("page");
function openPage(title, html, formId) {
  closeSheet();
  document.getElementById("pgTitle").textContent = title;
  const b = document.getElementById("pgBody");
  b.innerHTML = `<div class="page-in">${html}</div>`;
  b.scrollTop = 0;
  pageEl.classList.remove("hidden", "on");
  void pageEl.offsetWidth;
  pageEl.classList.add("on");
  document.getElementById("pgSave").textContent = t("save");
  document.getElementById("pgSave").classList.toggle("hidden", !formId);
  document.getElementById("pgSave").onclick = () => {
    const f = document.getElementById(formId);
    if (!f) return;
    if (f.requestSubmit) f.requestSubmit();
    else f.querySelector("[type=submit]").click();
  };
}
function closePage() {
  pageEl.classList.add("hidden");
  document.getElementById("pgBody").innerHTML = "";
}
const pageOpen = () => !pageEl.classList.contains("hidden");
function openForm({ title, fields, data = {}, onSubmit, onDelete, onDeleteClick, onChange, note, popup }) {
  const AC = altCur();
  fields.forEach((f) => {
    f.money = !!(AC && f.type === "number" && MONEY_KEYS.includes(f.k));
    if (f.money) f.half = false;
  });
  const fid = "frm" + ++FORMN;
  const inner = `${note ? `<div class="note">${note}</div>` : ""}<form id="${fid}" class="frm">${formHTML(fields, data)}<button class="btn" type="submit">${I("check")} ${t("save")}</button>${onDelete || onDeleteClick ? `<button class="btn danger" type="button" data-del>${I("trash")} ${t("delete")}</button>` : ""}</form>`;
  if (popup) openSheet(`<h2>${esc(title)}</h2>${inner}`);
  else openPage(title, inner, fid);
  const frm = document.getElementById(fid);
  const done = () => {
    if (popup) closeSheet();
    else closePage();
  };
  frm.addEventListener("click", (e) => {
    const tg = e.target.closest("[data-tog]");
    if (tg) {
      const inp = frm.querySelector(`[name="${tg.dataset.tog}"]`);
      inp.value = inp.value ? "" : "1";
      tg.querySelector(".sw").classList.toggle("on", !!inp.value);
      onChange && onChange(frm, tg.dataset.tog);
    }
    const cb = e.target.closest("[data-col]");
    if (cb) {
      const w = cb.parentElement;
      w.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
      cb.classList.add("on");
      w.nextElementSibling.value = cb.dataset.col;
    }
  });
  const convUpd = (k) => {
    const inp = frm.querySelector(`[name="${k}"]`),
      cs = frm.querySelector(`[name="${k}__cur"]`),
      out = frm.querySelector(`[data-conv="${k}"]`);
    if (!out) return;
    out.textContent =
      cs.value === "alt" && inp.value !== ""
        ? t("convHint", { v: "\u2066" + money(AC.toMain(num(inp.value))) + "\u2069" })
        : "";
  };
  frm.addEventListener("change", (e) => {
    const k = e.target.dataset && e.target.dataset.cur;
    if (k) {
      const inp = frm.querySelector(`[name="${k}"]`);
      if (inp.value !== "") {
        inp.value = fmtNumStr(
          e.target.value === "alt" ? AC.toAlt(num(inp.value)) : AC.toMain(num(inp.value)),
        );
      }
      convUpd(k);
    }
  });
  frm.addEventListener("input", (e) => {
    if (e.target.name && frm.querySelector(`[name="${e.target.name}__cur"]`)) convUpd(e.target.name);
  });
  frm.addEventListener("change", (e) => onChange && onChange(frm, e.target.name));
  frm.onsubmit = (e) => {
    e.preventDefault();
    const v = collect(frm);
    v.__orig = {};
    fields.forEach((f) => {
      if (f.money && v[f.k + "__cur"] === "alt" && v[f.k] !== "") {
        v.__orig[f.k] = AC.fmt(num(v[f.k]));
        v[f.k] = String(AC.toMain(num(v[f.k])));
      }
    });
    const oN = (k) => (v.__orig[k] ? ` (${t("paidInAlt", { v: v.__orig[k] })})` : "");
    v.__note = oN;
    for (const f of fields) {
      if (
        f.req &&
        !String(v[f.k] ?? "").trim() &&
        !frm.querySelector(`[data-k="${f.k}"]`).classList.contains("hidden")
      ) {
        toast(t("required"));
        return;
      }
    }
    if (onSubmit(v, frm) !== false) {
      save();
      done();
      render();
      toast(t("saved"));
    }
  };
  const db = frm.querySelector("[data-del]");
  if (db)
    db.onclick = () => {
      if (onDeleteClick) {
        onDeleteClick(done);
        return;
      }
      confirmBox(t("confirmDel"), () => {
        onDelete();
        save();
        done();
        render();
        toast(t("deleted"));
      });
    };
  onChange && onChange(frm, "__init");
}
const durOpts = (withNone) => [
  { v: "1", l: t("m1") },
  { v: "2", l: t("m2") },
  { v: "3", l: t("m3") },
  { v: "6", l: t("m6") },
  { v: "12", l: t("m12") },
  { v: "c", l: t("custom") },
  ...(withNone ? [{ v: "none", l: t("noDates") }] : []),
];
const isShared = (a) =>
  a.shared !== undefined
    ? !!a.shared
    : num(a.slots) > 0 || num(a.capacity) > 0 || S.subs.some((s) => s.accountId === a.id);
const LRI = (v) => "\u2066" + v + "\u2069";
// Active subscriptions of the package's service that are not linked to any package
const unlinkedSubs = (a) =>
  S.subs.filter((s) => s.serviceId === a.serviceId && !s.accountId && status(s.end) !== "expired");
const svcOpts = (withNew) => [
  ...S.services.map((s) => ({ v: s.id, l: s.name })),
  ...(withNew ? [{ v: "__newsvc", l: t("newService") }] : []),
];
function pickNewService(frm) {
  const sel = frm.querySelector("[name=serviceId]");
  sel.value = frm.__lastSvc || S.services[0]?.id || "";
  svcForm(null, {
    popup: true,
    onSaved: (x) => {
      sel.innerHTML = svcOpts(true)
        .map((o) => `<option value="${esc(o.v)}">${esc(o.l)}</option>`)
        .join("");
      sel.value = x.id;
      frm.__lastSvc = x.id;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    },
  });
}

/* ---- subscription form ---- */
function subForm(sub, preset = {}) {
  const isNew = !sub;
  sub = sub || {
    serviceId: preset.serviceId || (UI.svcFilter !== "all" && UI.svcFilter) || S.services[0]?.id,
    customerId: preset.customerId || "",
    start: today(),
    qty: 1,
    accountId: preset.accountId || "",
  };
  if (preset.accountId) {
    const a = acc(preset.accountId);
    if (a) sub.serviceId = a.serviceId;
  }
  const lockedPk = !!preset.accountId;
  const custOpts = () => [
    { v: "", l: "—" },
    { v: "__new", l: t("newCustomer") },
    ...[...S.customers].sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({ v: c.id, l: c.name })),
  ];
  const fields = [
    { k: "customerId", label: t("customer"), type: "select", options: custOpts(), req: true },
    { k: "serviceId", label: t("service"), type: "select", options: svcOpts(true) },
    { k: "accountId", label: t("pkSel"), type: "select", options: [{ v: "", l: t("noPk") }] },
    { k: "target", label: t("target"), ph: t("targetPh") },
    { k: "qty", label: t("qty"), type: "number" },
    { k: "price", label: t("price"), type: "number", req: true, half: isNew },
    ...(isNew ? [{ k: "paidNow", label: t("paidNow"), type: "number", half: true }] : []),
    { k: "cost", label: t("myCost"), type: "number" },
    { k: "start", label: t("start"), type: "date", half: true },
    { k: "dur", label: t("duration"), type: "select", options: durOpts(true), half: true },
    { k: "end", label: t("end"), type: "date" },
    { k: "notes", label: t("notes"), type: "textarea" },
  ];
  const data = {
    ...sub,
    dur: isNew ? "1" : sub.end >= NOEND ? "none" : "c",
    paidNow: 0,
    cost: (!isNew && costRec(sub)?.amount) || "",
    end: sub.end && sub.end < NOEND ? sub.end : addMonths(sub.start || today(), 1),
  };
  const oc = (frm, k) => {
    const g = (n) => frm.querySelector(`[name="${n}"]`),
      box = (n) => frm.querySelector(`[data-k="${n}"]`),
      show = (n, on) => box(n).classList.toggle("hidden", !on);
    const lab = (n, auto) => {
      const l = box(n).querySelector("label");
      if (!l) return;
      l.querySelector(".auto")?.remove();
      if (auto) l.insertAdjacentHTML("beforeend", `<span class="auto">· ${t("autoTag")}</span>`);
    };
    if (k === "customerId" && g("customerId").value === "__new") {
      g("customerId").value = frm.__lastCust || "";
      custForm(null, {
        popup: true,
        onSaved: (c) => {
          g("customerId").innerHTML = custOpts()
            .map((o) => `<option value="${esc(o.v)}">${esc(o.l)}</option>`)
            .join("");
          g("customerId").value = c.id;
          frm.__lastCust = c.id;
          oc(frm, "customerId");
        },
      });
      return;
    }
    if (k === "customerId" || k === "__init") frm.__lastCust = g("customerId").value;
    if (k === "serviceId" && g("serviceId").value === "__newsvc") {
      pickNewService(frm);
      return;
    }
    const sid = g("serviceId").value;
    frm.__lastSvc = sid;
    if (k === "__init" || k === "serviceId") {
      const keep = k === "__init" ? sub.accountId || "" : "";
      const mineActive = !isNew && status(sub.end) !== "expired";
      const accs = S.accounts.filter(
        (a) => a.serviceId === sid && isShared(a) && (daysLeft(a.end || NOEND) >= 0 || a.id === keep),
      );
      g("accountId").innerHTML =
        `<option value="">${t("noPk")}</option>` +
        accs
          .map((a) => {
            const u = accUsage(a);
            const isCur = a.id === keep && mineActive;
            const fullNow = u.full && !isCur;
            const info = u.slots
              ? fullNow
                ? "⛔ " + t("full")
                : "✅ " + t("free", { n: u.freeSlots + (isCur ? 1 : 0) })
              : "";
            return `<option value="${a.id}" ${fullNow ? "disabled" : ""}>\u2068${esc(a.label)}\u2069${info ? " \u200F— " + info : ""}</option>`;
          })
          .join("") +
        `<option value="__newacc">${t("newPk")}</option>`;
      g("accountId").value = keep;
      frm.__pkShow = accs.length > 0 || !!keep || ["ushare", "netflix"].includes(sid);
      // only one package for this service: pick it for the user
      if (k === "serviceId" && isNew && !keep && accs.length === 1 && !accUsage(accs[0]).full) {
        g("accountId").value = accs[0].id;
        if (k === "serviceId") return oc(frm, "accountId");
      }
    }
    if (k === "accountId" && g("accountId").value === "__newacc") {
      g("accountId").value = "";
      accForm(null, {
        popup: true,
        serviceId: sid,
        onSaved: (a) => {
          oc(frm, "serviceId");
          g("accountId").value = a.id;
          oc(frm, "accountId");
        },
      });
      return;
    }
    const a = acc(g("accountId").value);
    show("accountId", !!frm.__pkShow);
    show("cost", !a); // a package already has its own cost
    g("serviceId").disabled = lockedPk && !!a;
    g("accountId").disabled = lockedPk && !!a;
    lab("serviceId", lockedPk && !!a);
    // dates
    const pkEnd = a && a.end && a.end < NOEND;
    const svNo = !!svc(sid).noDates;
    if (svNo && !pkEnd) {
      g("dur").value = "none";
      ["start", "dur", "end"].forEach((n) => show(n, false));
    } else if (pkEnd) {
      g("start").value = a.start || today();
      g("end").value = a.end;
      g("start").disabled = true;
      g("end").disabled = true;
      show("dur", false);
      show("end", true);
      show("start", true);
      lab("start", true);
      lab("end", true);
    } else {
      g("start").disabled = false;
      lab("start", false);
      show("dur", true);
      if ((k === "accountId" || (k === "__init" && lockedPk)) && a && isNew) g("dur").value = "none";
      const d = g("dur").value;
      show("start", d !== "none");
      if (!g("start").value) g("start").value = today();
      if (d === "none") {
        show("end", false);
      } else {
        show("end", true);
        if (d !== "c") {
          if (
            ["__init", "start", "dur", "accountId"].includes(k) &&
            g("start").value &&
            !(k === "__init" && !isNew)
          )
            g("end").value = addMonths(g("start").value, +d);
          g("end").disabled = true;
          lab("end", true);
        } else {
          g("end").disabled = false;
          lab("end", false);
        }
      }
    }
    // qty
    const profileLike = a && num(a.capacity) && num(a.capacity) === accUsage(a).slots;
    if (profileLike) {
      g("qty").value = 1;
      show("qty", false);
    } else show("qty", !!(svc(sid).unit || a));
    box("qty").querySelector("label").textContent = `${t("qty")} (${svc(sid).unit || "-"})`;
    // target
    show("target", !!a);
    {
      const tg = g("target");
      if (k === "__init") {
        const w = document.createElement("div");
        w.className = "in-wrap";
        tg.before(w);
        w.appendChild(tg);
        w.insertAdjacentHTML("beforeend", `<button type="button" class="unlock">✏️ ${t("editF")}</button>`);
        w.querySelector(".unlock").onclick = () => {
          tg.readOnly = false;
          frm.__autoT = null;
          lab("target", false);
          w.querySelector(".unlock").remove();
          tg.focus();
        };
      }
      const auto = () => {
        if (!a) return "";
        const u = accUsage(a);
        if (profileLike) {
          const used = new Set(
            u.subs.filter((x) => isNew || x.id !== sub.id).map((x) => (x.target || "").trim().toLowerCase()),
          );
          for (let i = 1; i <= u.slots + 5; i++) {
            const n = "Profile " + i;
            if (!used.has(n.toLowerCase())) return n;
          }
          return "";
        }
        return cust(g("customerId").value).phone || "";
      };
      if (["__init", "accountId", "customerId"].includes(k) && frm.__autoT !== null) {
        const cur = tg.value.trim();
        if (!(k === "__init" && !isNew && cur)) {
          if (!cur || cur === frm.__autoT || k !== "__init") {
            const v = auto();
            tg.value = v;
            frm.__autoT = v;
          }
        } else frm.__autoT = null;
      }
      if (frm.__autoT !== null && frm.__autoT !== undefined) {
        tg.readOnly = true;
        lab("target", true);
      } else {
        tg.readOnly = false;
        lab("target", false);
        frm.querySelector(".in-wrap .unlock")?.remove();
      }
    }
    // package status box
    {
      let bx = frm.querySelector("#pkInfo");
      if (!bx) {
        bx = document.createElement("div");
        bx.id = "pkInfo";
        box("accountId").after(bx);
      }
      if (!a || box("accountId").classList.contains("hidden")) {
        bx.className = "hidden";
      } else {
        const sv = svc(a.serviceId);
        const u = accUsage(a);
        const mine = !isNew && sub.accountId === a.id && status(sub.end) !== "expired";
        const members = u.members - (mine ? 1 : 0),
          used = u.used - (mine ? num(sub.qty) : 0);
        const cap = num(a.capacity);
        const left = Math.round((cap - used) * 100) / 100;
        const q = num(g("qty").value);
        const parts = [];
        let bad = false;
        if (u.slots) {
          if (members >= u.slots) {
            parts.push(t("pkFullNow", { u: members, m: u.slots }));
            bad = true;
          } else parts.push(t("pkOk", { n: u.slots - members, u: members, m: u.slots }));
        } else parts.push(t("pkNoLimit", { u: members }));
        if (cap && cap !== u.slots) {
          if (q > left) {
            parts.push(t("pkQtyOver", { v: LRI(left + " " + (sv.unit || "")) }));
            bad = true;
          } else parts.push(t("pkGB", { v: LRI(left + " " + (sv.unit || "")) }));
        }
        bx.className = "pk-info " + (bad ? "bad" : "ok");
        bx.innerHTML =
          (a.login
            ? `<span style="color:var(--text)">📞 <bdi dir="ltr">${esc(a.login)}</bdi></span><br>`
            : "") + parts.map(esc).join("<br>");
      }
    }
    // notes collapsed
    if (k === "__init") {
      if (!g("notes").value) {
        show("notes", false);
        box("notes").insertAdjacentHTML(
          "beforebegin",
          `<button type="button" class="add-link" data-shownotes>${t("addNotes")}</button>`,
        );
        frm.querySelector("[data-shownotes]").onclick = (e) => {
          e.target.remove();
          show("notes", true);
          g("notes").focus();
        };
      }
      g("qty").addEventListener("input", () => oc(frm, "qty"));
    }
  };
  openForm({
    title: isNew ? t("newSub") : t("editSub"),
    fields,
    data,
    onChange: oc,
    onSubmit: (v, frm) => {
      const cid = v.customerId;
      if (!cid || cid === "__new") {
        toast(t("required"));
        return false;
      }
      if (!v.serviceId || v.serviceId === "__newsvc") {
        toast(t("required"));
        return false;
      }
      const hidden = (n) => frm.querySelector(`[data-k="${n}"]`).classList.contains("hidden");
      const pk = acc(v.accountId);
      const end = pk && pk.end && pk.end < NOEND ? pk.end : v.dur === "none" ? NOEND : v.end;
      if (!end) {
        toast(t("required"));
        return false;
      }
      const o = {
        customerId: cid,
        serviceId: v.serviceId,
        accountId: v.accountId === "__newacc" ? "" : v.accountId,
        target: hidden("target") ? "" : (v.target || "").trim(),
        qty: num(v.qty) || (hidden("qty") ? 1 : 0),
        price: num(v.price),
        start: v.start || today(),
        end,
        notes: v.notes,
      };
      if (o.accountId) {
        const a = acc(o.accountId);
        if (a) {
          const u = accUsage(a);
          const mine = !isNew && sub.accountId === o.accountId && status(sub.end) !== "expired";
          const members = u.members - (mine ? 1 : 0),
            used = u.used - (mine ? num(sub.qty) : 0);
          if (u.slots && members >= u.slots) {
            toast(t("pkFullBlock", { u: members, m: u.slots }));
            return false;
          }
          if (num(a.capacity) && num(a.capacity) !== u.slots && used + o.qty > num(a.capacity)) {
            toast(
              t("pkCapBlock", {
                v: LRI(
                  Math.round((num(a.capacity) - used) * 100) / 100 + " " + (svc(a.serviceId).unit || ""),
                ),
              }),
            );
            return false;
          }
        }
      }
      if (isNew) {
        o.id = uid();
        o.charges = o.price;
        o.history = [{ date: today(), start: o.start, end: o.end, price: o.price }];
        S.subs.push(o);
        if (!o.accountId && num(v.cost) > 0)
          addCost(v.cost, o.id, `${cust(cid).name} · ${svc(o.serviceId).name}`, null, 1);
        const pn = Math.min(num(v.paidNow), o.price);
        if (pn > 0)
          addTx("in", pn, "sub", `${cust(cid).name} · ${svc(o.serviceId).name}${v.__note("paidNow")}`, null, {
            ref: o.id,
            serviceId: o.serviceId,
            cid: o.customerId,
          });
      } else {
        const dp = o.price - num(sub.price);
        Object.assign(sub, o);
        sub.charges = chargesOf(sub) + dp;
        const rec = costRec(sub),
          c = sub.accountId ? 0 : num(v.cost);
        if (rec && c > 0) rec.amount = c;
        else if (rec) S.tx = S.tx.filter((x) => x !== rec);
        else if (c > 0)
          addCost(c, sub.id, `${cust(cid).name} · ${svc(o.serviceId).name}`, sub.history?.at(-1)?.date, periodOf(sub));
      }
    },
    onDelete: isNew
      ? null
      : () => {
          S.subs = S.subs.filter((x) => x.id !== sub.id);
          dropUnpaidCost([sub.id]);
        },
  });
}
function renewSub(s) {
  openForm({
    title: `${t("renew")} — ${cust(s.customerId).name}`,
    note: `${svc(s.serviceId).name} · ${t("end")}: ${fmtDate(s.end)}${dueOf(s) > 0 ? " · " + t("prevDebt", { v: money(dueOf(s)) }) : ""}`,
    fields: [
      {
        k: "months",
        label: t("renewMonths"),
        type: "select",
        options: durOpts().filter((o) => o.v !== "c"),
        half: true,
      },
      { k: "price", label: t("price"), type: "number", half: true },
      ...(s.accountId ? [] : [{ k: "cost", label: t("myCost"), type: "number" }]),
      { k: "paidNow", label: t("paidNow"), type: "number" },
    ],
    data: { months: "1", price: s.price, paidNow: 0, cost: costRec(s)?.amount || "" },
    onSubmit: (v) => {
      const base = daysLeft(s.end) >= 0 ? s.end : today();
      const ns = daysLeft(s.end) >= 0 ? s.start : today();
      s.end = addMonths(base, +v.months);
      s.start = ns;
      s.price = num(v.price);
      s.charges = chargesOf(s) + s.price;
      (s.history = s.history || []).push({ date: today(), start: base, end: s.end, price: s.price });
      if (num(v.cost) > 0)
        addCost(v.cost, s.id, `${cust(s.customerId).name} · ${svc(s.serviceId).name}`, null, periodOf(s));
      const pn = num(v.paidNow);
      if (pn > 0)
        addTx(
          "in",
          pn,
          "sub",
          `${t("renew")} · ${cust(s.customerId).name} · ${svc(s.serviceId).name}${v.__note("paidNow")}`,
          null,
          { ref: s.id, serviceId: s.serviceId, cid: s.customerId },
        );
      setTimeout(() => toast(t("renewed")), 300);
    },
  });
}
function markPaid(s) {
  const pays = S.tx
    .filter((x) => x.ref === s.id && x.category === "sub")
    .sort((a, b) => b.date.localeCompare(a.date));
  openForm({
    title: `${t("addPayment")} — ${cust(s.customerId).name}`,
    note: `<div class="kv"><span>${t("charges")}</span><b class="ltr">${money(chargesOf(s))}</b></div><div class="kv"><span>${t("totalPaid")}</span><b class="ltr">${money(paidOf(s))}</b></div><div class="kv"><span>${t("remainingDue")}</span><b class="ltr" style="color:var(--bad)">${money(dueOf(s))}</b></div>
      <div style="margin-top:8px;font-weight:800;color:var(--text)">${t("payments")}</div>${pays.map((x) => `<div class="kv"><span>${fmtDate(x.date)}</span><b class="ltr">${money(x.amount)}</b></div>`).join("") || `<div>${t("noPayments")}</div>`}`,
    fields: [
      { k: "amount", label: t("amount"), type: "number", req: true, half: true },
      { k: "date", label: t("date"), type: "date", half: true },
    ],
    data: { amount: dueOf(s), date: today() },
    onSubmit: (v) => {
      const a = num(v.amount);
      if (a <= 0) return false;
      addTx(
        "in",
        a,
        "sub",
        `${t("payment")} · ${cust(s.customerId).name} · ${svc(s.serviceId).name}${v.__note("amount")}`,
        v.date,
        { ref: s.id, serviceId: s.serviceId, cid: s.customerId },
      );
    },
  });
}

/* ---- account form ---- */
function accForm(a, opt = {}) {
  const isNew = !a;
  a = a || {
    serviceId: opt.serviceId || (UI.svcFilter !== "all" ? UI.svcFilter : S.services[0]?.id),
    start: today(),
    deduct: 1,
    shared: 1,
  };
  const shared = isNew ? 1 : isShared(a) ? 1 : "";
  openForm({
    title: isNew ? t("newAccount") : t("editAccount"),
    popup: !!opt.popup,
    fields: [
      { k: "serviceId", label: t("service"), type: "select", options: svcOpts(true) },
      { k: "label", label: t("accLabel"), req: true, half: true },
      { k: "login", label: t("mainLine"), half: true },
      { k: "shared", label: t("pkSharedQ"), type: "toggle" },
      { k: "capacity", label: t("capacity"), type: "number", half: true },
      { k: "slots", label: t("slots"), type: "number", half: true },
      { k: "start", label: t("start"), type: "date", half: true },
      { k: "dur", label: t("duration"), type: "select", options: durOpts(true), half: true },
      { k: "end", label: t("end"), type: "date" },
      { k: "cost", label: t("cost"), type: "number" },
      { k: "sig", label: t("pkSig"), ph: S.settings.bizName || "" },
      ...(isNew ? [{ k: "deduct", label: t("deduct"), type: "toggle" }] : []),
      { k: "notes", label: t("notes"), type: "textarea" },
    ],
    data: {
      ...a,
      shared,
      dur: isNew ? "1" : !a.end || a.end >= NOEND ? "none" : "c",
      end: a.end && a.end < NOEND ? a.end : addMonths(a.start || today(), 1),
      deduct: a.deduct ? 1 : "",
    },
    onChange: (frm, k) => {
      const g = (n) => frm.querySelector(`[name="${n}"]`),
        box = (n) => frm.querySelector(`[data-k="${n}"]`),
        show = (n, on) => box(n).classList.toggle("hidden", !on);
      if (k === "serviceId" && g("serviceId").value === "__newsvc") {
        pickNewService(frm);
        return;
      }
      frm.__lastSvc = g("serviceId").value;
      if (k === "__init") {
        box("shared").insertAdjacentHTML("afterend", `<div class="hint" id="shH">👥 ${t("pkSharedH")}</div>`);
        box("slots")
          .closest(".row2")
          .insertAdjacentHTML("afterend", `<div class="hint" id="slH">👥 ${t("slotsHint")}</div>`);
        box("sig").insertAdjacentHTML(
          "beforeend",
          `<div class="hint" style="margin:6px 2px 0">${t("pkSigH")}</div>`,
        );
        if (!g("notes").value) {
          show("notes", false);
          box("notes").insertAdjacentHTML(
            "beforebegin",
            `<button type="button" class="add-link" data-shownotes>${t("addNotes")}</button>`,
          );
          frm.querySelector("[data-shownotes]").onclick = (e) => {
            e.target.remove();
            show("notes", true);
          };
        }
      }
      box("capacity").querySelector("label").textContent =
        `${t("capacity")} (${svc(g("serviceId").value).unit || "-"})`;
      const sh = !!g("shared").value;
      show("capacity", sh);
      show("slots", sh);
      frm.querySelector("#slH").classList.toggle("hidden", !sh);
      show("sig", sh);
      const svNo = !!svc(g("serviceId").value).noDates;
      if (svNo) g("dur").value = "none";
      show("dur", !svNo);
      const d = g("dur").value;
      show("start", d !== "none");
      if (d === "none") show("end", false);
      else {
        show("end", true);
        if (!g("start").value) g("start").value = today();
        if (d !== "c") {
          if (["__init", "start", "dur"].includes(k) && !(k === "__init" && !isNew))
            g("end").value = addMonths(g("start").value, +d);
          g("end").disabled = true;
        } else g("end").disabled = false;
      }
    },
    onSubmit: (v, frm) => {
      if (!v.serviceId || v.serviceId === "__newsvc") {
        toast(t("required"));
        return false;
      }
      const sh = !!v.shared;
      const end = v.dur === "none" ? NOEND : v.end;
      if (v.dur === "none" && !v.start) v.start = today();
      if (!end) {
        toast(t("required"));
        return false;
      }
      const o = {
        serviceId: v.serviceId,
        label: v.label.trim(),
        login: (v.login || "").trim(),
        shared: sh,
        start: v.start,
        end,
        cost: num(v.cost),
        capacity: sh ? num(v.capacity) : 0,
        slots: sh ? num(v.slots) || 0 : 0,
        sig: sh ? (v.sig || "").trim() : "",
        notes: v.notes,
      };
      if (isNew) {
        o.id = uid();
        S.accounts.push(o);
        if (v.deduct && o.cost > 0)
          addTx("out", o.cost, "account", `${svc(o.serviceId).name} · ${o.label}${v.__note("cost")}`);
        else if (o.cost > 0) addCost(o.cost, o.id, `${svc(o.serviceId).name} · ${o.label}`);
        if (opt.onSaved) setTimeout(() => opt.onSaved(o), 0);
      } else Object.assign(a, o);
    },
    onDelete: isNew
      ? null
      : () => {
          S.accounts = S.accounts.filter((x) => x.id !== a.id);
          S.subs.forEach((s) => {
            if (s.accountId === a.id) s.accountId = "";
          });
        },
  });
}
function renewAcc(a) {
  openForm({
    title: `${t("renew")} — ${a.label}`,
    note: `${svc(a.serviceId).name} · ${t("end")}: ${fmtDate(a.end)}`,
    fields: [
      {
        k: "months",
        label: t("renewMonths"),
        type: "select",
        options: durOpts().filter((o) => o.v !== "c"),
        half: true,
      },
      { k: "cost", label: t("cost"), type: "number", half: true },
      { k: "deduct", label: t("deduct"), type: "toggle" },
    ],
    data: { months: "1", cost: a.cost, deduct: 1 },
    onSubmit: (v) => {
      const base = daysLeft(a.end) >= 0 ? a.end : today();
      a.start = base;
      a.end = addMonths(base, +v.months);
      a.cost = num(v.cost);
      if (v.deduct && a.cost > 0)
        addTx("out", a.cost, "account", `${t("renew")} · ${svc(a.serviceId).name} · ${a.label}`);
      else if (a.cost > 0) addCost(a.cost, a.id, `${svc(a.serviceId).name} · ${a.label}`);
    },
  });
}

/* ---- customer ---- */
async function pickContact() {
  const C = Cap();
  markExt();
  if (C && C.Contacts) {
    try {
      const r = await C.Contacts.pickContact({ projection: { name: true, phones: true } });
      const c = r && r.contact;
      if (!c) return null;
      const nm = c.name || {};
      return {
        name: nm.display || [nm.given, nm.family].filter(Boolean).join(" ") || "",
        phone: (c.phones && c.phones[0] && c.phones[0].number) || "",
      };
    } catch (e) {
      if (/denied|permission/i.test(String((e && e.message) || e))) toast(t("contactsDenied"));
      return null;
    }
  }
  if (navigator.contacts && navigator.contacts.select) {
    try {
      const r = await navigator.contacts.select(["name", "tel"], { multiple: false });
      const c = r && r[0];
      if (!c) return null;
      return { name: (c.name && c.name[0]) || "", phone: (c.tel && c.tel[0]) || "" };
    } catch (e) {
      return null;
    }
  }
  return null;
}
const canContacts = () => {
  const C = Cap();
  return !!(C && C.Contacts) || !!(navigator.contacts && navigator.contacts.select);
};
function deleteCustomer(c, after) {
  const subs = S.subs.filter((x) => x.customerId === c.id);
  const ids = new Set(subs.map((x) => x.id));
  const txs = S.tx.filter((x) => x.type !== "memo" && ((x.ref && ids.has(x.ref)) || x.cid === c.id));
  const sum = txs.reduce((a, x) => a + cashOf(x), 0);
  openSheet(`<h2>${I("trash", "width=22 height=22")} ${esc(t("delCustQ", { n: c.name }))}</h2><div class="note">${t("delCustInfo", { s: subs.length, t: txs.length, v: '<bdi dir="ltr">' + money(sum) + "</bdi>" })}</div>
   <button class="btn ghost" id="dcKeep">${I("trash")} ${t("delCustKeep")}</button><div class="hint" style="margin:6px 2px 12px">${t("delCustKeepH")}</div>
   ${txs.length ? `<button class="btn danger" id="dcAll">${I("trash")} ${t("delCustAll")}</button><div class="hint" style="margin:6px 2px 12px">${t("delCustAllH", { v: '<bdi dir="ltr">' + money(sum) + "</bdi>" })}</div>` : ""}
   <button class="btn ghost" id="dcNo">${t("cancel")}</button>`);
  const go_ = (withTx) => {
    S.customers = S.customers.filter((x) => x.id !== c.id);
    S.subs = S.subs.filter((x) => x.customerId !== c.id);
    if (withTx) {
      const tx = new Set(txs.map((x) => x.id));
      S.tx = S.tx.filter((x) => !tx.has(x.id) && !(x.category === "subcost" && ids.has(x.ref)));
    } else dropUnpaidCost([...ids]);
    save();
    closeSheet();
    after && after();
    render();
    toast(t("deleted"));
  };
  document.getElementById("dcKeep").onclick = () => go_(false);
  const al = document.getElementById("dcAll");
  if (al) al.onclick = () => go_(true);
  document.getElementById("dcNo").onclick = closeSheet;
}
function custForm(c, opt = {}) {
  const isNew = !c;
  c = c || {};
  openForm({
    title: isNew ? t("addCustomer") : t("editCustomer"),
    popup: !!opt.popup,
    fields: [
      { k: "name", label: t("customerName"), req: true },
      { k: "phone", label: t("phone"), type: "tel" },
      { k: "notes", label: t("notes"), type: "textarea" },
    ],
    data: c,
    onChange: (frm, k) => {
      if (k !== "__init") return;
      const box = (n) => frm.querySelector(`[data-k="${n}"]`);
      if (!c.notes) {
        box("notes").classList.add("hidden");
        box("notes").insertAdjacentHTML(
          "beforebegin",
          `<button type="button" class="add-link" data-shownotes>${t("addNotes")}</button>`,
        );
        frm.querySelector("[data-shownotes]").onclick = (e) => {
          e.target.remove();
          box("notes").classList.remove("hidden");
        };
      }
      if (canContacts()) {
        box("name").insertAdjacentHTML(
          "beforebegin",
          `<button type="button" class="contact-btn" data-pick>${t("fromContacts")}</button>`,
        );
        frm.querySelector("[data-pick]").onclick = async () => {
          const r = await pickContact();
          if (!r) return;
          if (r.name) frm.querySelector("[name=name]").value = r.name;
          if (r.phone) frm.querySelector("[name=phone]").value = r.phone.replace(/[^\d+ ]/g, "").trim();
        };
      }
    },
    onSubmit: (v) => {
      if (isNew) {
        const n = { id: uid(), name: v.name.trim(), phone: v.phone.trim(), notes: v.notes };
        S.customers.push(n);
        if (opt.onSaved) setTimeout(() => opt.onSaved(n), 0);
      } else Object.assign(c, { name: v.name.trim(), phone: v.phone.trim(), notes: v.notes });
    },
    onDeleteClick: isNew ? null : (done) => deleteCustomer(c, done),
  });
}
function custDetail(c) {
  const subs = S.subs.filter((s) => s.customerId === c.id).sort((a, b) => b.end.localeCompare(a.end));
  const debt = subs.reduce((a, s) => a + dueOf(s), 0);
  const paidTot = subs.reduce((a, s) => a + paidOf(s), 0);
  openSheet(`<div style="display:flex;gap:12px;align-items:center;margin-bottom:14px"><div class="av" style="background:linear-gradient(135deg,var(--primary),var(--primary2));width:56px;height:56px;font-size:20px">${esc(initials(c.name))}</div><div style="flex:1"><h2 style="margin:0">${esc(c.name)}</h2><div class="st ltr" style="color:var(--muted);font-weight:600">${esc(c.phone || "")}</div></div></div>
  <div class="card" style="box-shadow:none"><div class="kv"><span>${t("subscriptions")}</span><b>${subs.length}</b></div><div class="kv"><span>${t("totalPaid")}</span><b class="ltr">${money(paidTot)}</b></div><div class="kv"><span>${t("debt")}</span><b>${owed(debt)}</b></div>${c.notes ? `<div class="kv"><span>${t("notes")}</span><b>${esc(c.notes)}</b></div>` : ""}</div>
  <div class="mini-acts" style="margin-bottom:14px">${c.phone ? `<a href="${waLink(c.phone, "")}"${WA_T} class="wa">${I("wa")} WhatsApp</a><a href="tel:${esc(c.phone)}">${I("phone")} ${t("call")}</a>` : ""}<button id="cdEdit">${I("edit")} ${t("edit")}</button><button id="cdAdd">${I("plus")} ${t("addSub")}</button><button id="cdDel" style="color:var(--bad)" aria-label="delete">${I("trash")}</button></div>
  <div id="cdSubs">${subs.map(subCard).join("") || `<div class="empty">${t("noData")}</div>`}</div>`);
  document.getElementById("cdEdit").onclick = () => custForm(c);
  document.getElementById("cdDel").onclick = () => deleteCustomer(c);
  document.getElementById("cdAdd").onclick = () => subForm(null, { customerId: c.id });
  bindSubActions(document.getElementById("cdSubs"));
}

/* ---- products ---- */
function prodForm(p) {
  const isNew = !p;
  p = p || { stock: 0, low: 2 };
  openForm({
    title: isNew ? t("newProduct") : t("editProduct"),
    fields: [
      { k: "name", label: t("pname"), req: true },
      { k: "buy", label: t("buy"), type: "number", half: true },
      { k: "sell", label: t("sell"), type: "number", half: true },
      { k: "stock", label: t("stock"), type: "number", half: true },
      { k: "low", label: t("lowStock"), type: "number", half: true },
      ...(isNew ? [{ k: "deduct", label: t("deduct"), type: "toggle" }] : []),
      { k: "notes", label: t("notes"), type: "textarea" },
    ],
    data: p,
    onSubmit: (v) => {
      const o = {
        name: v.name.trim(),
        buy: num(v.buy),
        sell: num(v.sell),
        stock: num(v.stock),
        low: num(v.low),
        notes: v.notes,
      };
      if (isNew) {
        o.id = uid();
        S.products.push(o);
        if (v.deduct && o.buy * o.stock > 0) addTx("out", o.buy * o.stock, "stock", `${o.name} ×${o.stock}`);
      } else Object.assign(p, o);
    },
    onDelete: isNew
      ? null
      : () => {
          S.products = S.products.filter((x) => x.id !== p.id);
        },
  });
}
function sellForm(p) {
  openForm({
    title: `${t("sellNow")} — ${p.name}`,
    note: `${t("stock")}: ${p.stock}`,
    fields: [
      { k: "qty", label: t("qty"), type: "number", half: true },
      { k: "price", label: t("sell"), type: "number", half: true },
      { k: "note", label: t("customer") },
    ],
    data: { qty: 1, price: p.sell },
    onSubmit: (v) => {
      const q = num(v.qty);
      if (q <= 0) return false;
      if (q > num(p.stock)) {
        toast(t("outOfStock"));
        return false;
      }
      p.stock = num(p.stock) - q;
      addTx("in", q * num(v.price), "sale", `${p.name} ×${q}${v.note ? " · " + v.note : ""}`, null, {
        costBasis: q * num(p.buy),
        productId: p.id,
      });
    },
  });
}
function restockForm(p) {
  openForm({
    title: `${t("restock")} — ${p.name}`,
    fields: [
      { k: "qty", label: t("qty"), type: "number", half: true },
      { k: "buy", label: t("buy"), type: "number", half: true },
      { k: "deduct", label: t("deduct"), type: "toggle" },
    ],
    data: { qty: 1, buy: p.buy, deduct: 1 },
    onSubmit: (v) => {
      const q = num(v.qty);
      if (q <= 0) return false;
      p.stock = num(p.stock) + q;
      p.buy = num(v.buy);
      if (v.deduct) addTx("out", q * p.buy, "stock", `${p.name} ×${q}`);
    },
  });
}

/* ---- transactions ---- */
// The only manual entry is a credit top-up. Older entries of other kinds keep their kind when edited.
function txForm(x) {
  const isNew = !x;
  openForm({
    title: isNew ? t("expense") : t("cat_" + x.category),
    fields: [
      { k: "amount", label: t("amount"), type: "number", req: true, half: true },
      { k: "date", label: t("date"), type: "date", half: true },
      { k: "note", label: t("notes") },
    ],
    data: x ? { amount: x.amount, note: x.note, date: x.date } : { date: today() },
    onSubmit: (v) => {
      if (isNew) addTx("out", v.amount, "expense", (v.note || "") + v.__note("amount"), v.date);
      else Object.assign(x, { amount: num(v.amount), note: v.note, date: v.date });
    },
    onDelete: isNew
      ? null
      : () => {
          S.tx = S.tx.filter((y) => y.id !== x.id);
        },
  });
}

/* ---- services ---- */
function svcForm(s, opt = {}) {
  const isNew = !s;
  s = s || { color: COLORS[S.services.length % COLORS.length], unit: "" };
  openForm({
    title: isNew ? t("addService") : `${t("edit")} — ${s.name}`,
    popup: !!opt.popup,
    fields: [
      { k: "name", label: t("serviceName"), req: true, half: true },
      { k: "unit", label: t("unit"), ph: t("unitPlaceholder"), half: true },
      { k: "dated", label: t("svcDatesQ"), type: "toggle" },
      { k: "color", label: t("color"), type: "color" },
    ],
    data: { ...s, dated: s.noDates ? "" : 1 },
    onChange: (frm, k) => {
      if (k === "__init")
        frm
          .querySelector('[data-k="dated"]')
          .insertAdjacentHTML("afterend", `<div class="hint">📅 ${t("svcDatesH")}</div>`);
    },
    onSubmit: (v) => {
      const o = { name: v.name.trim(), unit: v.unit.trim(), color: v.color, noDates: !v.dated };
      if (isNew) {
        const n = { id: uid(), ...o };
        S.services.push(n);
        if (opt.onSaved) setTimeout(() => opt.onSaved(n), 0);
      } else Object.assign(s, o);
    },
    onDelete:
      isNew || S.subs.some((x) => x.serviceId === s.id) || S.accounts.some((x) => x.serviceId === s.id)
        ? null
        : () => {
            S.services = S.services.filter((x) => x.id !== s.id);
          },
  });
}

/* ============ CARDS ============ */
function subCard(s) {
  const sv = svc(s.serviceId),
    c = cust(s.customerId),
    a = acc(s.accountId);
  const total = Math.max(1, daysLeft(s.end) - daysLeft(s.start));
  const pct = Math.min(100, Math.max(0, (1 - daysLeft(s.end) / total) * 100));
  const st = status(s.end);
  const col = st === "expired" ? "var(--bad)" : st === "soon" ? "var(--warn)" : sv.color;
  return `<div class="card" data-sub="${s.id}">
   <div class="sub-hdr"><div style="display:flex;gap:10px;align-items:center;min-width:0"><div class="av" style="background:${sv.color}">${esc(initials(sv.name))}</div><div style="min-width:0"><div class="t" style="font-weight:800">${esc(c.name)}</div><div class="st" style="color:var(--muted);font-size:12.5px;font-weight:600">${esc(sv.name)}${a ? " · " + esc(a.label) : ""}</div></div></div>
   <div style="text-align:end"><div class="amt ltr" style="font-weight:800">${money(s.price)}</div>${m2(s.price)}${payChip(s)}</div></div>
   <div class="sub-meta">${s.target ? `<span>📱 <b class="ltr">${esc(s.target)}</b></span>` : ""}<span>${t("qty")}: <b>${s.qty || 0} ${esc(sv.unit || "")}</b></span>${s.end < NOEND ? `<span>${t("start")}: <b>${fmtDate(s.start)}</b></span><span>${t("end")}: <b>${fmtDate(s.end)}</b></span>` : ""}</div>
   ${s.end < NOEND ? `<div class="bar"><i style="width:${pct}%;background:${col}"></i></div>` : ""}
   <div style="margin-top:8px">${stChip(s.end)}</div>
   <div class="mini-acts">${c.phone ? `<button class="wa" data-act="msg">${I("wa")} ${t("remind")}</button>` : ""}
    ${s.end < NOEND ? `<button data-act="renew">${I("renew")} ${t("renew")}</button>` : ""}${dueOf(s) > 0 ? `<button data-act="paid">${I("cash")} ${t("payment")}</button>` : ""}<button data-act="rcpt" aria-label="receipt">${I("receipt")}</button><button data-act="edit" aria-label="edit">${I("edit")}</button><button data-act="del" aria-label="delete" style="color:var(--bad)">${I("trash")}</button></div></div>`;
}
function bindSubActions(root) {
  root.querySelectorAll("[data-sub]").forEach((el) => {
    const s = S.subs.find((x) => x.id === el.dataset.sub);
    el.querySelectorAll("[data-act]").forEach(
      (b) =>
        (b.onclick = (e) => {
          e.stopPropagation();
          const a = b.dataset.act;
          if (a === "renew") renewSub(s);
          if (a === "paid") markPaid(s);
          if (a === "edit") subForm(s);
          if (a === "rcpt") makeReceipt(s);
          if (a === "del")
            confirmBox(t("delSubQ", { n: cust(s.customerId).name }), () => {
              S.subs = S.subs.filter((x) => x.id !== s.id);
              dropUnpaidCost([s.id]);
              save();
              render();
              toast(t("deleted"));
            });
          if (a === "msg") pickTpl(s);
        }),
    );
  });
}
function accCard(a) {
  const sv = svc(a.serviceId);
  const u = accUsage(a);
  const cap = num(a.capacity);
  const total = Math.max(1, daysLeft(a.end) - daysLeft(a.start));
  const pct = Math.min(100, Math.max(0, (1 - daysLeft(a.end) / total) * 100));
  const shared = isShared(a);
  const unlinked = unlinkedSubs(a).length;
  const slotChip = !shared
    ? `<span class="chip c-mut">🔒 ${t("pkPrivate")}</span>`
    : u.slots
      ? `<span class="chip ${u.full ? "c-warn" : "c-ok"}">👥 ${u.members}/${u.slots}${u.full ? " · " + t("full") : ""}</span>`
      : `<span class="chip c-mut">👥 ${u.members}</span>`;
  return `<div class="card" data-acc="${a.id}" style="border-inline-start:4px solid ${sv.color}">
   <div class="sub-hdr"><div style="min-width:0"><div style="font-weight:800;font-size:16px">${esc(a.label)}</div><div style="color:var(--muted);font-size:12.5px;font-weight:600">${esc(sv.name)}${a.login ? ` · 📞 <span class="ltr" style="color:var(--text);font-weight:800">${esc(a.login)}</span>` : ""}</div></div><div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end">${stChip(a.end)}${slotChip}</div></div>
   ${
     a.end && a.end < NOEND
       ? `<div class="sub-meta"><span>${t("start")}: <b>${fmtDate(a.start)}</b></span><span>${t("end")}: <b>${fmtDate(a.end)}</b></span></div>
   <div class="bar"><i style="width:${pct}%;background:${sv.color}"></i></div>`
       : ""
   }
   ${cap ? `<div style="display:flex;justify-content:space-between;margin-top:12px;font-size:13px;font-weight:800"><span>${t("used")}: ${u.used} / ${cap} ${esc(sv.unit || "")}</span><span style="color:${u.over ? "var(--bad)" : "var(--ok)"}">${u.over ? t("overCap") : t("leftGB", { v: u.left + " " + esc(sv.unit || "") })}</span></div><div class="bar" style="height:10px"><i style="width:${Math.min(100, (u.used / cap) * 100)}%;background:${u.over ? "var(--bad)" : "linear-gradient(90deg,var(--primary),var(--primary2))"}"></i></div>` : ""}
   ${
     u.subs.length
       ? `<div style="margin-top:12px;font-size:12.5px;color:var(--muted);font-weight:800">${t("members")}</div>${u.subs
           .sort((x, y) => x.end.localeCompare(y.end))
           .map((s) => {
             const c = cust(s.customerId);
             return `<div class="camp" style="padding:8px 0"><div class="av" style="background:${sv.color};width:34px;height:34px;font-size:13px">${esc(initials(c.name))}</div><div class="mid"><div class="t" style="font-size:14px">${esc(c.name)}</div><div class="st">${s.target ? '📱 <span class="ltr">' + esc(s.target) + "</span> · " : ""}${s.qty || 0} ${esc(sv.unit || "")}${dueOf(s) > 0 ? ' · <span style="color:var(--bad)">' + t("debt") + ' <span class="ltr">' + money(dueOf(s)) + "</span></span>" : ""}</div></div>${stChip(s.end)}</div>`;
           })
           .join("")}`
       : ""
   }
   ${shared && !u.members ? `<div class="pk-empty" style="margin-top:12px">👥 ${t("noMembers")}</div><button class="btn ghost" data-act="add" style="margin-top:8px">${I("plus")} ${t("addMember")}</button>` : ""}
   ${u.members && u.slots && u.freeSlots > 0 ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${Array.from({ length: Math.min(u.freeSlots, 6) }, () => `<button class="chip c-mut" data-act="add" style="border:1.5px dashed var(--line)">+ ${t("free", { n: 1 }).replace(/^1 /, "")}</button>`).join("")}</div>` : ""}
   ${unlinked ? `<button class="btn ghost" data-act="link" style="margin-top:12px">${t("linkSubs", { n: unlinked })}</button>` : ""}
   <div class="row2" style="margin-top:12px;gap:8px">
    <div class="stat" style="padding:9px 10px"><div><span>${t("cost")} / ${t("revenue")}</span><b class="ltr" style="font-size:15px">${money(a.cost)} / ${money(u.rev)}</b></div></div>
    <div class="stat" style="padding:9px 10px"><div><span>${t("profit")}</span><b class="ltr" >${profit(u.profit)}</b></div></div></div>
   ${toCover(u.profit, "toCoverCost")}
   <div class="mini-acts"><button data-act="add">${I("plus")} ${t("customer")}</button><button data-act="msg" class="wa">${I("mega")}</button>${a.end && a.end < NOEND ? `<button data-act="renew">${I("renew")} ${t("renew")}</button>` : ""}<button data-act="edit">${I("edit")}</button><button data-act="del" aria-label="delete" style="color:var(--bad)">${I("trash")}</button></div></div>`;
}
function accMini(a) {
  const sv = svc(a.serviceId);
  const u = accUsage(a);
  const cap = num(a.capacity);
  const meter = cap && cap !== u.slots;
  const U = (v) => `<bdi dir="ltr">${v}${sv.unit ? " " + esc(sv.unit) : ""}</bdi>`;
  const ppl =
    u.subs
      .slice()
      .sort((x, y) => x.end.localeCompare(y.end))
      .map(
        (s) =>
          `<span class="${status(s.end) === "soon" ? "end" : ""}">${esc(cust(s.customerId).name)}${s.target ? ' · <bdi dir="ltr">' + esc(s.target) + "</bdi>" : ""}${meter ? " · " + U(s.qty || 0) : ""}</span>`,
      )
      .join("") +
    (u.slots && u.freeSlots > 0
      ? Array.from({ length: Math.min(u.freeSlots, 5) }, () => `<span class="free">+</span>`).join("")
      : "");
  return `<button class="pk" data-pk="${a.id}" style="--pc:${sv.color}"><div class="hd"><div style="flex:1;min-width:0"><div class="nm">${esc(a.label)}</div><div class="ln">${a.login ? '📞 <bdi dir="ltr">' + esc(a.login) + "</bdi> · " : ""}${isShared(a) ? `👥 <bdi dir="ltr">${u.members}${u.slots ? "/" + u.slots : ""}</bdi>${u.full ? " · " + t("full") : ""}` : "🔒 " + t("pkPrivate")}${unlinkedSubs(a).length ? ` · <span style="color:var(--warn)">${t("unlinkedN", { n: unlinkedSubs(a).length })}</span>` : ""}</div></div>${a.end ? stChip(a.end) : ""}</div>
   ${meter ? `<div class="meter"><span><bdi dir="ltr">${u.used}/${cap}${sv.unit ? " " + esc(sv.unit) : ""}</bdi></span><span style="color:${u.over ? "var(--bad)" : "var(--ok)"}">${u.over ? t("overCap") : t("leftGB", { v: U(u.left) })}</span></div><div class="bar" style="margin-top:5px"><i style="width:${Math.min(100, (u.used / cap) * 100)}%;background:${u.over ? "var(--bad)" : sv.color}"></i></div>` : ""}
   ${
     isShared(a) && !u.members
       ? `<div class="pk-empty">👥 ${t("noMembers")}<span>+ ${t("addMember")}</span></div>`
       : ppl
         ? `<div class="ppl">${ppl}</div>`
         : ""
   }</button>`;
}
function homePackages() {
  const accs = S.accounts.filter((a) => !a.end || daysLeft(a.end) >= -7);
  if (!accs.length)
    return `<div class="sec-title"><h3>${t("mainPk")}</h3><button class="link" data-addacc>+ ${t("addAcc")}</button></div><div class="hint" style="margin:-4px 2px 6px">${t("noAccHint")}</div>`;
  const groups = S.services
    .map((x) => ({
      x,
      list: accs
        .filter((a) => a.serviceId === x.id)
        .sort((a, b) => (a.end || "9").localeCompare(b.end || "9")),
    }))
    .filter((g) => g.list.length);
  return (
    `<div class="sec-title"><h3>${t("mainPk")}</h3><button class="link" data-addacc>+ ${t("addAcc")}</button></div>` +
    groups
      .map(
        (g) =>
          `<div class="pk-grp"><i style="background:${g.x.color}"></i>${esc(g.x.name)} · ${g.list.length}</div>${g.list.map(accMini).join("")}`,
      )
      .join("")
  );
}
// Popup to attach existing, unlinked subscriptions to a package
function linkSubsSheet(a) {
  const list = unlinkedSubs(a);
  const sel = new Set();
  const draw = () => {
    const u = accUsage(a);
    const room = u.slots ? u.slots - u.members : Infinity;
    openSheet(
      `<h2>${esc(t("linkTitle", { n: a.label }))}</h2><div class="hint">${t("linkHint", { svc: esc(svc(a.serviceId).name) })}</div>` +
        list
          .map((s) => {
            const c = cust(s.customerId);
            const on = sel.has(s.id);
            const blocked = !on && sel.size >= room;
            return `<button class="tog" data-ls="${s.id}" style="width:100%;margin-bottom:8px;${blocked ? "opacity:.45" : ""}" ${blocked ? "disabled" : ""}><span>${esc(c.name)}${c.phone ? ' · <bdi dir="ltr">' + esc(c.phone) + "</bdi>" : ""}</span><span class="sw ${on ? "on" : ""}"></span></button>`;
          })
          .join("") +
        (u.slots
          ? `<div class="hint">${t("pkOk", { n: Math.max(0, room - sel.size), u: u.members + sel.size, m: u.slots })}</div>`
          : "") +
        `<button class="btn" id="lsGo" ${sel.size ? "" : 'disabled style="opacity:.5"'}>${I("check")} ${t("linkDo")}</button>`,
    );
    sb.querySelectorAll("[data-ls]").forEach(
      (b) =>
        (b.onclick = () => {
          const id = b.dataset.ls;
          sel.has(id) ? sel.delete(id) : sel.add(id);
          draw();
        }),
    );
    document.getElementById("lsGo").onclick = () => {
      if (!sel.size) return;
      S.subs.forEach((s) => {
        if (sel.has(s.id)) s.accountId = a.id;
      });
      a.shared = true;
      save();
      closeSheet();
      render();
      toast(t("linked"));
    };
  };
  draw();
}
function openAccSheet(a) {
  openSheet(`<div id="accSh">${accCard(a)}</div>`);
  const root = document.getElementById("accSh");
  root.querySelector(".card").style.boxShadow = "none";
  bindAccActions(root);
}
function bindAccActions(root) {
  root.querySelectorAll("[data-acc]").forEach((el) => {
    const a = acc(el.dataset.acc);
    el.querySelectorAll("[data-act]").forEach(
      (b) =>
        (b.onclick = () => {
          const x = b.dataset.act;
          if (x === "add") subForm(null, { accountId: a.id });
          if (x === "renew") renewAcc(a);
          if (x === "edit") accForm(a);
          if (x === "msg") openSend("out", "acc:" + a.id);
          if (x === "link") linkSubsSheet(a);
          if (x === "del")
            confirmBox(t("delAccQ", { n: a.label }), () => {
              S.accounts = S.accounts.filter((y) => y.id !== a.id);
              S.subs.forEach((y) => {
                if (y.accountId === a.id) y.accountId = "";
              });
              save();
              closeSheet();
              render();
              toast(t("deleted"));
            });
        }),
    );
  });
}
const empty = (icon) => `<div class="empty">${I(icon)}<div>${t("noData")}</div></div>`;

/* ============ VIEWS ============ */
const isIOS =
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () =>
  window.navigator.standalone === true ||
  (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
function iosHint() {
  let top = true;
  try {
    top = window.top === window;
  } catch (e) {
    top = false;
  }
  if (Cap() || !isIOS || isStandalone() || !top || UI.hideIos) return "";
  const shareIc =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  return `<div class="ios-hint"><svg viewBox="0 0 48 48">${LOGO}</svg><span>${t("iosAdd", { i: shareIc })}</span><button data-iosx aria-label="close">×</button></div>`;
}
function viewHome() {
  const m = monthStats(today().slice(0, 7));
  const act = S.subs.filter((s) => status(s.end) !== "expired").length;
  const soon = S.subs.filter((s) => status(s.end) === "soon").length;
  const exp = S.subs.filter((s) => status(s.end) === "expired").length;
  const upcoming = [...S.subs]
    .filter((s) => daysLeft(s.end) >= -3 && daysLeft(s.end) <= Math.max(7, num(S.settings.remindDays)))
    .sort((a, b) => a.end.localeCompare(b.end))
    .slice(0, 6);
  return `
  ${iosHint()}${backupBanner()}<div class="hero"><button data-nav="wallet" class="hero-main"><span class="lbl">${t("balance")}</span><span class="big">${signed(balance())}</span>${m2(Math.abs(balance()))}</button>
   <div class="row"><button data-nav="wallet" class="pill"><span>${t("monthRevenue")}</span><b>${earned(m.rev)}</b></button><button data-nav="wallet" class="pill"><span>${t("monthCosts")}</span><b>${owed(m.topup)}</b></button><button data-nav="wallet" class="pill"><span>${t("monthProfit")}</span><b>${profit(m.net)}</b></button></div>${costLine(m)}</div>
  <div class="qa">
   <button data-qa="sub"><div class="ic" style="background:#7c5cff22;color:#7c5cff">${I("subs")}</div>${t("addSub")}</button>
   <button data-qa="cust"><div class="ic" style="background:#0ea5e922;color:#0ea5e9">${I("user")}</div>${t("addCust")}</button>
   <button data-qa="sale"><div class="ic" style="background:#22c55e22;color:#22c55e">${I("cart")}</div>${t("addSale")}</button>
   <button data-qa="exp"><div class="ic" style="background:#ef444422;color:#ef4444">${I("down")}</div>${t("addExpense")}</button></div>
  <button class="stat debt-card" data-nav="debt"><div class="ic" style="background:#ef444422;color:#ef4444">${I("cash")}</div><div><b>${owed(debtsTotal())}</b><span>${t("debts")} · ${t("debtorsN", { n: debtorCount() })}</span></div></button>
  <div class="grid">
   <button class="stat" data-nav="cust"><div class="ic" style="background:#0ea5e922;color:#0ea5e9">${I("users")}</div><div><b>${S.customers.length}</b><span>${t("nav_customers")}</span></div></button>
   <button class="stat" data-nav="active"><div class="ic" style="background:#22c55e22;color:#22c55e">${I("check")}</div><div><b>${act}</b><span>${t("activeSubs")}</span></div></button>
   <button class="stat" data-nav="soon"><div class="ic" style="background:#f59e0b22;color:#f59e0b">${I("clock")}</div><div><b>${soon}</b><span>${t("expiring")}</span></div></button>
   <button class="stat" data-nav="expired"><div class="ic" style="background:#ef444422;color:#ef4444">${I("alert")}</div><div><b>${exp}</b><span>${t("expired")}</span></div></button></div>
  <div class="sec-title"><h3>${t("services")}</h3></div>
  <div class="svc-row">${S.services
    .map((s) => {
      const subs = S.subs.filter((x) => x.serviceId === s.id && status(x.end) !== "expired");
      const accs = S.accounts
        .filter((a) => a.serviceId === s.id && a.end)
        .sort((a, b) => a.end.localeCompare(b.end));
      return `<button class="svc-card" data-svc="${s.id}" style="background:linear-gradient(140deg,${s.color},${s.color}bb)"><div class="nm">${esc(s.name)}</div><div class="n">${subs.length}</div><div class="s">${t("customersCount", { n: new Set(subs.map((x) => x.customerId)).size })} · ${t("pkN", { n: accs.length })}</div></button>`;
    })
    .join("")}<button class="svc-card add" data-addsvc>${I("plus")}${t("addService")}</button></div>
  <div id="pkWrap">${homePackages()}</div>
  <div class="sec-title"><h3>${t("expiringSoon")}</h3><div style="display:flex;gap:14px"><button class="link" data-camp>📣 ${t("campaign")}</button><button class="link" data-go="subs">${t("seeAll")}</button></div></div>
  <div id="upc">${upcoming.map(subCard).join("") || empty("check")}</div>`;
}
function bindHome() {
  document.querySelectorAll("[data-qa]").forEach(
    (b) =>
      (b.onclick = () => {
        const q = b.dataset.qa;
        if (q === "sub") subForm();
        if (q === "cust") custForm();
        if (q === "exp") txForm();
        if (q === "sale") {
          if (!S.products.length) {
            go("products");
            prodForm();
          } else pickProduct();
        }
      }),
  );
  document.querySelectorAll("[data-svc]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.tab = "subs";
        UI.svcFilter = b.dataset.svc;
        UI.subSeg = S.accounts.some((a) => a.serviceId === b.dataset.svc) ? "accounts" : "subs";
        window.scrollTo(0, 0);
        render(true);
      }),
  );
  document.querySelectorAll("[data-pk]").forEach((b) => (b.onclick = () => openAccSheet(acc(b.dataset.pk))));
  document.querySelectorAll("[data-addacc]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.svcFilter = "all";
        accForm();
      }),
  );
  document.querySelectorAll("[data-go]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.tab = b.dataset.go;
        UI.statusFilter = "soon";
        render();
      }),
  );
  bindSubActions(document.getElementById("upc"));
}
function pickProduct() {
  openSheet(
    `<h2>${t("sellNow")}</h2>${S.products.map((p) => `<button class="item" data-pp="${p.id}"><div class="av" style="background:#22c55e">${I("box", "width=20 height=20")}</div><div class="mid"><div class="t">${esc(p.name)}</div><div class="st">${t("stock")}: ${p.stock}</div></div><div class="end amt">${money(p.sell)}</div></button>`).join("")}`,
  );
  document
    .querySelectorAll("[data-pp]")
    .forEach((b) => (b.onclick = () => sellForm(S.products.find((p) => p.id === b.dataset.pp))));
}

function viewSubs() {
  const chips = `<div class="chips"><button data-f="all" class="${UI.svcFilter === "all" ? "on" : ""}" style="${UI.svcFilter === "all" ? "background:var(--primary)" : ""}">${t("all")}</button>${S.services.map((s) => `<button data-f="${s.id}" class="${UI.svcFilter === s.id ? "on" : ""}" style="${UI.svcFilter === s.id ? "background:" + s.color : ""}">${esc(s.name)}</button>`).join("")}<button data-addsvc style="color:var(--primary);border-style:dashed">+ ${t("addService")}</button></div>`;
  const seg = `<div class="seg"><button data-seg="subs" class="${UI.subSeg === "subs" ? "on" : ""}">${t("subs")}</button><button data-seg="accounts" class="${UI.subSeg === "accounts" ? "on" : ""}">${t("accounts")}</button></div>`;
  if (UI.subSeg === "accounts") {
    const list = S.accounts
      .filter((a) => UI.svcFilter === "all" || a.serviceId === UI.svcFilter)
      .sort((a, b) => (a.end || "").localeCompare(b.end || ""));
    return (
      seg +
      chips +
      `<div class="note">${I("layers", 'width=16 height=16 style="vertical-align:-3px"')} ${S.settings.lang === "ar" ? "الحساب هو الباقة الأساسية (مثل خط Ushare أو حساب Netflix) — اربط به الزبائن لترى المستخدم والمتبقي والربح." : "An account is the main package (e.g. a Ushare line or a Netflix account) — link customers to see used, remaining and profit."}</div><div id="lst">${list.map(accCard).join("") || empty("layers")}</div>`
    );
  }
  const q = UI.q.toLowerCase();
  let list = S.subs.filter((s) => UI.svcFilter === "all" || s.serviceId === UI.svcFilter);
  if (UI.statusFilter === "active") list = list.filter((s) => status(s.end) !== "expired");
  if (UI.statusFilter === "soon") list = list.filter((s) => status(s.end) === "soon");
  if (UI.statusFilter === "expired") list = list.filter((s) => status(s.end) === "expired");
  if (UI.statusFilter === "unpaid") list = list.filter((s) => dueOf(s) > 0);
  if (q)
    list = list.filter(
      (s) =>
        cust(s.customerId).name.toLowerCase().includes(q) || (cust(s.customerId).phone || "").includes(q),
    );
  list.sort((a, b) => a.end.localeCompare(b.end));
  const sf = [
    ["all", t("all")],
    ["active", t("active")],
    ["soon", t("expiring")],
    ["expired", t("expired")],
    ["unpaid", t("unpaid")],
  ];
  return (
    seg +
    chips +
    `<div class="search">${I("search")}<input id="q" placeholder="${t("search")}" value="${esc(UI.q)}"></div>
   <div class="chips">${sf.map(([k, l]) => `<button data-sf="${k}" class="${UI.statusFilter === k ? "on" : ""}" style="${UI.statusFilter === k ? "background:var(--text);color:var(--bg)" : ""}">${l}</button>`).join("")}</div>
   <div id="lst">${list.map(subCard).join("") || empty("subs")}</div>`
  );
}
function bindSubs() {
  document.querySelectorAll("[data-f]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.svcFilter = b.dataset.f;
        render();
      }),
  );
  document.querySelectorAll("[data-seg]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.subSeg = b.dataset.seg;
        render();
      }),
  );
  document.querySelectorAll("[data-sf]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.statusFilter = b.dataset.sf;
        render();
      }),
  );
  const q = document.getElementById("q");
  if (q)
    q.oninput = () => {
      UI.q = q.value;
      const pos = q.selectionStart;
      render();
      const n = document.getElementById("q");
      n.focus();
      n.setSelectionRange(pos, pos);
    };
  const l = document.getElementById("lst");
  bindSubActions(l);
  bindAccActions(l);
}
function viewCustomers() {
  const q = UI.q.toLowerCase();
  const debtOf = (c) => S.subs.filter((s) => s.customerId === c.id).reduce((a, s) => a + dueOf(s), 0);
  const list = S.customers
    .filter((c) => !q || c.name.toLowerCase().includes(q) || (c.phone || "").includes(q))
    .filter((c) => !UI.custDebt || debtOf(c) > 0)
    .sort((a, b) => (UI.custDebt ? debtOf(b) - debtOf(a) : a.name.localeCompare(b.name)));
  const chip = (on, v, label) =>
    `<button data-cd="${v}" class="${on ? "on" : ""}" style="${on ? "background:var(--primary)" : ""}">${label}</button>`;
  return `<div class="search">${I("search")}<input id="q" placeholder="${t("search")}" value="${esc(UI.q)}"></div>
  <div class="chips">${chip(!UI.custDebt, "", `${t("allCust")} (${S.customers.length})`)}${chip(UI.custDebt, "1", `${t("debtors")} (${debtorCount()})`)}</div>
  ${UI.custDebt ? `<div class="card debt-total"><span>${t("debts")}</span><b>${owed(debtsTotal())}</b></div>` : ""}
  ${
    list
      .map((c) => {
        const subs = S.subs.filter((s) => s.customerId === c.id);
        const act = subs.filter((s) => status(s.end) !== "expired");
        const debt = subs.reduce((a, s) => a + dueOf(s), 0);
        const nearest = [...act].sort((a, b) => a.end.localeCompare(b.end))[0];
        return `<button class="item" data-c="${c.id}"><div class="av" style="background:linear-gradient(135deg,var(--primary),var(--primary2))">${esc(initials(c.name))}</div><div class="mid"><div class="t">${esc(c.name)}</div><div class="st">${act.length ? act.map((s) => esc(svc(s.serviceId).name)).join(" · ") : t("inactive")}${c.phone ? ' · <span class="ltr">' + esc(c.phone) + "</span>" : ""}</div></div><div class="end">${debt ? `<div class="chip c-bad ltr">${money(debt)}</div>` : ""}${nearest ? `<div style="margin-top:4px">${stChip(nearest.end)}</div>` : ""}</div></button>`;
      })
      .join("") || empty("users")
  }`;
}
function bindCustomers() {
  document.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => custDetail(cust(b.dataset.c))));
  document.querySelectorAll("[data-cd]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.custDebt = !!b.dataset.cd;
        render();
      }),
  );
  const q = document.getElementById("q");
  if (q)
    q.oninput = () => {
      UI.q = q.value;
      const pos = q.selectionStart;
      render();
      const n = document.getElementById("q");
      n.focus();
      n.setSelectionRange(pos, pos);
    };
}
function viewProducts() {
  const val = S.products.reduce((a, p) => a + num(p.buy) * num(p.stock), 0);
  const m = S.tx.filter((x) => x.category === "sale" && x.date.slice(0, 7) === today().slice(0, 7));
  const sales = m.reduce((a, x) => a + x.amount, 0);
  const mg = m.reduce((a, x) => a + x.amount - num(x.costBasis), 0);
  return `<div class="grid"><div class="stat"><div class="ic" style="background:#0ea5e922;color:#0ea5e9">${I("box")}</div><div><b class="ltr">${money(val)}</b><span>${t("stockValue")}</span></div></div><div class="stat"><div class="ic" style="background:#22c55e22;color:#22c55e">${I("trend")}</div><div><b class="ltr">${money(mg)}</b><span>${t("margin")} · ${t("month")}</span></div></div></div>
  <button class="btn ghost" id="addCards" style="margin:0 0 12px;border-style:dashed;color:var(--primary)">${I("cash")} ${t("addCards")}</button>
  ${
    S.products
      .map((p) => {
        const low = num(p.low) > 0 && num(p.stock) < num(p.low);
        const marg = num(p.sell) - num(p.buy);
        return `<div class="card" data-p="${p.id}"><div class="sub-hdr"><div style="display:flex;gap:10px;align-items:center"><div class="av" style="background:${low ? "var(--warn)" : "#14b8a6"}">${I("box", "width=20 height=20")}</div><div><div style="font-weight:800">${esc(p.name)}</div><div style="color:var(--muted);font-size:12.5px;font-weight:600">${t("buy")} <span class="ltr">${money(p.buy)}</span> · ${t("sell")} <span class="ltr">${money(p.sell)}</span></div></div></div><div style="text-align:end"><span class="chip ${low ? "c-warn" : "c-mut"}">${t("stock")}: ${p.stock}</span><div class="ltr" style="font-size:12px;color:var(--ok);font-weight:700;margin-top:3px">+${money(marg)}</div></div></div>
   <div class="mini-acts"><button data-pa="sell" style="color:var(--ok)">${I("cart")} ${t("sellNow")}</button><button data-pa="restock">${I("up")} ${t("restock")}</button><button data-pa="edit">${I("edit")}</button><button data-pa="del" style="color:var(--bad)" aria-label="delete">${I("trash")}</button></div></div>`;
      })
      .join("") || empty("box")
  }`;
}
function cardsSheet() {
  const opts = ["c_alfa", "c_mtc", "c_alfaUSD", "c_mtcUSD", "c_alfaDays", "c_mtcDays"];
  const sel = { c_alfa: 1, c_mtc: 1 };
  const draw = () => {
    openSheet(`<h2>${I("cash", "width=22 height=22")} ${t("cards")}</h2><div class="note">${t("cardsIntro")}</div>
   ${opts.map((k) => `<button class="tog" data-ck="${k}" style="width:100%;margin-bottom:8px"><span>${k.includes("alfa") ? "🔴" : "🔵"} ${t(k)}</span><span class="sw ${sel[k] ? "on" : ""}"></span></button>`).join("")}
   <div class="f"><label>${t("denom")}</label><input id="cDen" placeholder="${t("denomPh")}"></div>
   <button class="btn" id="cAdd">${I("plus")} ${t("addSel")}</button>`);
    sb.querySelectorAll("[data-ck]").forEach(
      (b) =>
        (b.onclick = () => {
          const v = document.getElementById("cDen").value;
          sel[b.dataset.ck] = !sel[b.dataset.ck];
          draw();
          document.getElementById("cDen").value = v;
        }),
    );
    document.getElementById("cAdd").onclick = () => {
      const den = document.getElementById("cDen").value.trim();
      let n = 0;
      for (const k of opts)
        if (sel[k]) {
          S.products.push({
            id: uid(),
            name: t(k) + (den ? " " + den : ""),
            buy: 0,
            sell: 0,
            stock: 0,
            low: 0,
            notes: "",
          });
          n++;
        }
      if (!n) return;
      save();
      closeSheet();
      render();
      toast(t("added"));
    };
  };
  draw();
}
function bindProducts() {
  const ac = document.getElementById("addCards");
  if (ac) ac.onclick = cardsSheet;
  document.querySelectorAll("[data-p]").forEach((el) => {
    const p = S.products.find((x) => x.id === el.dataset.p);
    el.querySelectorAll("[data-pa]").forEach(
      (b) =>
        (b.onclick = () => {
          const a = b.dataset.pa;
          if (a === "sell") sellForm(p);
          if (a === "restock") restockForm(p);
          if (a === "edit") prodForm(p);
          if (a === "del")
            confirmBox(t("delProdQ", { n: p.name }), () => {
              S.products = S.products.filter((x) => x.id !== p.id);
              save();
              render();
              toast(t("deleted"));
            });
        }),
    );
  });
}
function viewWallet() {
  const seg = `<div class="seg"><button data-ws="w" class="${UI.wSeg !== "r" ? "on" : ""}">${t("wallet")}</button><button data-ws="r" class="${UI.wSeg === "r" ? "on" : ""}"><span class="rb">${I("report")}</span>${t("reports")}</button></div>`;
  if (UI.wSeg === "r") return seg + viewReports();
  const m = monthStats(UI.month);
  const [y, mo] = UI.month.split("-").map(Number);
  const mName = new Date(y, mo - 1, 1).toLocaleDateString(
    S.settings.lang === "ar" ? "ar-LB-u-nu-latn" : "en-GB",
    { month: "long", year: "numeric" },
  );
  const cats = {};
  const moves = m.tx.filter((x) => x.type !== "memo");
  moves.forEach((x) => {
    cats[x.category] = (cats[x.category] || 0) + x.amount;
  });
  const mx = Math.max(1, ...Object.values(cats));
  const colr = {
    carry: "#64748b",
    sub: "#7c5cff",
    sale: "#22c55e",
    income: "#0ea5e9",
    account: "#ef4444",
    stock: "#f97316",
    expense: "#ec4899",
    deposit: "#14b8a6",
    withdraw: "#94a3b8",
  };
  const tx = [...moves].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  return (
    seg +
    `<div class="hero hero-wallet"><div class="lbl">${t("balance")}</div><div class="big">${signed(balance())}</div>${m2(Math.abs(balance()))}<div class="row"><button data-nav="debt" class="pill"><span>${t("debts")}</span><b>${owed(debtsTotal())}</b></button><div class="pill"><span>${t("stockValue")}</span><b>${money(S.products.reduce((a, p) => a + num(p.buy) * num(p.stock), 0))}</b></div></div></div>
  <div class="month-nav"><button class="icon-btn" data-mn="-1">${I(S.settings.lang === "ar" ? "chevR" : "chevL")}</button><b>${mName}</b><button class="icon-btn" data-mn="1">${I(S.settings.lang === "ar" ? "chevL" : "chevR")}</button></div>
  <div class="grid" style="grid-template-columns:1fr 1fr 1fr"><div class="stat" style="display:block"><span>${t("revenue")}</span><b class="ltr" style="font-size:16px">${earned(m.rev)}</b></div><div class="stat" style="display:block"><span>${t("expense")}</span><b class="ltr" style="font-size:16px">${owed(m.topup)}</b></div><div class="stat" style="display:block"><span>${t("net")}</span><b class="ltr" style="font-size:16px">${profit(m.net)}</b></div></div>
  ${costLine(m)}
  ${
    Object.keys(cats).length
      ? `<div class="card"><div style="font-weight:800;margin-bottom:4px">${t("byCat")}</div>${Object.entries(
          cats,
        )
          .sort((a, b) => b[1] - a[1])
          .map(
            ([k, v]) =>
              `<div class="cat-bar"><div class="nm">${t("cat_" + k)}</div><div class="tr"><i style="width:${(v / mx) * 100}%;background:${colr[k] || "#888"}"></i></div><div class="v">${money(v)}</div></div>`,
          )
          .join("")}</div>`
      : ""
  }
  <div class="sec-title"><h3>${t("transactions")}</h3><button class="link" id="addTx">+ ${t("expense")}</button></div>
  ${tx.map((x) => `<button class="item" data-tx="${x.id}"><div class="av" style="background:${colr[x.category] || "#888"}">${I(x.type === "in" ? "down" : "up", "width=20 height=20")}</div><div class="mid"><div class="t">${esc(x.note || t("cat_" + x.category))}</div><div class="st">${t("cat_" + x.category)} · ${fmtDate(x.date)}${x.by && x.by !== S.settings.userName ? " · 👤 " + esc(x.by) : ""}</div></div><div class="end amt" style="color:${x.type === "in" ? "var(--ok)" : "var(--bad)"}">${money(Math.abs(x.amount))}</div></button>`).join("") || empty("wallet")}`
  );
}
function bindWallet() {
  document.querySelectorAll("[data-ws]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.wSeg = b.dataset.ws;
        render(true);
      }),
  );
  if (UI.wSeg === "r") {
    bindReports();
    return;
  }
  document.querySelectorAll("[data-mn]").forEach(
    (b) =>
      (b.onclick = () => {
        const [y, m] = UI.month.split("-").map(Number);
        const d = new Date(y, m - 1 + +b.dataset.mn, 1);
        UI.month = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
        render();
      }),
  );
  document.getElementById("addTx").onclick = () => txForm();
  document
    .querySelectorAll("[data-tx]")
    .forEach((b) => (b.onclick = () => txForm(S.tx.find((x) => x.id === b.dataset.tx))));
}

/* ---- settings / alerts ---- */
function openSettings() {
  const s = S.settings;
  openPage(
    t("settings"),
    `
  <div class="note">🔒 ${t("storageNote")}</div>
  <div class="row2"><div class="f"><label>${t("language")}</label><div class="seg" style="margin:0"><button data-lang="ar" class="${s.lang === "ar" ? "on" : ""}">عربي</button><button data-lang="en" class="${s.lang === "en" ? "on" : ""}">EN</button></div></div>
  <div class="f"><label>${t("theme")}</label><div class="seg" style="margin:0"><button data-th="dark" class="${s.theme === "dark" ? "on" : ""}">${t("dark")}</button><button data-th="light" class="${s.theme === "light" ? "on" : ""}">${t("light")}</button></div></div></div>
  <form id="setF">${field(
    {
      k: "currency",
      label: t("currency"),
      type: "select",
      options: [
        { v: "$", l: "$ USD" },
        { v: "ل.ل", l: "ل.ل LBP" },
        { v: "€", l: "€ EUR" },
        { v: "LBP", l: "LBP" },
      ],
    },
    s.currency,
  )}
  ${field({ k: "remindDays", label: t("remindDays"), type: "select", options: [0, 1, 2, 3, 4, 5, 7, 10, 14].map((n) => ({ v: n, l: n })) }, s.remindDays)}
  <label style="display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:5px">${t("reminderTime")}</label>
  <div class="row3">${field({ k: "nh", type: "select", options: [...Array(12)].map((_, i) => ({ v: i + 1, l: i + 1 })) }, +s.notifTime.split(":")[0] % 12 || 12)}${field({ k: "nm", type: "select", options: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => ({ v: m, l: pad(m) })) }, +s.notifTime.split(":")[1])}${field(
    {
      k: "np",
      type: "select",
      options: [
        { v: "am", l: t("am") },
        { v: "pm", l: t("pm") },
      ],
    },
    +s.notifTime.split(":")[0] < 12 ? "am" : "pm",
  )}</div>
  <div class="hint" id="tHint">⏰ ${t("notifAt", { t: fmtTime(s.notifTime) })}</div>
  <div class="row2">${field(
    {
      k: "second",
      label: t("secondCur"),
      type: "select",
      options: [
        { v: "", l: t("no") },
        { v: "1", l: t("yes") },
      ],
    },
    s.second ? "1" : "",
  )}${field({ k: "rate", label: t("rate"), type: "number" }, s.rate)}</div>
  <div class="sec-title"><h3>${t("receipt")}</h3></div>
  <div class="row2">${field({ k: "bizName", label: t("bizName") }, s.bizName)}${field({ k: "bizPhone", label: t("bizPhone"), type: "tel" }, s.bizPhone || "")}</div>
  ${field({ k: "bizNote", label: t("bizNote") }, s.bizNote || "")}
  ${
    Cap()
      ? `<div class="sec-title"><h3>${t("widget")}</h3></div><div class="hint">📱 ${t("widgetNote")}</div>
  ${field(
    {
      k: "widgetBal",
      label: t("widgetBal"),
      type: "select",
      options: [
        { v: "1", l: t("yes") },
        { v: "", l: t("no") },
      ],
    },
    s.widgetBal ? "1" : "",
  )}`
      : ""
  }</form>
  <button class="btn ghost" id="notifB">${I("bell")} ${t("enableNotif")}</button>
  <div class="sec-title"><h3>${t("security")}</h3>${S.security.enabled ? `<span class="chip c-ok">${t("lockOn")}</span>` : ""}</div>
  ${
    S.security.enabled
      ? `${field(
          {
            k: "autoLock",
            label: t("autoLock"),
            type: "select",
            options: [
              { v: 0, l: t("immediately") },
              { v: 60, l: t("min1") },
              { v: 300, l: t("min5") },
            ],
          },
          S.security.autoLock ?? 60,
        ).replace("<select", '<select id="alSel"')}
   <div class="btns"><button class="btn ghost" id="chPin">${I("key")} ${t("changePin")}</button><button class="btn ghost" id="chQ">${I("lock")} ${t("changeQ")}</button></div>
   <button class="tog" id="bioTg" style="width:100%;margin:10px 0 8px"><span>${I("finger", 'width=18 height=18 style="vertical-align:-4px"')} ${t("bio")}</span><span class="sw ${S.security.bio ? "on" : ""}"></span></button>
   ${S.security.bio && bioPlugin() ? `<button class="tog" id="dcTg" style="width:100%;margin:0 0 8px"><span>${I("key", 'width=18 height=18 style="vertical-align:-4px"')} ${t("devCred")}</span><span class="sw ${S.security.devCred ? "on" : ""}"></span></button>` : ""}
   <div class="btns" style="margin-top:8px"><button class="btn ghost" id="newRc">${I("renew")} ${t("newCode")}</button><button class="btn danger" id="offLock" style="margin-top:6px">${t("disableLock")}</button></div>`
      : `<button class="btn" id="onLock">${I("lock")} ${t("enableLock")}</button>`
  }
  <div class="btns" style="margin-top:16px"><button class="btn ghost" id="goMsgs">${I("msg")} ${t("goMsgs")}</button><button class="btn ghost" id="goSvcs">${I("layers")} ${t("goSvcs")}</button></div>
  <div class="sec-title"><h3>${t("backup")}</h3></div>
  <div class="note">🗂️ ${t("autoBackupNote")}<div class="kv" style="margin-top:6px"><span>${t("lastAuto")}</span><b>${S.meta.lastAuto ? fmtDate(S.meta.lastAuto) : t("never")}</b></div><div class="kv"><span>${t("lastShared")}</span><b>${S.meta.lastShared ? fmtDate(S.meta.lastShared) : t("never")}</b></div></div>
  <div class="btns"><button class="btn ghost" id="expB">${I("up")} ${t("export")}</button><button class="btn ghost" id="impB">${I("down")} ${t("import")}</button></div>
  <button class="btn ghost" id="clnB" style="margin-top:10px">${I("trash")} ${t("cleanup")}</button>
  <button class="btn danger" id="rstB" style="margin-top:10px">${I("trash")} ${t("reset")}</button>
  <div style="text-align:center;color:var(--muted);font-size:12px;margin-top:14px">Raseed · ${esc(s.bizName || t("company"))} · ${t("version")} 5.8</div>`,
    null,
  );
  const sb = document.getElementById("pgBody");
  sb.querySelectorAll("[data-lang]").forEach(
    (b) =>
      (b.onclick = () => {
        s.lang = b.dataset.lang;
        save();
        applyChrome();
        render();
        openSettings();
      }),
  );
  sb.querySelectorAll("[data-th]").forEach(
    (b) =>
      (b.onclick = () => {
        s.theme = b.dataset.th;
        save();
        applyChrome();
        openSettings();
      }),
  );
  document.getElementById("setF").onchange = () => {
    const v = collect(document.getElementById("setF"));
    s.currency = v.currency;
    s.remindDays = Math.min(60, Math.max(0, parseInt(v.remindDays) || 0));
    let h = (parseInt(v.nh) || 12) % 12;
    if (v.np === "pm") h += 12;
    s.notifTime = pad(h) + ":" + pad(parseInt(v.nm) || 0);
    document.getElementById("tHint").textContent = "⏰ " + t("notifAt", { t: fmtTime(s.notifTime) });
    s.second = !!v.second;
    s.rate = num(v.rate);
    s.bizName = v.bizName.trim();
    s.bizPhone = v.bizPhone.trim();
    s.bizNote = v.bizNote.trim();
    if ("widgetBal" in v) s.widgetBal = !!v.widgetBal;
    save();
    render();
    toast(t("saved"));
  };
  document.getElementById("notifB").onclick = enableNotifs;
  const $ = (id) => document.getElementById(id);
  if ($("onLock")) $("onLock").onclick = enableLockFlow;
  if ($("chPin"))
    $("chPin").onclick = () =>
      verifyCurrent(
        () =>
          setupPin(async (p) => {
            S.security.len = p.length;
            S.security.pinHash = await hash(S.security.salt + p);
            save();
            toast(t("pinReset"));
            openSettings();
          }, openSettings),
        openSettings,
      );
  if ($("chQ"))
    $("chQ").onclick = () =>
      verifyCurrent(
        () =>
          questionForm(async (q, a) => {
            S.security.q = q;
            S.security.aHash = await hash(S.security.salt + "a" + normAns(a));
            save();
            toast(t("saved"));
          }),
        openSettings,
      );
  if ($("newRc"))
    $("newRc").onclick = () =>
      verifyCurrent(async () => {
        const c = genCode();
        S.security.rcHash = await hash(S.security.salt + "r" + normCode(c));
        save();
        showRecovery(c);
      }, openSettings);
  if ($("offLock"))
    $("offLock").onclick = () =>
      verifyCurrent(() => {
        S.security = { enabled: false, autoLock: S.security.autoLock ?? 60 };
        save();
        toast(t("lockOff"));
        openSettings();
      }, openSettings);
  if ($("bioTg")) $("bioTg").onclick = toggleBio;
  if ($("dcTg")) $("dcTg").onclick = toggleDevCred;
  if ($("alSel"))
    $("alSel").onchange = (e) => {
      e.stopPropagation();
      S.security.autoLock = +e.target.value;
      save();
      toast(t("saved"));
    };
  document.getElementById("goMsgs").onclick = () => {
    closePage();
    go("messages");
  };
  document.getElementById("goSvcs").onclick = () => {
    closePage();
    go("services");
  };
  document.getElementById("expB").onclick = exportData;
  document.getElementById("impB").onclick = () => {
    UI.importMode = "";
    document.getElementById("fileIn").click();
  };
  document.getElementById("clnB").onclick = () => openCleanup();
  document.getElementById("rstB").onclick = () =>
    confirmBox(t("confirmReset"), () => {
      const l = S.settings.lang;
      S = defaults();
      S.settings.lang = l;
      migrate();
      snapshot();
      save();
      closeSheet();
      closePage();
      applyChrome();
      render();
    });
}
async function exportData(share) {
  const data = share
    ? {
        ...S,
        security: undefined,
        settings: { userName: S.settings.userName || "", lang: S.settings.lang },
        from: S.settings.userName || "",
        sharedAt: Date.now(),
      }
    : S;
  const json = JSON.stringify(data, null, share ? 0 : 1);
  const name = share
    ? `Raseed-share-${(S.settings.userName || "data").replace(/[^\w\u0600-\u06FF-]/g, "")}-${today()}.json`
    : `Raseed-backup-${today()}.json`;
  const C = Cap();
  if (C && C.Filesystem && C.Share) {
    try {
      const r = await C.Filesystem.writeFile({
        path: name,
        data: json,
        directory: "CACHE",
        encoding: "utf8",
      });
      markExt();
      await C.Share.share({ title: name, url: r.uri, files: [r.uri] });
      S.meta.lastShared = today();
      save();
      render();
      return;
    } catch (e) {
      console.warn(e);
    }
  }
  try {
    const f = new File([json], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      markExt();
      await navigator.share({ files: [f], title: name });
      S.meta.lastShared = today();
      save();
      render();
      return;
    }
  } catch (e) {
    if (e && e.name === "AbortError") return;
  }
  try {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast(t("exported"));
    S.meta.lastShared = today();
    save();
    render();
  } catch (e) {}
  try {
    await navigator.clipboard.writeText(json);
  } catch (e) {}
}
document.getElementById("fileIn").onchange = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!Array.isArray(d.subs)) throw 0;
      if (UI.importMode === "merge") {
        UI.importMode = "";
        mergePreview(d);
        return;
      }
      if (!d.settings) throw 0;
      S = d;
      migrate();
      snapshot();
      save();
      applyChrome();
      closeSheet();
      closePage();
      render();
      toast(t("imported"));
    } catch (x) {
      toast(t("badFile"));
    }
  };
  r.readAsText(f);
  e.target.value = "";
};
function openAlerts() {
  const a = alerts();
  openSheet(
    `<h2>${I("bell", "width=22 height=22")} ${t("alerts")}</h2><button class="btn ghost" id="alCamp" style="margin:0 0 12px">${I("mega")} ${t("campaign")}</button>${a.map((x, i) => `<button class="item" data-al="${i}"><div class="av" style="background:${x.kind === "bad" ? "var(--bad)" : "var(--warn)"}">${I(x.prod ? "box" : "clock", "width=20 height=20")}</div><div class="mid"><div class="t" style="white-space:normal">${esc(x.txt)}</div></div></button>`).join("") || `<div class="empty">${t("noAlerts")}</div>`}`,
  );
  document.getElementById("alCamp").onclick = () => openCampaign();
  sb.querySelectorAll("[data-al]").forEach(
    (b) =>
      (b.onclick = () => {
        const x = a[+b.dataset.al];
        if (x.sub) renewSub(S.subs.find((s) => s.id === x.sub));
        else if (x.acc) renewAcc(acc(x.acc));
        else if (x.prod) restockForm(S.products.find((p) => p.id === x.prod));
        else if (x.accE) accForm(acc(x.accE));
        else if (x.note) noteForm(S.notes.find((n) => n.id === x.note));
      }),
  );
}

/* ============ NOTES ============ */
const NCOL = ["#7c5cff", "#0ea5e9", "#22c55e", "#f59e0b", "#ef4444", "#ec4899", "#14b8a6", "#94a3b8"];
function noteForm(n) {
  const isNew = !n;
  n = n || { color: NCOL[0] };
  openForm({
    title: isNew ? t("newNote") : t("editNote"),
    fields: [
      { k: "title", label: t("noteTitle") },
      { k: "body", label: "", type: "textarea" },
      { k: "color", label: t("color"), type: "color" },
      { k: "pinned", label: "📌 " + t("pinned"), type: "toggle" },
      { k: "remindAt", label: "⏰ " + t("remindAt"), type: "datetime-local" },
    ],
    data: { ...n, pinned: n.pinned ? 1 : "" },
    onChange: (frm, k) => {
      if (k === "__init") {
        const ta = frm.querySelector("[name=body]");
        ta.placeholder = t("noteBody");
        ta.style.minHeight = "170px";
        const w = frm.querySelector("[data-k=color] .colors");
        w.innerHTML = NCOL.map(
          (c) =>
            `<button type="button" data-col="${c}" class="${c === (n.color || NCOL[0]) ? "on" : ""}" style="background:${c}"></button>`,
        ).join("");
        frm.querySelector("[name=color]").value = n.color || NCOL[0];
      }
    },
    onSubmit: (v) => {
      if (!v.title.trim() && !v.body.trim()) {
        toast(t("required"));
        return false;
      }
      const o = {
        title: v.title.trim(),
        body: v.body,
        color: v.color,
        pinned: !!v.pinned,
        remindAt: v.remindAt || "",
        updated: Date.now(),
      };
      if (isNew) S.notes.push({ id: uid(), ...o });
      else Object.assign(n, o);
    },
    onDelete: isNew
      ? null
      : () => {
          S.notes = S.notes.filter((x) => x.id !== n.id);
        },
  });
}
function viewNotes() {
  const q = UI.q.toLowerCase();
  const list = S.notes
    .filter((n) => !q || (n.title + " " + n.body).toLowerCase().includes(q))
    .sort((a, b) => b.pinned - a.pinned || b.updated - a.updated);
  return `<div class="search">${I("search")}<input id="q" placeholder="${t("search")}" value="${esc(UI.q)}"></div>
  ${list.length ? `<div class="notes">${list.map((n) => `<button class="nt" data-n="${n.id}" style="background:color-mix(in srgb,${n.color} 14%,var(--card));border-color:color-mix(in srgb,${n.color} 35%,var(--line))">${n.pinned ? '<span class="pin">📌</span>' : ""}${n.title ? `<h4>${esc(n.title)}</h4>` : ""}<p>${esc(n.body)}</p><div class="meta"><span>${new Date(n.updated).toLocaleDateString(S.settings.lang === "ar" ? "ar-LB-u-nu-latn" : "en-GB", { day: "numeric", month: "short" })}</span>${n.remindAt ? `<span class="chip c-warn">⏰ ${new Date(n.remindAt).toLocaleString(S.settings.lang === "ar" ? "ar-LB-u-nu-latn" : "en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true })}</span>` : ""}</div></button>`).join("")}</div>` : empty("note")}`;
}
function bindNotes() {
  document
    .querySelectorAll("[data-n]")
    .forEach((b) => (b.onclick = () => noteForm(S.notes.find((n) => n.id === b.dataset.n))));
  const q = document.getElementById("q");
  if (q)
    q.oninput = () => {
      UI.q = q.value;
      const pos = q.selectionStart;
      render();
      const x = document.getElementById("q");
      x.focus();
      x.setSelectionRange(pos, pos);
    };
}

/* ============ LOCK / PASSWORD ============ */
async function hash(str) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  } catch (e) {
    let h1 = 0xdeadbeef,
      h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return "f" + (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
  }
}
const normAns = (x) =>
  String(x || "")
    .trim()
    .toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ");
const normCode = (x) =>
  String(x || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
function rnd(n, al) {
  const a = new Uint32Array(n);
  try {
    crypto.getRandomValues(a);
  } catch (e) {
    for (let i = 0; i < n; i++) a[i] = Math.random() * 4294967296;
  }
  return [...a].map((x) => al[x % al.length]).join("");
}
const genCode = () => {
  const c = rnd(8, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789");
  return c.slice(0, 4) + "-" + c.slice(4);
};
const lockEl = document.getElementById("lock");
let locked = false,
  fails = 0,
  blockedUntil = 0,
  hiddenAt = 0;
function pinPad({
  title,
  sub = "",
  mode = "auto",
  len = 4,
  onSubmit,
  forgot = false,
  cancel = null,
  bio = false,
  startBio = false,
  clock = false,
}) {
  closeSheet();
  lockEl.classList.remove("hidden");
  let pin = "";
  const max = mode === "auto" ? len : 6;
  const now = new Date(),
    loc = S.settings.lang === "ar" ? "ar-LB-u-nu-latn" : "en-GB";
  const head = `${clock ? `<div class="lk-time">${now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s?[AP]M/, "")}</div><div class="lk-date">${now.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long" })}</div>` : ""}<svg class="logo" viewBox="0 0 48 48">${LOGO}</svg><div class="brand">${t("appName")}</div><div class="lk-co">${t("company")}</div>`;
  const bioView = () => {
    lockEl.innerHTML = `<div class="lock-in">${head}<button class="fp" id="fpBtn" aria-label="fingerprint">${I("finger")}</button><div class="lk-hint" id="lkSub">${t("touchBio")}</div><button class="lk-link" id="usePin">${I("key", 'width=16 height=16 style="vertical-align:-3px"')} ${t("usePin")}</button></div>`;
    document.getElementById("fpBtn").onclick = bioUnlock;
    document.getElementById("usePin").onclick = pinView;
  };
  const pinView = () => {
    pin = "";
    lockEl.innerHTML = `<div class="lock-in">${head}<h2>${esc(title)}</h2><p id="lkSub">${esc(sub)}</p><div class="dots" id="dots"></div>
   <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button data-d="${d}">${d}</button>`).join("")}
   ${bio ? `<button class="ic-k" id="lkBio" aria-label="fingerprint" style="color:var(--primary2)">${I("finger")}</button>` : forgot ? `<button class="ghost" id="lkForgot">${t("forgot")}</button>` : mode === "free" ? `<button id="lkOk" style="background:var(--primary);color:#fff;border:0">${I("check")}</button>` : "<span></span>"}
   <button data-d="0">0</button><button class="ic-k" id="lkDel" aria-label="delete">${I("back")}</button></div>
   ${bio && forgot ? `<button class="lk-link" id="lkForgot2">${t("forgot")}</button>` : ""}
   ${cancel ? `<button class="link" id="lkCancel" style="margin-top:18px;font-size:14px">${t("cancel")}</button>` : ""}</div>`;
    const dots = document.getElementById("dots");
    const draw = () => {
      dots.innerHTML = [...Array(mode === "auto" ? len : Math.max(4, pin.length))]
        .map((_, i) => `<i class="${i < pin.length ? "on" : ""}"></i>`)
        .join("");
    };
    draw();
    const fail = () => {
      dots.classList.remove("shake");
      void dots.offsetWidth;
      dots.classList.add("shake");
      try {
        navigator.vibrate && navigator.vibrate(120);
      } catch (e) {}
      pin = "";
      draw();
    };
    const submit = () =>
      Promise.resolve(onSubmit(pin)).then((ok) => {
        if (ok === false) fail();
      });
    lockEl.querySelectorAll("[data-d]").forEach(
      (b) =>
        (b.onclick = () => {
          if (Date.now() < blockedUntil) {
            document.getElementById("lkSub").textContent = t("tooMany", {
              n: Math.ceil((blockedUntil - Date.now()) / 1000),
            });
            return;
          }
          if (pin.length >= max) return;
          pin += b.dataset.d;
          draw();
          if (mode === "auto" && pin.length === len) setTimeout(submit, 120);
        }),
    );
    document.getElementById("lkDel").onclick = () => {
      pin = pin.slice(0, -1);
      draw();
    };
    const ok = document.getElementById("lkOk");
    if (ok)
      ok.onclick = () => {
        if (pin.length < 4) {
          fail();
          return;
        }
        submit();
      };
    const fg = document.getElementById("lkForgot") || document.getElementById("lkForgot2");
    if (fg) fg.onclick = forgotSheet;
    const lb = document.getElementById("lkBio");
    if (lb) lb.onclick = bioView;
    const cc = document.getElementById("lkCancel");
    if (cc)
      cc.onclick = () => {
        hideLock();
        cancel();
      };
  };
  if (bio && startBio) {
    bioView();
    if (bioPlugin()) setTimeout(bioUnlock, 350);
  } else pinView();
}
function hideLock() {
  lockEl.classList.add("hidden");
  lockEl.innerHTML = "";
  locked = false;
}
function showLock() {
  if (!S.security.enabled || locked) return;
  locked = true;
  const hasBio = bioReady();
  pinPad({
    title: t("enterPin"),
    mode: "auto",
    len: S.security.len || 4,
    forgot: true,
    bio: hasBio,
    startBio: hasBio,
    clock: true,
    onSubmit: async (p) => {
      if (Date.now() < blockedUntil) return false;
      if ((await hash(S.security.salt + p)) === S.security.pinHash) {
        fails = 0;
        hideLock();
        render();
        return true;
      }
      fails++;
      if (fails >= 5) {
        fails = 0;
        blockedUntil = Date.now() + 30000;
        document.getElementById("lkSub").textContent = t("tooMany", { n: 30 });
      } else document.getElementById("lkSub").textContent = t("wrong");
      return false;
    },
  });
}
function setupPin(after, onCancel) {
  pinPad({
    title: t("newPin"),
    sub: t("pinHint"),
    mode: "free",
    cancel: onCancel,
    onSubmit: (p) => {
      pinPad({
        title: t("confirmPin"),
        mode: "auto",
        len: p.length,
        cancel: onCancel,
        onSubmit: (p2) => {
          if (p2 !== p) {
            toast(t("pinMismatch"));
            setTimeout(() => setupPin(after, onCancel), 350);
            return true;
          }
          hideLock();
          after(p);
          return true;
        },
      });
      return true;
    },
  });
}
function verifyCurrent(cb, onCancel) {
  pinPad({
    title: t("currentPin"),
    mode: "auto",
    len: S.security.len || 4,
    cancel: onCancel || (() => {}),
    onSubmit: async (p) => {
      if ((await hash(S.security.salt + p)) === S.security.pinHash) {
        hideLock();
        cb();
        return true;
      }
      document.getElementById("lkSub").textContent = t("wrong");
      return false;
    },
  });
}
function questionForm(done) {
  const qs = ["q1", "q2", "q3", "q4"];
  const cur = S.security.q || "";
  const preset = qs.find((k) => t(k) === cur);
  openForm({
    title: t("secQ"),
    note: t("secQNote"),
    fields: [
      {
        k: "qk",
        label: t("secQ"),
        type: "select",
        options: [...qs.map((k) => ({ v: k, l: t(k) })), { v: "custom", l: t("q5") }],
      },
      { k: "qc", label: t("customQ") },
      { k: "ans", label: t("answer"), req: true },
    ],
    data: { qk: preset || (cur ? "custom" : "q1"), qc: preset ? "" : cur },
    onChange: (frm) => {
      frm
        .querySelector("[data-k=qc]")
        .classList.toggle("hidden", frm.querySelector("[name=qk]").value !== "custom");
    },
    onSubmit: (v) => {
      const q = v.qk === "custom" ? v.qc.trim() : t(v.qk);
      if (!q) {
        toast(t("required"));
        return false;
      }
      done(q, v.ans);
    },
  });
}
function enableLockFlow() {
  setupPin((pin) => {
    questionForm(async (q, a) => {
      const salt = rnd(16, "abcdefghijklmnopqrstuvwxyz0123456789");
      const code = genCode();
      S.security = {
        enabled: true,
        autoLock: S.security.autoLock ?? 60,
        len: pin.length,
        salt,
        pinHash: await hash(salt + pin),
        q,
        aHash: await hash(salt + "a" + normAns(a)),
        rcHash: await hash(salt + "r" + normCode(code)),
      };
      save();
      showRecovery(code);
    });
  }, openSettings);
}
function showRecovery(code) {
  setTimeout(() => {
    openSheet(`<h2>${I("key", "width=22 height=22")} ${t("recCode")}</h2><div class="note">${t("recNote")}</div><div class="code" id="rcv">${code}</div>
  <button class="btn ghost" id="rcCopy">${I("copy")} ${t("copy")}</button><button class="btn" id="rcDone">${I("check")} ${t("done")}</button>`);
    document.getElementById("rcCopy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(code);
        toast(t("copied"));
      } catch (e) {
        toast(code);
      }
    };
    document.getElementById("rcDone").onclick = () => {
      closeSheet();
      toast(t("pinSet"));
    };
  }, 350);
}
function forgotSheet() {
  let mode = "q";
  const draw = () => {
    openSheet(`<h2>${I("key", "width=22 height=22")} ${t("forgotTitle")}</h2>
   <div class="seg"><button data-m="q" class="${mode === "q" ? "on" : ""}">${t("useQ")}</button><button data-m="c" class="${mode === "c" ? "on" : ""}">${t("useCode")}</button></div>
   ${mode === "q" ? `<div class="note" style="color:var(--text)">${esc(S.security.q || "")}</div><div class="f"><label>${t("answer")}</label><input id="fgIn" autocomplete="off"></div>` : `<div class="f"><label>${t("recCode")}</label><input id="fgIn" class="ltr" placeholder="XXXX-XXXX" autocomplete="off" style="text-transform:uppercase;letter-spacing:2px;text-align:center"></div>`}
   <button class="btn" id="fgGo">${I("check")} ${t("verify")}</button><div class="hint" style="margin-top:14px">ℹ️ ${t("lastResort")}</div>`);
    sb.querySelectorAll("[data-m]").forEach(
      (b) =>
        (b.onclick = () => {
          mode = b.dataset.m;
          draw();
        }),
    );
    document.getElementById("fgGo").onclick = async () => {
      if (Date.now() < blockedUntil) {
        toast(t("tooMany", { n: Math.ceil((blockedUntil - Date.now()) / 1000) }));
        return;
      }
      const v = document.getElementById("fgIn").value;
      const ok =
        mode === "q"
          ? (await hash(S.security.salt + "a" + normAns(v))) === S.security.aHash
          : (await hash(S.security.salt + "r" + normCode(v))) === S.security.rcHash;
      if (!ok) {
        fails++;
        if (fails >= 5) {
          fails = 0;
          blockedUntil = Date.now() + 30000;
        }
        toast(t("wrong"));
        return;
      }
      fails = 0;
      closeSheet();
      setupPin(async (p) => {
        S.security.len = p.length;
        S.security.pinHash = await hash(S.security.salt + p);
        save();
        locked = false;
        hideLock();
        render();
        toast(t("pinReset"));
      });
    };
  };
  draw();
}
let extAt = 0,
  bioBusy = false,
  hidExt = false;
function markExt() {
  extAt = Date.now();
}
document.addEventListener(
  "click",
  (e) => {
    if (e.target.closest && e.target.closest('a[target=_blank],a[href^="tel:"],a[href^="whatsapp:"]')) markExt();
  },
  true,
);
document.getElementById("fileIn").addEventListener("click", markExt);
function onHide() {
  if (bioBusy || hiddenAt) return;
  hiddenAt = Date.now();
  hidExt = Date.now() - extAt < 4000;
}
function onShow() {
  setTimeout(autoBackup, 1500);
  if (bioBusy) {
    hiddenAt = 0;
    return;
  }
  const away = hiddenAt ? Date.now() - hiddenAt : 0;
  if (
    S.security.enabled &&
    !locked &&
    hiddenAt &&
    !(hidExt && away < 10 * 60e3) &&
    away >= (S.security.autoLock ?? 60) * 1000
  )
    showLock();
  hiddenAt = 0;
  hidExt = false;
}
document.addEventListener("visibilitychange", () => (document.hidden ? onHide() : onShow()));
(function () {
  const C = Cap();
  if (C && C.App) C.App.addListener("appStateChange", (st) => (st.isActive ? onShow() : onHide()));
})();

/* ============ BIOMETRIC ============ */
// Android (APK): native plugin — weak class = fingerprint OR face, optional phone PIN fallback.
// iPhone / browser: WebAuthn platform passkey (Face ID / Touch ID / Windows Hello).
const bioPlugin = () => {
  const C = Cap();
  return C && C.BiometricAuthNative ? C.BiometricAuthNative : null;
};
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const rndB = (n) => crypto.getRandomValues(new Uint8Array(n));
async function waAvailable() {
  try {
    return !!(
      window.PublicKeyCredential &&
      window.isSecureContext &&
      (await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())
    );
  } catch (e) {
    return false;
  }
}
async function waCreate() {
  const cred = await navigator.credentials.create({
    publicKey: {
      challenge: rndB(32),
      rp: { name: "Raseed" },
      user: { id: rndB(16), name: "raseed", displayName: "Raseed" },
      pubKeyCredParams: [
        { type: "public-key", alg: -7 },
        { type: "public-key", alg: -257 },
      ],
      authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" },
      timeout: 60000,
      attestation: "none",
    },
  });
  return cred ? b64(cred.rawId) : null;
}
async function waGet() {
  const r = await navigator.credentials.get({
    publicKey: {
      challenge: rndB(32),
      allowCredentials: [
        { type: "public-key", id: unb64(S.security.wa), transports: ["internal", "hybrid"] },
      ],
      userVerification: "required",
      timeout: 60000,
    },
  });
  return !!r;
}
const bioReady = () => !!(S.security.bio && (bioPlugin() || (S.security.wa && window.PublicKeyCredential)));
async function bioAuth() {
  const B = bioPlugin();
  if (!B && !(S.security.wa && window.PublicKeyCredential)) return false;
  bioBusy = true;
  try {
    if (B)
      await B.internalAuthenticate({
        reason: t("bioReason"),
        androidTitle: "Raseed",
        androidSubtitle: t("bioReason"),
        cancelTitle: t("usePin"),
        allowDeviceCredential: !!S.security.devCred,
        androidBiometryStrength: 0,
        androidConfirmationRequired: false,
      });
    else if (!(await waGet())) return false;
    return true;
  } catch (e) {
    return false;
  } finally {
    setTimeout(() => {
      bioBusy = false;
      hiddenAt = 0;
    }, 1500);
  }
}
async function bioUnlock() {
  if (!locked) return;
  if (await bioAuth()) {
    fails = 0;
    hideLock();
    render();
  }
}
async function toggleBio() {
  if (S.security.bio) {
    S.security.bio = false;
    save();
    openSettings();
    return;
  }
  const B = bioPlugin();
  if (B) {
    try {
      const r = await B.checkBiometry();
      if (!r || (!r.isAvailable && !(S.security.devCred && r.deviceIsSecure))) {
        toast(t("bioNA"));
        return;
      }
    } catch (e) {
      toast(t("bioNA"));
      return;
    }
    if (!(await bioAuth())) return;
  } else {
    if (!(await waAvailable())) {
      toast(t("bioNA"));
      return;
    }
    bioBusy = true;
    try {
      const id = await waCreate();
      if (!id) return;
      S.security.wa = id;
    } catch (e) {
      toast(t("bioFail"));
      return;
    } finally {
      setTimeout(() => {
        bioBusy = false;
        hiddenAt = 0;
      }, 1500);
    }
  }
  S.security.bio = true;
  save();
  toast(t("bioOn"));
  openSettings();
}
function toggleDevCred() {
  S.security.devCred = !S.security.devCred;
  save();
  openSettings();
}

/* ============ AUTO BACKUP ============ */
const daysSince = (d) => (d ? -daysLeft(d) : Infinity);
function backupBanner() {
  const n = daysSince(S.meta.lastShared);
  const has = S.subs.length + S.customers.length + S.tx.length >= 3;
  if (!has || n < 7) return "";
  return `<div class="banner">📦 <span>${S.meta.lastShared ? t("backupDue", { n }) : t("backupNever")}</span><button data-bk>${t("saveNow")}</button></div>`;
}
async function autoBackup() {
  const C = Cap();
  if (!C || !C.Filesystem) return;
  if (daysSince(S.meta.lastAuto) < 7) return;
  const data = JSON.stringify(S);
  const path = `Raseed/backup-${today()}.json`;
  const FS = C.Filesystem;
  const tryWrite = (dir) => FS.writeFile({ path, data, directory: dir, encoding: "utf8", recursive: true });
  try {
    await tryWrite("DOCUMENTS");
  } catch (e) {
    try {
      await FS.requestPermissions();
      await tryWrite("DOCUMENTS");
    } catch (e2) {
      try {
        await tryWrite("DATA");
      } catch (e3) {
        return;
      }
    }
  }
  S.meta.lastAuto = today();
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}

/* ============ WIDGET ============ */
function updateWidget() {
  const C = Cap();
  if (!C || !C.TopupWidget) return;
  const items = S.subs
    .filter((s) => daysLeft(s.end) >= -1 && daysLeft(s.end) <= 14)
    .map((s) => ({ name: cust(s.customerId).name, svc: svc(s.serviceId).name, end: s.end }))
    .slice(0, 40);
  const hide = !S.settings.widgetBal;
  const d = {
    title: t("appName"),
    balance: hide ? "••••" : money(balance()),
    remindDays: num(S.settings.remindDays),
    lblSoon: t("w_soon"),
    lblToday: t("w_today"),
    lblDays: t("w_days"),
    lblEnded: t("w_ended"),
    lblNone: t("w_none"),
    debts: debtsTotal() > 0 && !hide ? t("w_debts", { v: money(debtsTotal()) }) : "",
    items,
  };
  try {
    C.TopupWidget.update({ data: JSON.stringify(d) });
  } catch (e) {}
}

/* ============ BULK WHATSAPP ============ */
function openCampaign(mode) {
  return openSend(mode === "debt" ? "debt" : "rem", mode);
}
/* ============ RECEIPT ============ */
async function makeReceipt(s) {
  const c = cust(s.customerId),
    sv = svc(s.serviceId),
    a = acc(s.accountId),
    st = S.settings,
    rtl = st.lang === "ar";
  try {
    await Promise.all(["400", "700", "800"].map((w) => document.fonts.load(`${w} 30px Cairo`)));
  } catch (e) {}
  const W = 900,
    H = 1280,
    cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const x = cv.getContext("2d");
  const LT = (v) => "\u2066" + v + "\u2069";
  const F = (w, sz) => `${w} ${sz}px Cairo, "Segoe UI", Tahoma, sans-serif`;
  x.fillStyle = "#ffffff";
  x.fillRect(0, 0, W, H);
  const g = x.createLinearGradient(0, 0, W, 300);
  g.addColorStop(0, "#7c5cff");
  g.addColorStop(0.55, "#5b6cf6");
  g.addColorStop(1, "#4cc9f0");
  x.fillStyle = g;
  x.fillRect(0, 0, W, 290);
  const img = new Image();
  img.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${LOGO}</svg>`);
  await new Promise((r) => {
    img.onload = r;
    img.onerror = r;
    setTimeout(r, 800);
  });
  x.direction = rtl ? "rtl" : "ltr";
  const S0 = rtl ? W - 60 : 60,
    E0 = rtl ? 60 : W - 60,
    alS = rtl ? "right" : "left",
    alE = rtl ? "left" : "right";
  try {
    x.drawImage(img, rtl ? W - 60 - 110 : 60, 60, 110, 110);
  } catch (e) {}
  x.fillStyle = "#fff";
  x.textAlign = alS;
  x.font = F(800, 46);
  x.fillText(st.bizName || "Digital TopUP", rtl ? W - 195 : 195, 112);
  x.font = F(600, 24);
  x.globalAlpha = 0.9;
  x.fillText(st.bizPhone ? LT(st.bizPhone) : t("brandSub"), rtl ? W - 195 : 195, 152);
  x.globalAlpha = 1;
  x.textAlign = alE;
  x.font = F(800, 40);
  x.fillText(t("receipt"), E0, 112);
  const no = "R-" + today().replace(/-/g, "") + "-" + s.id.slice(-4).toUpperCase();
  x.font = F(600, 22);
  x.fillText(LT(no), E0, 150);
  x.fillText(fmtDate(today()), E0, 182);
  let y = 360;
  const row = (l, v, bold, color) => {
    x.textAlign = alS;
    x.fillStyle = "#6b7092";
    x.font = F(600, 26);
    x.fillText(l, S0, y);
    x.textAlign = alE;
    x.fillStyle = color || "#14162b";
    x.font = F(bold ? 800 : 700, bold ? 32 : 27);
    x.fillText(String(v), E0, y);
    y += 24;
    x.strokeStyle = "#e3e5f2";
    x.setLineDash([6, 6]);
    x.beginPath();
    x.moveTo(60, y);
    x.lineTo(W - 60, y);
    x.stroke();
    x.setLineDash([]);
    y += 48;
  };
  row(t("customer"), c.name);
  if (c.phone) row(t("phone"), LT(c.phone));
  row(t("service"), sv.name + (a ? " · " + a.label : ""));
  if (num(s.qty)) row(t("qty"), `${s.qty} ${sv.unit || ""}`);
  if (s.end < NOEND) row(t("rPeriod"), `${fmtDate(s.start)} ${rtl ? "←" : "→"} ${fmtDate(s.end)}`);
  row(t("price"), LT(money(s.price)));
  row(t("totalPaid"), LT(money(paidOf(s))), false, "#16a34a");
  const due = dueOf(s);
  row(t("remainingDue"), LT(money(due)), true, due > 0 ? "#dc2626" : "#14162b");
  const ps = payState(s),
    col = ps === "paid" ? "#16a34a" : ps === "partial" ? "#2a78d6" : "#dc2626",
    lbl = ps === "paid" ? t("paid") : ps === "partial" ? t("partial") : t("unpaid");
  x.save();
  x.translate(W / 2, y + 70);
  x.rotate(-0.12);
  x.strokeStyle = col;
  x.lineWidth = 6;
  x.font = F(800, 46);
  const tw = x.measureText(lbl).width + 60;
  x.beginPath();
  x.roundRect ? x.roundRect(-tw / 2, -48, tw, 90, 18) : x.rect(-tw / 2, -48, tw, 90);
  x.stroke();
  x.fillStyle = col;
  x.textAlign = "center";
  x.fillText(lbl, 0, 14);
  x.restore();
  x.fillStyle = "#6b7092";
  x.textAlign = "center";
  x.font = F(700, 26);
  x.fillText(st.bizNote || t("thanks"), W / 2, H - 110);
  x.font = F(600, 20);
  x.fillStyle = "#9aa0c0";
  x.fillText(st.bizName ? `Raseed · ${st.bizName}` : "Raseed", W / 2, H - 70);
  const url = cv.toDataURL("image/png");
  const fname = `receipt-${no}.png`;
  const png = await new Promise((r) => cv.toBlob(r, "image/png"));
  const waText = [
    `🧾 ${t("receipt")} ${LT(no)}`,
    st.bizName,
    "",
    `${t("customer")}: ${c.name}`,
    `${t("service")}: ${sv.name}${a ? " · " + a.label : ""}`,
    s.end < NOEND ? `${t("end")}: ${fmtDate(s.end)}` : "",
    `${t("price")}: ${LT(money(s.price))}`,
    `${t("totalPaid")}: ${LT(money(paidOf(s)))}`,
    `${t("remainingDue")}: ${LT(money(due))}`,
    "",
    st.bizNote || t("thanks"),
  ]
    .filter((line, i, all) => line || all[i - 1])
    .join("\n");
  const toCust = c.phone
    ? `<a class="btn wa-send" id="rcWa" href="${waLink(c.phone, waText)}"${WA_T}>${I("wa")} ${esc(t("rcSendWa", { name: c.name }))}</a><div class="hint" style="margin-top:8px;text-align:center">${t("rcHint")}</div>`
    : `<button class="btn" id="rcPhone">${I("phone")} ${t("rcAddPhone")}</button>`;
  openSheet(
    `<h2>${I("receipt", "width=22 height=22")} ${t("receipt")}</h2><img class="rcpt" src="${url}" alt="receipt">${toCust}<button class="btn ghost" id="rcShare">${I("share")} ${t("shareImg")}</button><div class="hint" style="margin-top:10px;text-align:center">${t("longPress")}</div>`,
  );
  const wa = document.getElementById("rcWa");
  if (wa)
    wa.onclick = () => {
      markExt();
      // also copy the image, so it can be pasted into the chat that opens
      try {
        navigator.clipboard
          .write([new ClipboardItem({ "image/png": png })])
          .then(() => toast(t("rcCopied")))
          .catch(() => {});
      } catch (e) {}
    };
  const ph = document.getElementById("rcPhone");
  if (ph) ph.onclick = () => custForm(c);
  document.getElementById("rcShare").onclick = async () => {
    const C = Cap();
    if (C && C.Filesystem && C.Share) {
      try {
        const r = await C.Filesystem.writeFile({ path: fname, data: url.split(",")[1], directory: "CACHE" });
        markExt();
        await C.Share.share({ title: fname, url: r.uri, files: [r.uri] });
        return;
      } catch (e) {
        console.warn(e);
      }
    }
    try {
      const bl = await (await fetch(url)).blob();
      const f = new File([bl], fname, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        markExt();
        await navigator.share({ files: [f] });
        return;
      }
    } catch (e) {}
    try {
      const l = document.createElement("a");
      l.href = url;
      l.download = fname;
      document.body.appendChild(l);
      l.click();
      l.remove();
    } catch (e) {}
    toast(t("longPress"));
  };
}

/* ============ REPORTS ============ */
function periodMonths() {
  const now = new Date();
  let n = UI.rp === "12" ? 12 : UI.rp === "y" ? now.getMonth() + 1 : 6;
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    out.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`);
  }
  return out;
}
const mLabel = (m, long) => {
  const [y, mo] = m.split("-").map(Number);
  return new Date(y, mo - 1, 1).toLocaleDateString(
    S.settings.lang === "ar" ? "ar-LB-u-nu-latn" : "en-GB",
    long ? { month: "long", year: "numeric" } : { month: "short" },
  );
};
function niceMax(v) {
  if (v <= 0) return 10;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
}
function viewReports() {
  UI.rp = UI.rp || "6";
  const months = periodMonths();
  const stats = months.map((m) => ({ m, ...monthStats(m) }));
  const tot = stats.reduce((a, x) => ({ rev: a.rev + x.rev, cost: a.cost + x.cost, net: a.net + x.net }), {
    rev: 0,
    cost: 0,
    net: 0,
  });
  const first = months[0];
  const [fy, fm] = first.split("-").map(Number);
  const prevMs = months.map((_, i) => {
    const d = new Date(fy, fm - 1 - months.length + i, 1);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
  });
  const prev = prevMs
    .map(monthStats)
    .reduce((a, x) => ({ rev: a.rev + x.rev, net: a.net + x.net }), { rev: 0, net: 0 });
  const delta = (c, p) => {
    if (!p) return "";
    const d = Math.round(((c - p) / Math.abs(p)) * 100);
    return `<span class="delta" style="color:${d >= 0 ? "var(--ok)" : "var(--bad)"}">${d >= 0 ? "▲" : "▼"} ${Math.abs(d)}%</span> <span style="font-size:11px;color:var(--muted)">${t("vsPrev")}</span>`;
  };
  const chips = `<div class="chips">${[
    ["6", t("m6r")],
    ["12", t("m12r")],
    ["y", t("thisYear")],
  ]
    .map(
      ([k, l]) =>
        `<button data-rp="${k}" class="${UI.rp === k ? "on" : ""}" style="${UI.rp === k ? "background:var(--text);color:var(--bg)" : ""}">${l}</button>`,
    )
    .join("")}</div>`;
  const kpi = `<div class="kpi"><div class="stat"><span>${t("revenue")}</span><b class="ltr" style="font-size:20px">${money(tot.rev)}</b>${delta(tot.rev, prev.rev)}</div><div class="stat"><span>${t("net")}</span><b class="ltr" style="font-size:20px">${profit(tot.net)}</b>${delta(Math.max(0, tot.net), Math.max(0, prev.net))}</div></div>${toCover(tot.net)}`;
  // grouped bar chart
  const VW = 340,
    VH = 190,
    pl = 4,
    pr = 4,
    pt = 10,
    pb = 24,
    ph = VH - pt - pb,
    pw = VW - pl - pr;
  const mx = niceMax(Math.max(...stats.map((x) => Math.max(x.rev, x.cost)), 0));
  const gw = pw / stats.length,
    bw = Math.max(3, Math.min(14, gw * 0.3)),
    gap = 2;
  const yy = (v) => pt + ph - (v / mx) * ph;
  const bar = (xx, v, c) => {
    const h = Math.max(0, (v / mx) * ph);
    if (h <= 0) return "";
    const r = Math.min(4, h, bw / 2);
    const y0 = pt + ph;
    return `<path d="M${xx},${y0}V${y0 - h + r}Q${xx},${y0 - h} ${xx + r},${y0 - h}H${xx + bw - r}Q${xx + bw},${y0 - h} ${xx + bw},${y0 - h + r}V${y0}Z" fill="${c}"/>`;
  };
  let svg = `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${t("revenue")} / ${t("costs")}">`;
  [0, 0.5, 1].forEach((f) => {
    const y = yy(mx * f);
    svg += `<line x1="0" x2="${VW}" y1="${y}" y2="${y}" stroke="var(--grid)" stroke-width="1"/>`;
    if (f > 0)
      svg += `<text x="${S.settings.lang === "ar" ? VW : 0}" y="${y - 3}" font-size="8.5" fill="var(--muted)" text-anchor="${S.settings.lang === "ar" ? "end" : "start"}" style="direction:ltr">${money(mx * f)}</text>`;
  });
  stats.forEach((x, i) => {
    const cx = pl + gw * i + gw / 2;
    svg += bar(cx - bw - gap / 2, x.rev, "var(--c1)") + bar(cx + gap / 2, x.cost, "var(--c2)");
    svg += `<text x="${cx}" y="${VH - 8}" font-size="9" fill="var(--muted)" text-anchor="middle">${mLabel(x.m)}</text><rect data-i="${i}" x="${pl + gw * i}" y="0" width="${gw}" height="${VH}" fill="transparent" style="cursor:pointer"/>`;
  });
  svg += "</svg>";

  const chartCard = `<div class="card"><div class="sub-hdr" style="margin-bottom:4px"><b>${t("revenue")} / ${t("costs")}</b><button class="link" id="tblTg">${UI.rTable ? t("showChart") : t("showTable")}</button></div>
    <div class="legend"><span><i style="background:var(--c1)"></i>${t("revenue")}</span><span><i style="background:var(--c2)"></i>${t("costs")}</span></div>
    ${
      UI.rTable
        ? `<table class="tbl"><tr><th>${t("month")}</th><th class="n">${t("revenue")}</th><th class="n">${t("costs")}</th><th class="n">${t("net")}</th></tr>${stats.map((x) => `<tr><td>${mLabel(x.m, true)}</td><td class="n">${money(x.rev)}</td><td class="n">${money(x.cost)}</td><td class="n">${profit(x.net)}</td></tr>`).join("")}</table>`
        : `<div class="chart" id="rChart" style="direction:ltr">${svg}<div class="tip" id="rTip"></div></div>`
    }</div>`;
  // by service
  const inP = (x) => months.includes(x.date.slice(0, 7));
  const bySvc = {};
  let prodSales = 0;
  S.tx
    .filter((x) => inP(x) && x.type === "in")
    .forEach((x) => {
      if (x.category === "sub") {
        const sid = x.serviceId || (S.subs.find((s) => s.id === x.ref) || {}).serviceId;
        if (sid) bySvc[sid] = (bySvc[sid] || 0) + x.amount;
      } else if (x.category === "sale") prodSales += x.amount;
    });
  const svcRows = [
    ...Object.entries(bySvc).map(([k, v]) => ({ n: svc(k).name, c: svc(k).color, v })),
    ...(prodSales ? [{ n: t("productSales"), c: "var(--c3)", v: prodSales }] : []),
  ].sort((a, b) => b.v - a.v);
  const smx = Math.max(1, ...svcRows.map((r) => r.v));
  const svcCard = svcRows.length
    ? `<div class="card"><b>${t("revByService")}</b>${svcRows.map((r) => `<div class="hbar"><div class="top"><span>${esc(r.n)}</span><span>${money(r.v)}</span></div><div class="tr"><i style="width:${(r.v / smx) * 100}%;background:${r.c}"></i></div></div>`).join("")}</div>`
    : "";
  // top customers
  const byC = {};
  S.tx
    .filter((x) => inP(x) && x.category === "sub" && x.type === "in")
    .forEach((x) => {
      const sb_ = S.subs.find((s) => s.id === x.ref);
      if (sb_) byC[sb_.customerId] = (byC[sb_.customerId] || 0) + x.amount;
    });
  const cRows = Object.entries(byC)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const cmx = Math.max(1, ...cRows.map((r) => r[1]));
  const custCard = cRows.length
    ? `<div class="card"><b>${t("topCustomers")}</b>${cRows.map(([id, v], i) => `<div class="hbar"><div class="top"><span>${i + 1}. ${esc(cust(id).name)}</span><span>${money(v)}</span></div><div class="tr"><i style="width:${(v / cmx) * 100}%;background:var(--c1)"></i></div></div>`).join("")}</div>`
    : "";
  // account profit
  const accs = S.accounts.filter((a) => daysLeft(a.end) >= -31);
  const accCard = accs.length
    ? `<div class="card"><b>${t("accProfit")}</b><table class="tbl" style="margin-top:6px"><tr><th>${t("account")}</th><th class="n">${t("cost")}</th><th class="n">${t("revenue")}</th><th class="n">${t("profit")}</th></tr>${accs
        .map((a) => {
          const u = accUsage(a);
          return `<tr><td>${esc(svc(a.serviceId).name)} · ${esc(a.label)}</td><td class="n">${money(a.cost)}</td><td class="n">${money(u.rev)}</td><td class="n" >${profit(u.profit)}</td></tr>`;
        })
        .join("")}</table></div>`
    : "";
  const empty_ =
    !tot.rev && !tot.cost ? `<div class="empty">${I("report")}<div>${t("noReport")}</div></div>` : "";
  UI._rStats = stats;
  return chips + kpi + (empty_ || chartCard) + svcCard + custCard + accCard;
}
function bindReports() {
  document.querySelectorAll("[data-rp]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.rp = b.dataset.rp;
        render();
      }),
  );
  const tg = document.getElementById("tblTg");
  if (tg)
    tg.onclick = () => {
      UI.rTable = !UI.rTable;
      render();
    };
  const ch = document.getElementById("rChart"),
    tip = document.getElementById("rTip");
  if (!ch) return;
  const show = (r) => {
    const i = +r.dataset.i;
    const x = UI._rStats[i];
    tip.innerHTML = `<div>${mLabel(x.m, true)}</div><div><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c1)"></i> ${t("revenue")}: ${money(x.rev)}</div><div><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c2)"></i> ${t("costs")}: ${money(x.cost)}</div><div>${t("net")}: ${profit(x.net)}</div>`;
    const cr = ch.getBoundingClientRect(),
      rr = r.getBoundingClientRect();
    tip.classList.add("on");
    let left = rr.left - cr.left + rr.width / 2 - tip.offsetWidth / 2;
    left = Math.max(0, Math.min(cr.width - tip.offsetWidth, left));
    tip.style.left = left + "px";
    tip.style.top = "-6px";
    ch.querySelectorAll("rect[data-i]").forEach((q) =>
      q.setAttribute("fill", q === r ? "var(--grid)" : "transparent"),
    );
  };
  ch.querySelectorAll("rect[data-i]").forEach((r) => {
    r.addEventListener("mouseenter", () => show(r));
    r.addEventListener("click", () => show(r));
  });
  ch.addEventListener("mouseleave", () => {
    tip.classList.remove("on");
    ch.querySelectorAll("rect[data-i]").forEach((q) => q.setAttribute("fill", "transparent"));
  });
}

/* ============ NAV HELPERS ============ */
const debtorCount = () => S.customers.filter((c) => S.subs.some((s) => s.customerId === c.id && dueOf(s) > 0)).length;
// Tap a number on the home / wallet screen to open the matching list
function goNav(k) {
  UI.q = "";
  if (k === "wallet") {
    UI.tab = "wallet";
    UI.wSeg = "w";
  } else if (k === "cust" || k === "debt") {
    UI.tab = "customers";
    UI.custDebt = k === "debt";
  } else {
    UI.tab = "subs";
    UI.subSeg = "subs";
    UI.svcFilter = "all";
    UI.statusFilter = k;
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  render(true);
}
const EXTRA = ["messages", "services", "products"];
function go(tab) {
  if (!EXTRA.includes(UI.tab)) UI.prevTab = UI.tab;
  UI.tab = tab;
  UI.q = "";
  window.scrollTo({ top: 0, behavior: "instant" });
  render(true);
}
function goBack() {
  UI.tab = UI.prevTab || "home";
  window.scrollTo({ top: 0, behavior: "instant" });
  render(true);
}
function openMenu() {
  const tiles = [
    ["box", "products", t("m_products"), "linear-gradient(135deg,#14b8a6,#22c55e)"],
    ["msg", "messages", t("m_msgs"), "linear-gradient(135deg,#25d366,#0ea5e9)"],
    ["layers", "services", t("m_svcs", { n: S.services.length }), "linear-gradient(135deg,#7c5cff,#4cc9f0)"],
    ["report", "reports", t("m_reports"), "linear-gradient(135deg,#ff9f5a,#ff5c8a)"],
    ["note", "notes", t("m_notes"), "linear-gradient(135deg,#f59e0b,#f97316)"],
    ["gear", "settings", t("m_settings"), "linear-gradient(135deg,#64748b,#334155)"],
    ["share", "sync", t("m_sync"), "linear-gradient(135deg,#0ea5e9,#6366f1)"],
    ["up", "backup", t("m_backup"), "linear-gradient(135deg,#14b8a6,#0f766e)"],
    ["trash", "clean", t("m_clean"), "linear-gradient(135deg,#f97316,#dc2626)"],
    ...(S.security.enabled ? [["lock", "lock", t("m_lock"), "linear-gradient(135deg,#ef4444,#b91c1c)"]] : []),
  ];
  const lbl = (k) =>
    ({ backup: t("backup"), lock: t("lockNow"), clean: t("cleanShort"), notes: t("notes"), sync: t("sync") })[
      k
    ] || t(k);
  openPage(
    t("menu"),
    `<div class="menu-grid">${tiles.map(([ic, k, sub, bg]) => `<button class="tile" data-m="${k}"><span class="ib" style="background:${bg}">${I(ic)}</span><span>${lbl(k)}<small>${esc(sub)}</small></span></button>`).join("")}</div><div style="text-align:center;color:var(--muted);font-size:12px;font-weight:700;margin-top:22px">Raseed · ${esc(S.settings.bizName || t("company"))}</div>`,
    null,
  );
  document
    .getElementById("pgBody")
    .querySelectorAll("[data-m]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const k = b.dataset.m;
          closePage();
          if (k === "messages" || k === "services" || k === "products") go(k);
          else if (k === "reports") {
            UI.wSeg = "r";
            go("wallet");
          } else if (k === "notes") go("notes");
          else if (k === "settings") openSettings();
          else if (k === "backup") exportData();
          else if (k === "lock") {
            locked = false;
            showLock();
          } else if (k === "sync") setTimeout(openSync, 250);
          else if (k === "clean") setTimeout(() => openCleanup(), 250);
        }),
    );
}

/* ============ CLEANUP ============ */
function cleanPlan(o) {
  const cut = addMonths(today(), -o.months);
  const subs = o.subs ? S.subs.filter((s) => s.end < cut && dueOf(s) <= 0) : [];
  const subIds = new Set(subs.map((s) => s.id));
  const keptSubIds = new Set(S.subs.filter((s) => !subIds.has(s.id)).map((s) => s.id));
  const tx = o.tx
    ? S.tx.filter((x) => x.date < cut && x.category !== "carry" && !(x.ref && keptSubIds.has(x.ref)))
    : [];
  const keptSubsAfter = S.subs.filter((s) => !subIds.has(s.id));
  const acc = o.acc
    ? S.accounts.filter((a) => a.end && a.end < cut && !keptSubsAfter.some((s) => s.accountId === a.id))
    : [];
  const notes = o.notes ? S.notes.filter((n) => !n.pinned && (n.updated || 0) < parse(cut).getTime()) : [];
  const cust = o.cust ? S.customers.filter((c) => !keptSubsAfter.some((s) => s.customerId === c.id)) : [];
  return {
    cut,
    subs,
    tx,
    acc,
    notes,
    cust,
    total: subs.length + tx.length + acc.length + notes.length + cust.length,
  };
}
function openCleanup() {
  UI.cl = UI.cl || { months: 6, subs: 1, tx: 1, acc: 1, notes: 1, cust: 0 };
  const o = UI.cl;
  const pl = cleanPlan(o);
  let size = "";
  try {
    const b = new Blob([JSON.stringify(S)]).size;
    size = b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.ceil(b / 1024) + " KB";
  } catch (e) {}
  const hasUndo = (() => {
    try {
      return !!localStorage.getItem("raseed_preclean");
    } catch (e) {
      return false;
    }
  })();
  const tg = (k, l, n) =>
    `<button class="tog" data-cl="${k}" style="width:100%;margin-bottom:8px"><span>${l}${o[k] ? ` <span class="chip ${n ? "c-warn" : "c-mut"}" style="margin-inline-start:6px">${n}</span>` : ""}</span><span class="sw ${o[k] ? "on" : ""}"></span></button>`;
  openSheet(`<h2>${I("trash", "width=22 height=22")} ${t("cleanup")}</h2><div class="note">${t("cleanIntro")}${size ? `<div style="margin-top:6px">📦 ${t("dataSize", { v: '<bdi dir="ltr">' + size + "</bdi>" })} · <bdi>${S.subs.length + S.tx.length + S.customers.length + S.notes.length}</bdi> ${t("items")}</div>` : ""}</div>
   <label style="display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:6px">${t("olderThan")}</label>
   <div class="seg">${[
     [3, "mo3"],
     [6, "mo6"],
     [12, "mo12"],
     [24, "mo24"],
   ]
     .map(([m, k]) => `<button data-mo="${m}" class="${o.months === m ? "on" : ""}">${t(k)}</button>`)
     .join("")}</div>
   <div class="hint">📅 ${fmtDate(pl.cut)}</div>
   ${tg("subs", t("cl_subs"), pl.subs.length)}${tg("tx", t("cl_tx"), pl.tx.length)}${tg("acc", t("cl_acc"), pl.acc.length)}${tg("notes", t("cl_notes"), pl.notes.length)}${tg("cust", t("cl_cust"), pl.cust.length)}
   <div class="hint" style="margin-top:4px">🛡️ ${t("cl_keep")}</div>
   ${
     pl.total
       ? `<div class="note" style="color:var(--text)">⚠️ ${t("cl_preview")}: <b>${pl.total}</b> ${t("items")}.<br>${pl.tx.length ? t("cl_reports") + "<br>" : ""}${t("cl_partner")}</div>
     <button class="btn ghost" id="clBk">${I("up")} ${t("cl_backupFirst")}</button><button class="btn danger" id="clGo">${I("trash")} ${t("cl_do")} (${pl.total})</button>`
       : `<div class="empty" style="padding:16px">${t("cl_none")}</div>`
   }
   ${hasUndo ? `<button class="btn ghost" id="clUndo" style="margin-top:8px">${I("renew")} ${t("cl_undo")}</button>` : ""}`);
  sb.querySelectorAll("[data-mo]").forEach(
    (b) =>
      (b.onclick = () => {
        o.months = +b.dataset.mo;
        openCleanup();
      }),
  );
  sb.querySelectorAll("[data-cl]").forEach(
    (b) =>
      (b.onclick = () => {
        o[b.dataset.cl] = o[b.dataset.cl] ? 0 : 1;
        openCleanup();
      }),
  );
  const bk = document.getElementById("clBk");
  if (bk) bk.onclick = () => exportData();
  const go = document.getElementById("clGo");
  if (go)
    go.onclick = () =>
      confirmBox(`${t("cl_do")} — ${pl.total} ${t("items")}?`, () => {
        try {
          localStorage.setItem("raseed_preclean", JSON.stringify(S));
        } catch (e) {}
        const before = balance();
        const rm = (x) => new Set(x.map((r) => r.id));
        const sI = rm(pl.subs),
          tI = rm(pl.tx),
          aI = rm(pl.acc),
          nI = rm(pl.notes),
          cI = rm(pl.cust);
        const net = pl.tx.reduce((a, x) => a + cashOf(x), 0);
        S.subs = S.subs.filter((r) => !sI.has(r.id));
        S.tx = S.tx.filter((r) => !tI.has(r.id));
        S.accounts = S.accounts.filter((r) => !aI.has(r.id));
        S.notes = S.notes.filter((r) => !nI.has(r.id));
        S.customers = S.customers.filter((r) => !cI.has(r.id));
        if (Math.abs(net) > 0.0001) {
          const d = new Date(parse(pl.cut));
          d.setDate(d.getDate() - 1);
          addTx(
            net >= 0 ? "in" : "out",
            Math.abs(Math.round(net * 100) / 100),
            "carry",
            t("carryNote", { d: fmtDate(ymd(d)) }),
            ymd(d),
          );
        }
        for (const k in S.sent) if (S.sent[k] < pl.cut) delete S.sent[k];
        save();
        render(true);
        toast(t("cl_done"));
        console.log("balance", before, balance());
      });
  const un = document.getElementById("clUndo");
  if (un)
    un.onclick = () =>
      confirmBox(t("cl_undo") + "?", () => {
        try {
          S = JSON.parse(localStorage.getItem("raseed_preclean"));
          migrate();
          snapshot();
          localStorage.removeItem("raseed_preclean");
          save();
          applyChrome();
          render();
          toast(t("undone"));
        } catch (e) {
          toast("✗");
        }
      });
}

/* ============ SHARE & MERGE ============ */
function openSync() {
  const has = (() => {
    try {
      return !!localStorage.getItem("raseed_premerge");
    } catch (e) {
      return false;
    }
  })();
  openSheet(`<h2>${I("share", "width=22 height=22")} ${t("sync")}</h2><div class="note">${t("syncIntro")}</div>
   <div class="card" style="box-shadow:none"><div class="kv"><span>1</span><b style="flex:1;margin-inline-start:10px;font-weight:600">${t("syncS1")}</b></div><div class="kv"><span>2</span><b style="flex:1;margin-inline-start:10px;font-weight:600">${t("syncS2")}</b></div><div class="kv"><span>3</span><b style="flex:1;margin-inline-start:10px;font-weight:600">${t("syncS3")}</b></div></div>
   <div class="f"><label>${t("userName")}</label><input id="unIn" value="${esc(S.settings.userName || "")}" placeholder="${S.settings.lang === "ar" ? "مثلاً: بلال" : "e.g. Bilal"}"></div>
   <button class="btn" id="sendMine">${I("up")} ${t("sendMine")}</button>
   <button class="btn ghost" id="mergeF">${I("down")} ${t("mergeFile")}</button>
   ${has ? `<button class="btn danger" id="undoM">${I("renew")} ${t("undoMerge")}</button>` : ""}
   <div class="hint" style="margin-top:12px">ℹ️ ${t("mergeNote")}</div>`);
  const un = document.getElementById("unIn");
  un.onchange = () => {
    S.settings.userName = un.value.trim();
    save();
  };
  document.getElementById("sendMine").onclick = () => {
    S.settings.userName = un.value.trim();
    save();
    exportData(true);
  };
  document.getElementById("mergeF").onclick = () => {
    UI.importMode = "merge";
    document.getElementById("fileIn").click();
  };
  const u = document.getElementById("undoM");
  if (u)
    u.onclick = () =>
      confirmBox(t("undoMerge") + "?", () => {
        try {
          const d = JSON.parse(localStorage.getItem("raseed_premerge"));
          S = d;
          migrate();
          snapshot();
          localStorage.removeItem("raseed_premerge");
          save();
          applyChrome();
          render();
          toast(t("undone"));
        } catch (e) {
          toast("✗");
        }
      });
}
const normPhone = (p) => {
  let d = String(p || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("961")) d = d.slice(3);
  return d.replace(/^0+/, "");
};
function mergeInto(T, inc) {
  const st = {};
  const del = { ...(T.deleted || {}) };
  for (const id in inc.deleted || {}) del[id] = Math.max(del[id] || 0, inc.deleted[id]);
  for (const c of COLLS) {
    const a = { add: 0, upd: 0, del: 0 };
    const map = new Map((T[c] || []).map((r) => [r.id, r]));
    for (const r of inc[c] || []) {
      if (!r || !r.id) continue;
      if (del[r.id] && del[r.id] >= (r.u || 0)) continue;
      const ex = map.get(r.id);
      if (!ex) {
        map.set(r.id, r);
        a.add++;
      } else if ((r.u || 0) > (ex.u || 0) && sig(r) !== sig(ex)) {
        map.set(r.id, r);
        a.upd++;
      }
    }
    for (const [id, r] of map)
      if (del[id] && del[id] >= (r.u || 0)) {
        map.delete(id);
        a.del++;
      }
    T[c] = [...map.values()];
    st[c] = a;
  }
  T.deleted = del;
  const now = Date.now();
  // same service name -> one service
  const byName = {};
  for (const x of [...T.services]) {
    const k = x.name.trim().toLowerCase();
    if (byName[k] && byName[k] !== x.id) {
      const keep = byName[k];
      for (const r of [...T.subs, ...T.accounts, ...T.tx])
        if (r.serviceId === x.id) {
          r.serviceId = keep;
          r.u = now;
        }
      T.services = T.services.filter((y) => y.id !== x.id);
      del[x.id] = now;
      st.services.add = Math.max(0, st.services.add - 1);
    } else byName[k] = x.id;
  }
  // same phone -> one customer
  const byPh = {};
  for (const x of [...T.customers]) {
    const k = normPhone(x.phone);
    if (k.length < 6) continue;
    if (byPh[k] && byPh[k] !== x.id) {
      const keep = byPh[k];
      for (const r of T.subs)
        if (r.customerId === x.id) {
          r.customerId = keep;
          r.u = now;
        }
      T.customers = T.customers.filter((y) => y.id !== x.id);
      del[x.id] = now;
      st.customers.add = Math.max(0, st.customers.add - 1);
    } else byPh[k] = x.id;
  }
  return st;
}
function mergePreview(inc) {
  let st;
  try {
    const clone = JSON.parse(JSON.stringify(S));
    st = mergeInto(clone, inc);
  } catch (e) {
    toast(t("badFile"));
    return;
  }
  const rows = COLLS.filter((c) => st[c].add || st[c].upd || st[c].del);
  if (!rows.length) {
    toast(t("nothingNew"));
    return;
  }
  openSheet(`<h2>${I("share", "width=22 height=22")} ${t("mergePreview")}</h2>${inc.from ? `<div class="note">👤 ${esc(t("mergeFrom", { n: inc.from }))}</div>` : ""}
   <table class="tbl"><tr><th></th><th class="n">${t("willAdd")}</th><th class="n">${t("willUpd")}</th><th class="n">${t("willDel")}</th></tr>${rows.map((c) => `<tr><td>${t("c_" + c)}</td><td class="n" style="color:var(--ok)">${st[c].add ? "+" + st[c].add : "—"}</td><td class="n">${st[c].upd || "—"}</td><td class="n" style="color:var(--bad)">${st[c].del || "—"}</td></tr>`).join("")}</table>
   <div class="hint" style="margin-top:12px">ℹ️ ${t("mergeNote")}</div><button class="btn" id="doMerge">${I("check")} ${t("mergeNow")}</button>`);
  document.getElementById("doMerge").onclick = () => {
    try {
      localStorage.setItem("raseed_premerge", JSON.stringify(S));
    } catch (e) {}
    track();
    mergeInto(S, inc);
    snapshot();
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
    scheduleNotifs();
    closeSheet();
    render(true);
    toast(t("merged"));
  };
}

/* ============ MESSAGES PAGE ============ */
const VARS = ["name", "service", "date", "price", "due", "business"];
function varsHelp(open) {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  const ex = {
    name: t("sampleName"),
    service: "Netflix",
    date: fmtDate(ymd(d)),
    price: money(5),
    due: money(2),
    business: S.settings.bizName || "Digital TopUP",
  };
  return `<details class="help" ${open ? "open" : ""}><summary>💡 ${t("varsTitle")}</summary><div class="hint" style="margin:10px 0 6px">${t("varsIntro")}</div><table class="vars">${VARS.map((v) => `<tr><td><code>{${v}}</code></td><td>${t("v_" + v)}</td><td>${t("ex")}: ${esc(ex[v])}</td></tr>`).join("")}</table><div class="hint" style="margin:8px 0 0">ℹ️ ${t("varsNote")}</div></details>`;
}
function viewMessages() {
  return (
    varsHelp(false) +
    S.templates
      .map(
        (
          tp,
        ) => `<div class="tpl" data-tp="${tp.id}"><div class="hd"><div class="em">${TPL_EM[tp.cat] || "💬"}</div><div style="flex:1;min-width:0"><div style="font-weight:800">${esc(tplName(tp))}</div><span class="chip c-mut" style="margin-top:3px">${t("tc_" + tp.cat)}</span></div></div>
    <div class="pv">${esc(fillSample(tplText(tp)))}</div>
    <div class="mini-acts"><button data-ta="send" class="wa">${I("wa")} ${t("sendTo")}</button><button data-ta="edit">${I("edit")} ${t("edit")}</button></div></div>`,
      )
      .join("") +
    `<button class="btn ghost" id="addTpl" style="border-style:dashed;color:var(--primary)">${I("plus")} ${t("newTpl")}</button>`
  );
}
function bindMessages() {
  document.querySelectorAll("[data-tp]").forEach((el) => {
    const tp = tplById(el.dataset.tp);
    el.querySelectorAll("[data-ta]").forEach(
      (b) =>
        (b.onclick = () => {
          if (b.dataset.ta === "send") openSend(tp.id);
          else tplForm(tp);
        }),
    );
  });
  document.getElementById("addTpl").onclick = () => tplForm();
}
function tplForm(tp) {
  const isNew = !tp;
  tp = tp || { cat: "other" };
  const builtin = !isNew && ["rem", "debt", "out", "offer", "thanks"].includes(tp.id);
  openForm({
    title: isNew ? t("newTpl") : t("editTpl"),
    fields: [
      { k: "name", label: t("tplName"), req: true, half: true },
      {
        k: "cat",
        label: t("tplCat"),
        type: "select",
        half: true,
        options: Object.keys(TPL_EM).map((k) => ({ v: k, l: TPL_EM[k] + " " + t("tc_" + k) })),
      },
      { k: "text", label: t("tplText"), type: "textarea", req: true },
    ],
    data: { name: isNew ? "" : tplName(tp), cat: tp.cat, text: isNew ? "" : tplText(tp) },
    onChange: (frm, k) => {
      const ta = frm.querySelector("[name=text]");
      if (k === "__init") {
        ta.style.minHeight = "150px";
        ta.closest(".f").insertAdjacentHTML(
          "afterend",
          `<div class="hint">${t("insertVar")}</div><div class="var-chips">${VARS.map((v) => `<button type="button" data-ins="{${v}}" title="${t("v_" + v)}">{${v}}</button>`).join("")}</div><div class="f"><label>👁️ ${t("preview")}</label><div class="tpl" style="margin:0;padding:8px"><div class="pv" id="tplPv" style="margin:0"></div></div></div>${varsHelp(false)}${builtin ? `<button type="button" class="btn ghost" id="tplRestore">${I("renew")} ${t("restore")}</button>` : ""}`,
        );
        frm.querySelectorAll("[data-ins]").forEach(
          (b) =>
            (b.onclick = () => {
              const st = ta.selectionStart ?? ta.value.length,
                en = ta.selectionEnd ?? st;
              ta.value = ta.value.slice(0, st) + b.dataset.ins + ta.value.slice(en);
              ta.focus();
              ta.setSelectionRange(st + b.dataset.ins.length, st + b.dataset.ins.length);
              upd();
            }),
        );
        const upd = () => {
          document.getElementById("tplPv").textContent = fillSample(ta.value);
        };
        ta.addEventListener("input", upd);
        upd();
        const rs = document.getElementById("tplRestore");
        if (rs)
          rs.onclick = () => {
            delete tp.text;
            delete tp.name;
            ta.value = tplText(tp);
            frm.querySelector("[name=name]").value = tplName(tp);
            upd();
          };
      }
    },
    onSubmit: (v) => {
      const o = { name: v.name.trim(), cat: v.cat, text: v.text };
      if (isNew) S.templates.push({ id: uid(), ...o });
      else {
        if (builtin && o.name === t("tn_" + tp.id)) delete o.name;
        if (builtin && o.text === tplText({ id: tp.id })) delete o.text;
        delete tp.name;
        delete tp.text;
        Object.assign(tp, o);
      }
    },
    onDelete:
      isNew || builtin
        ? null
        : () => {
            S.templates = S.templates.filter((x) => x.id !== tp.id);
          },
  });
}
function pickTpl(s) {
  const c = cust(s.customerId);
  const rec = dueOf(s) > 0 && status(s.end) === "active" ? "debt" : "rem";
  const list = [...S.templates].sort((a, b) => (b.id === rec) - (a.id === rec));
  openSheet(
    `<h2>${I("wa", "width=22 height=22")} ${t("chooseMsg")} — ${esc(c.name)}</h2>${list.map((tp) => `<a class="tpl" style="display:block;text-decoration:none;color:inherit"${WA_T} href="${waLink(c.phone, fillTpl(tplText(tp), s))}"><div class="hd"><div class="em">${TPL_EM[tp.cat] || "💬"}</div><div style="flex:1;font-weight:800">${esc(tplName(tp))}</div>${tp.id === rec ? '<span class="chip c-ok">★</span>' : ""}</div><div class="pv">${esc(fillTpl(tplText(tp), s))}</div></a>`).join("")}<button class="btn ghost" id="toMsgs">${I("msg")} ${t("manageMsgs")}</button>`,
  );
  document.getElementById("toMsgs").onclick = () => {
    closeSheet();
    go("messages");
  };
}
function openSend(tplId, mode) {
  const tp = tplById(tplId) || S.templates[0];
  mode = mode || { rem: "in7", debt: "debt" }[tp.cat] || "all";
  let rows = [];
  const per = ["in3", "in7", "exp", "debt"];
  if (mode.startsWith("acc:")) {
    const aid = mode.slice(4);
    const a = acc(aid);
    rows = S.subs
      .filter((s) => s.accountId === aid && status(s.end) !== "expired")
      .sort((x, y) => x.end.localeCompare(y.end))
      .map((s) => ({
        c: cust(s.customerId),
        s,
        key: s.id,
        info: `${a ? a.label : ""}${s.target ? " · " + s.target : ""} · ${whenTxt(s.end)}`,
      }));
  } else if (per.includes(mode)) {
    let l;
    if (mode === "in3") l = S.subs.filter((s) => daysLeft(s.end) >= 0 && daysLeft(s.end) <= 3);
    else if (mode === "in7") l = S.subs.filter((s) => daysLeft(s.end) >= 0 && daysLeft(s.end) <= 7);
    else if (mode === "exp") l = S.subs.filter((s) => daysLeft(s.end) < 0 && daysLeft(s.end) >= -30);
    else l = S.subs.filter((s) => dueOf(s) > 0);
    rows = l
      .sort((a, b) => a.end.localeCompare(b.end))
      .map((s) => ({
        c: cust(s.customerId),
        s,
        key: s.id,
        info: `${svc(s.serviceId).name} · ${mode === "debt" ? money(dueOf(s)) : whenTxt(s.end)}`,
      }));
  } else {
    const sid = mode.startsWith("svc:") ? mode.slice(4) : null;
    rows = S.customers
      .map((c) => {
        const subs = S.subs.filter((s) => s.customerId === c.id && (!sid || s.serviceId === sid));
        const act = subs
          .filter((s) => status(s.end) !== "expired")
          .sort((a, b) => a.end.localeCompare(b.end));
        const s = act[0] || (sid ? null : [...subs].sort((a, b) => b.end.localeCompare(a.end))[0]);
        if (sid && !act.length) return null;
        return {
          c,
          s: s || null,
          key: c.id,
          info: s ? `${svc(s.serviceId).name} · ${whenTxt(s.end)}` : t("inactive"),
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.c.name.localeCompare(b.c.name));
  }
  const chips = [
    ...(mode.startsWith("acc:") && acc(mode.slice(4)) ? [[mode, "👥 " + acc(mode.slice(4)).label]] : []),
    ["all", t("allCust")],
    ...S.services.map((x) => ["svc:" + x.id, x.name]),
    ["in3", t("in3")],
    ["in7", t("in7")],
    ["exp", t("expiredF")],
    ["debt", t("debtors")],
  ];
  openSheet(`<h2>${TPL_EM[tp.cat] || "💬"} ${esc(tplName(tp))}</h2>
   <div class="f"><label>${t("chooseMsg")}</label><select id="sdTpl">${S.templates.map((x) => `<option value="${x.id}" ${x.id === tp.id ? "selected" : ""}>${TPL_EM[x.cat] || "💬"} ${esc(tplName(x))}</option>`).join("")}</select></div>
   <label style="display:block;font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:6px">${t("recipients")} (${rows.length})</label>
   <div class="chips" style="margin:0 -18px 10px;padding:0 18px">${chips.map(([k, l]) => `<button data-sm="${k}" class="${mode === k ? "on" : ""}" style="${mode === k ? "background:var(--primary)" : ""}">${esc(l)}</button>`).join("")}</div>
   <div class="hint">${t("campHint")}</div>
   <div class="card" style="box-shadow:none;padding:4px 12px">${
     rows
       .map((r) => {
         const k = tp.id + ":" + r.key;
         const sent = S.sent[k] === today();
         const href = r.c.phone ? waLink(r.c.phone, fillTpl(tplText(tp), r.s, r.c)) : "";
         return `<div class="camp"><div class="av" style="background:${r.s ? svc(r.s.serviceId).color : "var(--muted)"};width:38px;height:38px;font-size:14px">${esc(initials(r.c.name))}</div><div class="mid"><div class="t">${esc(r.c.name)}</div><div class="st">${esc(r.info)}</div></div>
      ${!r.c.phone ? `<span class="chip c-mut">${t("noPhone")}</span>` : `<a data-sk="${esc(k)}"${WA_T} class="${sent ? "sent" : ""}" href="${href}">${sent ? t("sentToday") : I("wa", 'width=15 height=15 style="vertical-align:-3px"') + " " + t("send")}</a>`}</div>`;
       })
       .join("") || `<div class="empty">${t("noData")}</div>`
   }</div>
   ${rows.length ? `<button class="btn ghost" id="cpList">${I("copy")} ${t("copyList")}</button>` : ""}`);
  document.getElementById("sdTpl").onchange = (e) => openSend(e.target.value, mode);
  sb.querySelectorAll("[data-sm]").forEach((b) => (b.onclick = () => openSend(tp.id, b.dataset.sm)));
  sb.querySelectorAll("[data-sk]").forEach((a) =>
    a.addEventListener("click", () => {
      S.sent[a.dataset.sk] = today();
      save();
      setTimeout(() => {
        a.className = "sent";
        a.textContent = t("sentToday");
      }, 300);
    }),
  );
  const cp = document.getElementById("cpList");
  if (cp)
    cp.onclick = async () => {
      const txt = rows.map((r) => `${r.c.name} — ${r.info}${r.c.phone ? " — " + r.c.phone : ""}`).join("\n");
      try {
        await navigator.clipboard.writeText(txt);
        toast(t("copied"));
      } catch (e) {
        toast("✗");
      }
    };
}

/* ============ SERVICES PAGE ============ */
function viewServices() {
  const m = today().slice(0, 7);
  return (
    S.services
      .map((x, i) => {
        const act = S.subs.filter((s) => s.serviceId === x.id && status(s.end) !== "expired");
        const accs = S.accounts.filter((a) => a.serviceId === x.id).length;
        const rev = S.tx
          .filter(
            (tx) =>
              tx.category === "sub" &&
              tx.type === "in" &&
              tx.date.slice(0, 7) === m &&
              (tx.serviceId || (S.subs.find((s) => s.id === tx.ref) || {}).serviceId) === x.id,
          )
          .reduce((a, tx) => a + tx.amount, 0);
        return `<div class="card" style="border-inline-start:4px solid ${x.color}"><div class="svc-pg"><div class="av" style="background:${x.color};width:50px;height:50px">${esc(initials(x.name))}</div>
      <div style="flex:1;min-width:0"><div style="font-weight:800;font-size:16px">${esc(x.name)} <span class="chip c-mut">${esc(x.unit || "—")}</span></div>
      <div class="nums"><span><b>${new Set(act.map((s) => s.customerId)).size}</b> ${t("activeCustN")}</span><span><b>${accs}</b> ${t("accountsN")}</span><span><b class="ltr">${money(rev)}</b> ${t("monthRevN")}</span></div></div>
      <div class="ord"><button data-up="${i}" ${i === 0 ? 'disabled style="opacity:.3"' : ""} aria-label="up">${I("chevU")}</button><button data-dn="${i}" ${i === S.services.length - 1 ? 'disabled style="opacity:.3"' : ""} aria-label="down">${I("chevD")}</button></div></div>
      <div class="mini-acts"><button data-se="${x.id}">${I("edit")} ${t("edit")}</button><button data-ss="${x.id}">${I("subs")} ${t("subs")}</button><button data-sa="${x.id}">${I("plus")} ${t("account")}</button></div></div>`;
      })
      .join("") +
    `<button class="btn ghost" data-addsvc style="border-style:dashed;color:var(--primary)">${I("plus")} ${t("addService")}</button>`
  );
}
function bindServices() {
  const mv = (i, d) => {
    const a = S.services;
    [a[i], a[i + d]] = [a[i + d], a[i]];
    save();
    render();
  };
  document.querySelectorAll("[data-up]").forEach((b) => (b.onclick = () => mv(+b.dataset.up, -1)));
  document.querySelectorAll("[data-dn]").forEach((b) => (b.onclick = () => mv(+b.dataset.dn, 1)));
  document
    .querySelectorAll("[data-se]")
    .forEach((b) => (b.onclick = () => svcForm(S.services.find((x) => x.id === b.dataset.se))));
  document.querySelectorAll("[data-ss]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.svcFilter = b.dataset.ss;
        UI.subSeg = "subs";
        UI.prevTab = "home";
        UI.tab = "subs";
        window.scrollTo(0, 0);
        render(true);
      }),
  );
  document.querySelectorAll("[data-sa]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.svcFilter = b.dataset.sa;
        accForm();
      }),
  );
}

/* ============ RENDER ============ */
const TABS = [
  ["home", "home"],
  ["subs", "subs"],
  ["customers", "users"],
  ["wallet", "wallet"],
  ["notes", "note"],
];
function applyChrome() {
  document.documentElement.lang = S.settings.lang;
  document.documentElement.dir = S.settings.lang === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = S.settings.theme;
  document.querySelector("meta[name=theme-color]").content =
    S.settings.theme === "light" ? "#f3f4fb" : "#0b0d17";
  {
    const C = Cap();
    if (C && C.StatusBar) {
      const lt = S.settings.theme === "light";
      try {
        C.StatusBar.setBackgroundColor({ color: lt ? "#f3f4fb" : "#0b0d17" }).catch(() => {});
        C.StatusBar.setStyle({ style: lt ? "LIGHT" : "DARK" }).catch(() => {});
      } catch (e) {}
    }
  }
  document.getElementById("setBtn").innerHTML = I("menu");
  document.getElementById("pgBack").innerHTML = I(S.settings.lang === "ar" ? "arrowR" : "arrowL");
  document.getElementById("backBtn").innerHTML = I(S.settings.lang === "ar" ? "arrowR" : "arrowL");
  document.getElementById("logoTop").innerHTML = LOGO;
  document.getElementById("toTop").innerHTML = I("arrowUp");
  document.getElementById("sheetX").innerHTML = I("x");
  document.getElementById("fab").innerHTML = I("plus");
  document.title = t("appName");
}
function render(anim) {
  document.getElementById("fab").classList.toggle("hidden", UI.tab === "home");
  const n = alerts().length;
  document.getElementById("bellBtn").innerHTML = I("bell") + (n ? `<span class="badge">${n}</span>` : "");
  document.getElementById("hello").textContent = UI.tab === "home" ? t("hello") : S.settings.bizName || t("appName");
  document.getElementById("title").textContent = UI.tab === "home" ? S.settings.bizName || t("appName") : t(UI.tab);
  document.getElementById("nav").innerHTML = TABS.map(
    ([k, ic]) =>
      `<button data-tab="${k}" class="${UI.tab === k ? "on" : ""}">${I(ic)}<span>${t("nav_" + k)}</span></button>`,
  ).join("");
  document.querySelectorAll("[data-tab]").forEach(
    (b) =>
      (b.onclick = () => {
        if (UI.tab !== b.dataset.tab) {
          UI.tab = b.dataset.tab;
          UI.q = "";
          UI.custDebt = false;
          if (UI.tab === "subs") UI.statusFilter = "all";
          window.scrollTo({ top: 0, behavior: "instant" });
          render(true);
        }
      }),
  );
  const v = document.getElementById("view");
  if (UI.tab === "home") {
    v.innerHTML = viewHome();
    bindHome();
  }
  if (UI.tab === "subs") {
    v.innerHTML = viewSubs();
    bindSubs();
  }
  if (UI.tab === "customers") {
    v.innerHTML = viewCustomers();
    bindCustomers();
  }
  if (UI.tab === "products") {
    v.innerHTML = viewProducts();
    bindProducts();
  }
  if (UI.tab === "wallet") {
    v.innerHTML = viewWallet();
    bindWallet();
  }
  if (UI.tab === "notes") {
    v.innerHTML = viewNotes();
    bindNotes();
  }
  if (UI.tab === "messages") {
    v.innerHTML = viewMessages();
    bindMessages();
  }
  if (UI.tab === "services") {
    v.innerHTML = viewServices();
    bindServices();
  }
  {
    const ex = EXTRA.includes(UI.tab);
    document.getElementById("backBtn").classList.toggle("hidden", !ex);
    document.getElementById("logoTop").classList.toggle("hidden", ex);
  }
  document.querySelectorAll("[data-addsvc]").forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        svcForm();
      }),
  );
  document.querySelectorAll("[data-nav]").forEach((b) => (b.onclick = () => goNav(b.dataset.nav)));
  document.querySelectorAll("[data-camp]").forEach((b) => (b.onclick = () => openCampaign()));
  document.querySelectorAll("[data-bk]").forEach((b) => (b.onclick = () => exportData()));
  document.querySelectorAll("[data-iosx]").forEach(
    (b) =>
      (b.onclick = () => {
        UI.hideIos = true;
        render();
      }),
  );
  if (anim) {
    v.classList.remove("anim");
    void v.offsetWidth;
    v.classList.add("anim");
    clearTimeout(render._a);
    render._a = setTimeout(() => v.classList.remove("anim"), 900);
  }
}
document.getElementById("fab").onclick = () => {
  const tb = UI.tab;
  if (tb === "customers") custForm();
  else if (tb === "products") prodForm();
  else if (tb === "wallet") txForm();
  else if (tb === "notes") noteForm();
  else if (tb === "messages") tplForm();
  else if (tb === "services") svcForm();
  else if (tb === "subs" && UI.subSeg === "accounts") accForm();
  else subForm();
};
document.getElementById("setBtn").onclick = openMenu;
document.getElementById("pgBack").onclick = closePage;
document.getElementById("backBtn").onclick = goBack;
document.getElementById("bellBtn").onclick = openAlerts;

/* Android back button */
(function () {
  const C = Cap();
  if (C && C.App)
    C.App.addListener("backButton", () => {
      if (sheet.classList.contains("on")) closeSheet();
      else if (pageOpen()) closePage();
      else if (!lockEl.classList.contains("hidden")) {
        if (locked) C.App.minimizeApp ? C.App.minimizeApp() : C.App.exitApp();
        else {
          hideLock();
          openSettings();
        }
      } else if (EXTRA.includes(UI.tab)) goBack();
      else if (UI.tab !== "home") {
        UI.tab = "home";
        render();
      } else C.App.exitApp();
    });
})();
/* native status bar */
(function () {
  const C = Cap();
  if (C && C.LocalNotifications) {
    C.LocalNotifications.checkPermissions()
      .then((p) => {
        if (p.display === "prompt") C.LocalNotifications.requestPermissions().then(doSchedule);
      })
      .catch(() => {});
  }
})();

(function () {
  if (Cap()) return;
  try {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost"))
      navigator.serviceWorker.register("sw.js").catch(() => {});
  } catch (e) {}
  try {
    navigator.storage && navigator.storage.persist && navigator.storage.persist();
  } catch (e) {}
})();
if (!S.meta.firstRun) {
  S.meta.firstRun = today();
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}
applyChrome();
render(true);
scheduleNotifs();
setTimeout(autoBackup, 2500);
if (S.security.enabled) showLock();
else setTimeout(webNotify, 1500);
/* scroll effects */
(function () {
  const top = document.getElementById("top"),
    tt = document.getElementById("toTop");
  let tk = false;
  window.addEventListener(
    "scroll",
    () => {
      if (tk) return;
      tk = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        top.classList.toggle("scrolled", y > 8);
        tt.classList.toggle("on", y > 600);
        tk = false;
      });
    },
    { passive: true },
  );
  tt.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
})();
