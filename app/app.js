// Friday Check — rendering, search, filters and sorting.
// One job: take the deal data and turn it into the page the shopper sees.
// Initial state can come from the URL (?q=airpods&sort=saving&cat=TVs&store=Amazon&min=40)
// so a filtered view is a shareable link; changing a control updates the URL.

import { CHECKED, CHECKED_LABEL, COMPARES, DEALS } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const mindiscEl = document.getElementById("mindisc");
const sortEl = document.getElementById("sort");

const VERDICT_CLASS = {
  "NEW LOW": "v-new-low",
  "STRONG": "v-strong",
  "ROUTINE": "v-routine",
  "CHECK THE LIST PRICE": "v-check",
};

function discountOf(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

function savingOf(deal) {
  return deal.was - deal.price;
}

function money(n) {
  const text = n % 1 === 0 ? String(n) : n.toFixed(2);
  return "$" + text;
}

function moneyPerMonth(deal) {
  return deal.category === "Streaming" ? money(deal.price) + "/mo" : money(deal.price);
}

function fillOptions(select, values, allLabel) {
  select.innerHTML = "";
  const all = document.createElement("option");
  all.value = "";
  all.textContent = allLabel;
  select.appendChild(all);
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    q: params.get("q") || "",
    category: params.get("cat") || "",
    store: params.get("store") || "",
    mindisc: Number(params.get("min") || 0),
    sort: params.get("sort") || "discount",
  };
}

function writeStateToUrl(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category) params.set("cat", state.category);
  if (state.store) params.set("store", state.store);
  if (state.mindisc) params.set("min", String(state.mindisc));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  window.history.replaceState(null, "", query ? "?" + query : window.location.pathname);
}

function sortDeals(deals, sort) {
  const sorted = [...deals];
  if (sort === "saving") sorted.sort((a, b) => savingOf(b) - savingOf(a));
  else if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  else sorted.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
  return sorted;
}

function filterDeals(state) {
  const query = state.q.trim().toLowerCase();
  return DEALS.filter((deal) => {
    if (query && !(deal.name + " " + deal.store + " " + deal.category).toLowerCase().includes(query)) return false;
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (state.mindisc && discountOf(deal) < state.mindisc) return false;
    return true;
  });
}

function dealCard(deal) {
  const card = document.createElement("article");
  card.className = "card";

  const top = document.createElement("div");
  top.className = "card-top";
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = deal.category;
  const off = document.createElement("span");
  off.className = "off-badge";
  off.textContent = "-" + discountOf(deal) + "%";
  top.append(chip, off);

  const title = document.createElement("h3");
  title.textContent = deal.name;
  const storeLine = document.createElement("p");
  storeLine.className = "store-line";
  storeLine.innerHTML = "";
  storeLine.append("at ", Object.assign(document.createElement("b"), { textContent: deal.store }));

  const priceRow = document.createElement("div");
  priceRow.className = "price-row";
  const sale = document.createElement("span");
  sale.className = "sale";
  sale.textContent = moneyPerMonth(deal);
  const was = document.createElement("span");
  was.className = "was";
  was.textContent = moneyPerMonth({ ...deal, price: deal.was });
  const save = document.createElement("span");
  save.className = "save";
  save.textContent = "Save " + money(savingOf(deal));
  priceRow.append(sale, was, save);

  const badge = document.createElement("span");
  badge.className = "badge " + (VERDICT_CLASS[deal.verdict] || "v-routine");
  badge.textContent = deal.verdict;

  const evidence = document.createElement("p");
  evidence.className = "evidence";
  evidence.textContent = deal.evidence;

  const checked = document.createElement("p");
  checked.className = "checked";
  checked.textContent = "Checked " + CHECKED_LABEL + " · Source: " + deal.source;

  const link = document.createElement("a");
  link.className = "store-link";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Check at " + deal.store + " \u2197";

  card.append(top, title, storeLine, priceRow, badge, evidence, checked, link);
  return card;
}

function renderCompare() {
  const wrap = document.getElementById("compare-grid");
  for (const compare of COMPARES) {
    const card = document.createElement("div");
    card.className = "compare-card";
    const title = document.createElement("h3");
    title.textContent = compare.name;
    card.appendChild(title);
    for (const row of compare.rows) {
      const line = document.createElement("div");
      line.className = "compare-row";
      const store = document.createElement("a");
      store.className = "store-name";
      store.href = row.url;
      store.target = "_blank";
      store.rel = "noopener";
      store.textContent = row.store;
      const price = document.createElement("span");
      price.className = "price";
      price.textContent = money(row.price);
      line.append(store, price);
      if (row.best) {
        const tag = document.createElement("span");
        tag.className = "best-tag";
        tag.textContent = "BEST PRICE";
        line.appendChild(tag);
      }
      card.appendChild(line);
    }
    const note = document.createElement("p");
    note.className = "compare-note";
    note.textContent = compare.note;
    card.appendChild(note);
    wrap.appendChild(card);
  }
}

function renderStats() {
  const totalSaving = DEALS.reduce((sum, deal) => sum + savingOf(deal), 0);
  const best = Math.max(...DEALS.map(discountOf));
  const stats = document.getElementById("masthead-stats");
  const items = [
    [String(DEALS.length), "verified deals"],
    [best + "%", "biggest discount"],
    ["$" + Math.round(totalSaving).toLocaleString("en-US"), "total savings"],
  ];
  for (const [value, label] of items) {
    const stat = document.createElement("div");
    stat.className = "stat";
    const b = document.createElement("b");
    b.textContent = value;
    const span = document.createElement("span");
    span.textContent = label;
    stat.append(b, span);
    stats.appendChild(stat);
  }
  document.getElementById("checked-date").textContent = CHECKED_LABEL;
}

function render() {
  const state = {
    q: searchEl.value,
    category: categoryEl.value,
    store: storeEl.value,
    mindisc: Number(mindiscEl.value),
    sort: sortEl.value,
  };
  writeStateToUrl(state);
  const shown = sortDeals(filterDeals(state), state.sort);
  grid.innerHTML = "";
  if (shown.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No deals match that search. Try a shorter word, or clear a filter.";
    grid.appendChild(empty);
  } else {
    for (const deal of shown) grid.appendChild(dealCard(deal));
  }
  countEl.innerHTML = "";
  const total = DEALS.length;
  countEl.append(
    "Showing ",
    Object.assign(document.createElement("b"), { textContent: String(shown.length) }),
    " of " + total + " deals · checked " + CHECKED_LABEL,
  );
}

function init() {
  const categories = [...new Set(DEALS.map((deal) => deal.category))].sort();
  const stores = [...new Set(DEALS.map((deal) => deal.store))].sort();
  fillOptions(categoryEl, categories, "All categories");
  fillOptions(storeEl, stores, "All stores");
  const state = readStateFromUrl();
  searchEl.value = state.q;
  categoryEl.value = state.category;
  storeEl.value = state.store;
  mindiscEl.value = String([0, 20, 30, 40, 50].includes(state.mindisc) ? state.mindisc : 0);
  sortEl.value = ["discount", "saving", "price-asc"].includes(state.sort) ? state.sort : "discount";
  for (const el of [searchEl, categoryEl, storeEl, mindiscEl, sortEl]) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  }
  renderCompare();
  renderStats();
  render();
}

init();
