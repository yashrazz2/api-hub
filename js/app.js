import { mountIcon, playOnce } from "./icons.js";
import {
  debounce,
  el,
  fetchJSON,
  initStaticIcons,
  initThemeToggle,
} from "./utils.js";

const gridEl = document.querySelector("#api-grid");
const countEl = document.querySelector("#results-count");
const searchInput = document.querySelector("#api-search");
const searchClearBtn = document.querySelector("#search-clear");
const categorySelect = document.querySelector("#category-filter");
const authSelect = document.querySelector("#auth-filter");
const corsCheckbox = document.querySelector("#cors-filter");
const resetBtn = document.querySelector("#reset-filters");
const themeBtn = document.querySelector("#theme-toggle");

const testerDialog = document.querySelector("#tester-dialog");
const testerTitle = document.querySelector("#tester-title");
const testerUrl = document.querySelector("#tester-url");
const testerStatus = document.querySelector("#tester-status");
const testerOutput = document.querySelector("#tester-output");
const testerClose = document.querySelector("#tester-close");
const testerRerun = document.querySelector("#tester-rerun");
const testerCopy = document.querySelector("#tester-copy");

initThemeToggle(themeBtn);
initStaticIcons();

let allApis = [];
let activeTestApi = null;
let testController = null;

let searchAnim = null;
if (searchClearBtn) {
  const slot = searchClearBtn.querySelector(".icon-slot");
  searchAnim = mountIcon(slot, "search-to-x");
  searchClearBtn.addEventListener("click", () => {
    if (!searchInput || !searchInput.value) return;
    searchInput.value = "";
    searchInput.focus();
    syncSearchIcon("");
    applyFilters();
  });
}

function syncSearchIcon(val) {
  if (!searchAnim) return;
  searchAnim.setDirection(val.trim().length > 0 ? 1 : -1);
  searchAnim.play();
}

function isSafeHttpUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

function buildFetchSnippet(api) {
  const target = isSafeHttpUrl(api.sampleEndpoint)
    ? api.sampleEndpoint
    : api.docsUrl;
  if (api.auth === "API Key") {
    return `const res = await fetch("${target}", {\n  headers: { "Authorization": "Bearer YOUR_API_KEY" }\n});\nconst data = await res.json();`;
  }
  return `const res = await fetch("${target}");\nconst data = await res.json();`;
}

function populateCategories(categories) {
  if (!categorySelect) return;
  for (const cat of categories) {
    const opt = el("option", "", `${cat.name} (${cat.count})`);
    opt.value = cat.id;
    categorySelect.append(opt);
  }
}

function syncUrlParams() {
  const params = new URLSearchParams();
  const q = searchInput ? searchInput.value.trim() : "";
  const cat = categorySelect ? categorySelect.value : "all";
  const auth = authSelect ? authSelect.value : "all";
  const cors = corsCheckbox ? corsCheckbox.checked : false;

  if (q) params.set("q", q);
  if (cat !== "all") params.set("category", cat);
  if (auth !== "all") params.set("auth", auth);
  if (cors) params.set("cors", "1");

  const next = params.toString()
    ? `?${params.toString()}`
    : window.location.pathname;
  window.history.replaceState(null, "", next);
}

function restoreUrlParams() {
  const params = new URLSearchParams(window.location.search);
  if (searchInput && params.get("q")) {
    searchInput.value = params.get("q");
    syncSearchIcon(searchInput.value);
  }
  if (categorySelect && params.get("category")) {
    categorySelect.value = params.get("category");
  }
  if (authSelect && params.get("auth")) {
    authSelect.value = params.get("auth");
  }
  if (corsCheckbox && params.get("cors") === "1") {
    corsCheckbox.checked = true;
  }
}

function renderCards(items) {
  if (!gridEl || !countEl) return;
  countEl.textContent = `Showing ${items.length} of ${allApis.length} APIs`;
  gridEl.replaceChildren();

  if (items.length === 0) {
    gridEl.append(
      el(
        "div",
        "status-box",
        "No APIs match your current filters. Try clearing one filter or searching another keyword.",
      ),
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const api of items) {
    const card = el("article", "api-card");

    const top = el("div");
    const head = el("div", "api-head");
    head.append(
      el("h2", "api-title", api.name),
      el("span", "api-cat", api.categoryName),
    );
    const desc = el("p", "api-desc", api.description);
    top.append(head, desc);

    const meta = el("div", "api-meta");
    const authBadge = el(
      "span",
      api.auth === "None" ? "badge badge-ok" : "badge",
      api.auth === "None" ? "No Key" : api.auth,
    );
    const corsBadge = el(
      "span",
      api.cors === "Yes"
        ? "badge badge-ok"
        : api.cors === "No"
          ? "badge badge-warn"
          : "badge",
      `CORS: ${api.cors}`,
    );
    const tierBadge = el("span", "badge", api.freeTier);
    meta.append(authBadge, corsBadge, tierBadge);

    const actions = el("div", "api-actions");

    if (isSafeHttpUrl(api.docsUrl)) {
      const docsLink = el("a", "btn btn-sm", "Docs ↗");
      docsLink.href = api.docsUrl;
      docsLink.target = "_blank";
      docsLink.rel = "noopener noreferrer";
      actions.append(docsLink);
    }

    const copyBtn = el("button", "btn btn-sm");
    copyBtn.type = "button";
    copyBtn.dataset.action = "copy";
    copyBtn.dataset.apiId = api.id;
    const copySlot = el("span", "icon-slot");
    mountIcon(copySlot, "copy");
    copyBtn.append(copySlot, el("span", "", "Copy fetch()"));
    actions.append(copyBtn);

    if (
      api.auth === "None" &&
      api.cors === "Yes" &&
      isSafeHttpUrl(api.sampleEndpoint)
    ) {
      const testBtn = el("button", "btn btn-sm btn-primary", "Test Live");
      testBtn.type = "button";
      testBtn.dataset.action = "test";
      testBtn.dataset.apiId = api.id;
      actions.append(testBtn);
    }

    card.append(top, meta, actions);
    fragment.append(card);
  }
  gridEl.append(fragment);
}

function applyFilters() {
  const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const cat = categorySelect ? categorySelect.value : "all";
  const auth = authSelect ? authSelect.value : "all";
  const corsOnly = corsCheckbox ? corsCheckbox.checked : false;

  const filtered = allApis.filter((api) => {
    if (cat !== "all" && api.category !== cat) return false;
    if (auth !== "all" && api.auth !== auth) return false;
    if (corsOnly && api.cors !== "Yes") return false;
    if (q) {
      const hay =
        `${api.name} ${api.description} ${api.categoryName} ${(api.tags || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  syncUrlParams();
  renderCards(filtered);
}

async function runLiveTest(api) {
  if (!api || !isSafeHttpUrl(api.sampleEndpoint) || !testerDialog) return;
  activeTestApi = api;

  if (testController) testController.abort();
  testController = new AbortController();
  const timer = setTimeout(() => testController.abort(), 10000);

  if (testerTitle) testerTitle.textContent = `Live Test — ${api.name}`;
  if (testerUrl) testerUrl.textContent = `GET ${api.sampleEndpoint}`;
  if (testerStatus) testerStatus.textContent = "Fetching...";
  if (testerOutput) testerOutput.textContent = "Waiting for response...";

  if (!testerDialog.open) testerDialog.showModal();

  const started = performance.now();
  try {
    const res = await fetch(api.sampleEndpoint, {
      signal: testController.signal,
    });
    const ms = Math.round(performance.now() - started);
    const text = await res.text();

    if (testerStatus) {
      testerStatus.textContent = `Status ${res.status} (${ms} ms)`;
    }
    try {
      const parsed = JSON.parse(text);
      if (testerOutput)
        testerOutput.textContent = JSON.stringify(parsed, null, 2);
    } catch {
      if (testerOutput) testerOutput.textContent = text;
    }
  } catch (err) {
    if (err.name === "AbortError") return;
    if (testerStatus) testerStatus.textContent = "Request failed";
    if (testerOutput) {
      testerOutput.textContent = `Could not reach endpoint (${err.message}). Some networks or browser privacy shields may block third-party requests.`;
    }
  } finally {
    clearTimeout(timer);
  }
}

if (gridEl) {
  gridEl.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const api = allApis.find((item) => item.id === btn.dataset.apiId);
    if (!api) return;

    if (btn.dataset.action === "copy") {
      try {
        await navigator.clipboard.writeText(buildFetchSnippet(api));
        const slot = btn.querySelector(".icon-slot");
        const label = btn.querySelector("span:last-child");
        mountIcon(slot, "check", { autoplay: true });
        if (label) label.textContent = "Copied";
        setTimeout(() => {
          mountIcon(slot, "copy");
          if (label) label.textContent = "Copy fetch()";
        }, 1500);
      } catch {
      }
    } else if (btn.dataset.action === "test") {
      runLiveTest(api);
    }
  });
}

if (testerClose && testerDialog) {
  testerClose.addEventListener("click", () => testerDialog.close());
  testerDialog.addEventListener("click", (e) => {
    if (e.target === testerDialog) testerDialog.close();
  });
}

if (testerRerun) {
  testerRerun.addEventListener("click", () => {
    if (activeTestApi) runLiveTest(activeTestApi);
  });
}

if (testerCopy && testerOutput) {
  testerCopy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(testerOutput.textContent || "");
      testerCopy.textContent = "Copied!";
      setTimeout(() => {
        testerCopy.textContent = "Copy JSON";
      }, 1500);
    } catch {
    }
  });
}

if (searchInput) {
  searchInput.addEventListener(
    "input",
    debounce((e) => {
      syncSearchIcon(e.target.value);
      applyFilters();
    }, 200),
  );
}

if (categorySelect) categorySelect.addEventListener("change", applyFilters);
if (authSelect) authSelect.addEventListener("change", applyFilters);
if (corsCheckbox) corsCheckbox.addEventListener("change", applyFilters);

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      syncSearchIcon("");
    }
    if (categorySelect) categorySelect.value = "all";
    if (authSelect) authSelect.value = "all";
    if (corsCheckbox) corsCheckbox.checked = false;
    applyFilters();
  });
}

async function init() {
  if (!gridEl) return;
  try {
    const [catData, apiData] = await Promise.all([
      fetchJSON("./data/categories.json"),
      fetchJSON("./data/apis.json"),
    ]);
    allApis = apiData.apis || [];
    populateCategories(catData.categories || []);
    restoreUrlParams();
    applyFilters();
  } catch (err) {
    const box = el("div", "status-box");
    const msg =
      window.location.protocol === "file:"
        ? "Run a local server (npx serve . or VS Code Live Server) to load API data."
        : err.message;
    box.append(el("span", "", `Could not load API directory. ${msg} `));

    const retryBtn = el("button", "btn btn-sm");
    retryBtn.type = "button";
    const slot = el("span", "icon-slot");
    const anim = mountIcon(slot, "refresh");
    retryBtn.append(slot, el("span", "", "Retry"));
    retryBtn.addEventListener("click", () => {
      playOnce(anim);
      init();
    });
    box.append(retryBtn);
    gridEl.replaceChildren(box);
  }
}

init();
