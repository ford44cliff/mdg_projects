
const ratios = {
  // LIQUIDITY
  current: {
    title: "Current Ratio",
    labels: ["Current Assets", "Current Liabilities"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.currentRatio(values[0], values[1]); }
  },
  quick: {
    title: "Quick Ratio",
    labels: ["Current Assets", "Inventory", "Current Liabilities"],
    nonNegative: [true, true, true],
    calculate(values) { return FinancialRatios.quickRatio(values[0], values[1], values[2]); }
  },
  cr: {
    title: "Cash Ratio",
    labels: ["Cash", "Cash Equivalents", "Current Liabilities"],
    nonNegative: [true, true, true],
    calculate(values) { return FinancialRatios.cashRatio(values[0], values[1], values[2]); }
  },
  wc: {
    title: "Working Capital",
    labels: ["Current Assets", "Current Liabilities"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.workingCapital(values[0], values[1]); }
  },

  // PROFITABILITY (percent results)
  grm: {
    title: "Gross Profit Margin",
    labels: ["Gross Profit", "Revenue"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.grossProfitMargin(values[0], values[1]); }
  },
  opm: {
    title: "Operating Profit Margin",
    labels: ["Operating Income", "Revenue"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.operatingProfitMargin(values[0], values[1]); }
  },
  npm: {
    title: "Net Profit Margin",
    labels: ["Net Income", "Revenue"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.netProfitMargin(values[0], values[1]); }
  },
  roa: {
    title: "Return on Assets",
    labels: ["Net Income", "Total Assets"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.returnOnAssets(values[0], values[1]); }
  },
  roe: {
    title: "Return on Equity",
    labels: ["Net Income", "Shareholders Equity"],
    nonNegative: [false, false],
    isPercentage: true,
    calculate(values) { return FinancialRatios.returnOnEquity(values[0], values[1]); }
  },
  roce: {
    title: "Return on Capital Employed",
    labels: ["EBIT", "Total Assets", "Current Liabilities"],
    nonNegative: [false, true, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.returnOnCapitalEmployed(values[0], values[1], values[2]); }
  },
  roi: {
    title: "Return on Investment",
    labels: ["Net Profit", "Investment Cost"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.returnOnInvestment(values[0], values[1]); }
  },
  eps: {
    title: "Earnings Per Share",
    labels: ["Net Income", "Preferred Dividends", "Weighted Shares"],
    nonNegative: [false, false, true],
    calculate(values) { return FinancialRatios.earningsPerShare(values[0], values[1], values[2]); }
  },

  // EFFICIENCY
  at: {
    title: "Asset Turnover",
    labels: ["Revenue", "Total Assets"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.assetTurnover(values[0], values[1]); }
  },
  it: {
    title: "Inventory Turnover",
    labels: ["Cost of Goods Sold", "Average Inventory"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.inventoryTurnover(values[0], values[1]); }
  },
  idays: {
    title: "Inventory Days",
    labels: ["Average Inventory", "Cost of Goods Sold"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.inventoryDays(values[0], values[1]); }
  },
  rt: {
    title: "Receivables Turnover",
    labels: ["Net Credit Sales", "Average Receivables"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.receivablesTurnover(values[0], values[1]); }
  },
  rd: {
    title: "Receivable Days",
    labels: ["Average Receivables", "Net Credit Sales"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.receivableDays(values[0], values[1]); }
  },
  pt: {
    title: "Payable Turnover",
    labels: ["Cost of Goods Sold", "Average Accounts Payable"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.payableTurnover(values[0], values[1]); }
  },
  pd: {
    title: "Payable Days",
    labels: ["Average Accounts Payable", "Cost of Goods Sold"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.payableDays(values[0], values[1]); }
  },
  fat: {
    title: "Fixed Asset Turnover",
    labels: ["Net Sales", "Net Fixed Assets"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.fixedAssetTurnover(values[0], values[1]); }
  },
  wct: {
    title: "Working Capital Turnover",
    labels: ["Net Sales", "Working Capital"],
    nonNegative: [true, false],
    calculate(values) { return FinancialRatios.workingCapitalTurnover(values[0], values[1]); }
  },

  // SOLVENCY
  dr: {
    title: "Debt Ratio",
    labels: ["Total Liabilities", "Total Assets"],
    nonNegative: [true, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.debtRatio(values[0], values[1]); }
  },
  doe: {
    title: "Debt To Equity",
    labels: ["Total Debt", "Shareholders Equity"],
    nonNegative: [true, false],
    calculate(values) { return FinancialRatios.debtToEquity(values[0], values[1]); }
  },
  er: {
    title: "Equity Ratio",
    labels: ["Total Equity", "Total Assets"],
    nonNegative: [true, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.equityRatio(values[0], values[1]); }
  },
  ic: {
    title: "Interest Coverage",
    labels: ["EBIT", "Interest Expense"],
    nonNegative: [false, true],
    calculate(values) { return FinancialRatios.interestCoverage(values[0], values[1]); }
  },
  dsc: {
    title: "Debt Service Coverage",
    labels: ["Net Operating Income", "Total Debt Service"],
    nonNegative: [false, true],
    calculate(values) { return FinancialRatios.debtServiceCoverage(values[0], values[1]); }
  },

  // MARKET
  pe: {
    title: "Price Earnings Ratio",
    labels: ["Share Price", "Earnings Per Share"],
    nonNegative: [true, false],
    calculate(values) { return FinancialRatios.priceEarningsRatio(values[0], values[1]); }
  },
  bvps: {
    title: "Book Value Per Share",
    labels: ["Total Equity", "Preferred Equity", "Shares Outstanding"],
    nonNegative: [true, true, true],
    calculate(values) { return FinancialRatios.bookValuePerShare(values[0], values[1], values[2]); }
  },
  ptb: {
    title: "Price To Book",
    labels: ["Share Price", "Book Value Per Share"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.priceToBook(values[0], values[1]); }
  },
  dy: {
    title: "Dividend Yield",
    labels: ["Annual Dividend", "Market Price"],
    nonNegative: [true, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.dividendYield(values[0], values[1]); }
  },
  dp: {
    title: "Dividend Payout",
    labels: ["Dividend Per Share", "Earnings Per Share"],
    nonNegative: [true, false],
    isPercentage: true,
    calculate(values) { return FinancialRatios.dividendPayout(values[0], values[1]); }
  },
  mc: {
    title: "Market Capitalization",
    labels: ["Market Cap"],
    nonNegative: [true],
    calculate(values) { return FinancialRatios.marketCapitalization(values[0], values[1]); /* not used directly here, kept for compatibility */ }
  },

  // CASH FLOW
  ocf: {
    title: "Operating Cash Flow Ratio",
    labels: ["Operating Cash Flow", "Current Liabilities"],
    nonNegative: [false, true],
    calculate(values) { return FinancialRatios.operatingCashFlowRatio(values[0], values[1]); }
  },
  cfm: {
    title: "Cash Flow Margin",
    labels: ["Operating Cash Flow", "Net Sales"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.cashFlowMargin(values[0], values[1]); }
  },
  fcf: {
    title: "Free Cash Flow",
    labels: ["Operating Cash Flow", "Capital Expenditure"],
    nonNegative: [false, true],
    calculate(values) { return FinancialRatios.freeCashFlow(values[0], values[1]); }
  },
  croa: {
    title: "Cash Return on Assets",
    labels: ["Operating Cash Flow", "Total Assets"],
    nonNegative: [false, true],
    isPercentage: true,
    calculate(values) { return FinancialRatios.cashReturnOnAssets(values[0], values[1]); }
  },

  // VALUATION
  ev: {
    title: "Enterprise Value",
    labels: ["Market Cap", "Total Debt", "Cash"],
    nonNegative: [true, true, true],
    calculate(values) { return FinancialRatios.enterpriseValue(values[0], values[1], values[2]); }
  },
  evte: {
    title: "EV to EBITDA",
    labels: ["EV", "EBITDA"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.evToEbitda(values[0], values[1]); }
  },
  pts: {
    title: "Price To Sales",
    labels: ["Market Cap", "Revenue"],
    nonNegative: [true, true],
    calculate(values) { return FinancialRatios.priceToSales(values[0], values[1]); }
  },
  ptc: {
    title: "Price To Cash Flow",
    labels: ["Market Cap", "Operating Cash Flow"],
    nonNegative: [true, false],
    calculate(values) { return FinancialRatios.priceToCashFlow(values[0], values[1]); }
  }
};

// Derived values state (global)
const derivedKey = "fr_derived";
const derived = {
  sharePrice: null,
  sharesOutstanding: null,
  marketCap: null
};

// Helpers for localStorage per-card
function cardKey(index) { return `fr_card_${index}`; }

// Elements for derived panel
const derivedSharePriceEl = document.getElementById("derivedSharePrice");
const derivedSharesEl = document.getElementById("derivedSharesOutstanding");
const derivedMarketCapEl = document.getElementById("derivedMarketCap");

// Load derived from localStorage if present
(function loadDerived() {
  try {
    const raw = localStorage.getItem(derivedKey);
    if (!raw) return;
    const d = JSON.parse(raw);
    derived.sharePrice = d.sharePrice ?? null;
    derived.sharesOutstanding = d.sharesOutstanding ?? null;
    derived.marketCap = d.marketCap ?? null;
    if (derived.sharePrice !== null) derivedSharePriceEl.value = derived.sharePrice;
    if (derived.sharesOutstanding !== null) derivedSharesEl.value = derived.sharesOutstanding;
    if (derived.marketCap !== null) derivedMarketCapEl.value = derived.marketCap;
  } catch (e) {
    console.warn("Failed to load derived values", e);
  }
})();

function saveDerived() {
  derived.sharePrice = parseNumberOrNull(derivedSharePriceEl.value);
  derived.sharesOutstanding = parseNumberOrNull(derivedSharesEl.value);

  if (typeof derived.sharePrice === "number" && typeof derived.sharesOutstanding === "number") {
    derived.marketCap = derived.sharePrice * derived.sharesOutstanding;
    derivedMarketCapEl.value = derived.marketCap.toFixed(2);
  } else {
    derived.marketCap = null;
    derivedMarketCapEl.value = "";
  }

  localStorage.setItem(derivedKey, JSON.stringify(derived));
}

// attach derived change handlers
derivedSharePriceEl.addEventListener("input", saveDerived);
derivedSharesEl.addEventListener("input", saveDerived);

// Utility
function parseNumberOrNull(v) {
  if (v === "" || v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

// UI hookup per card
const cards = document.querySelectorAll(".card");

// For each card, restore state (if any), build inputs, and handle calculate
cards.forEach((card, index) => {
  // Skip derived panel (it also uses .card class); detect by presence of derived panel id
  if (card.id === "derivedPanel") return;

  const ratioSelect = card.querySelector(".ratioType");
  const container = card.querySelector(".inputsContainer");
  const result = card.querySelector(".result");
  const button = card.querySelector(".calculateBtn");

  // Restore saved card state if present
  const savedRaw = localStorage.getItem(cardKey(index));
  let saved = null;
  if (savedRaw) {
    try { saved = JSON.parse(savedRaw); } catch (e) { saved = null; }
  }

  function buildInputsFromSelection() {
    const selected = ratios[ratioSelect.value];
    container.innerHTML = "";

    if (!selected) {
      result.textContent = "";
      saveCardState(); // persist empty selection
      return;
    }

    selected.labels.forEach((label, i) => {
      // each input stores label in data-label so validation and persistence can reference it
      const savedValue = saved && Array.isArray(saved.inputs) ? saved.inputs[i] : "";
      container.insertAdjacentHTML("beforeend", `
        <label>${label}</label>
        <input type="number" class="ratioInput" data-label="${label}" step="any" value="${savedValue !== undefined && savedValue !== null ? savedValue : ""}" />
      `);
    });

    // Show current derived market cap hint if applicable
    if (selected.labels.includes("Market Cap") && derived.marketCap !== null) {
      const hint = document.createElement("div");
      hint.style.fontSize = "13px";
      hint.style.color = "#444";
      hint.style.marginTop = "8px";
      hint.textContent = `Computed Market Cap (from Derived panel): ${derived.marketCap.toFixed(2)} — will be used if Market Cap field is left empty.`;
      container.appendChild(hint);
    }

    result.textContent = "";
    saveCardState();
  }

  // Persist card state (selected ratio + input values)
  function saveCardState() {
    const inputs = [...container.querySelectorAll(".ratioInput")].map(inp => inp.value);
    const state = {
      selected: ratioSelect.value || "",
      inputs
    };
    localStorage.setItem(cardKey(index), JSON.stringify(state));
  }

  // On ratio change, (re)build inputs and save
  ratioSelect.addEventListener("change", () => {
    buildInputsFromSelection();
  });

  // Save on input change
  container.addEventListener("input", (e) => {
    if (e.target && e.target.classList.contains("ratioInput")) saveCardState();
  });

  // If saved selection existed, restore it, otherwise call once to initialize empty
  if (saved && saved.selected) {
    ratioSelect.value = saved.selected;
    buildInputsFromSelection();
  } else {
    buildInputsFromSelection();
  }

  // Calculation click handler
  button.addEventListener("click", () => {
    const selected = ratios[ratioSelect.value];
    if (!selected) {
      result.textContent = "Please select a ratio.";
      return;
    }

    // Gather raw values; if Market Cap is required and left empty, try derived.marketCap
    const inputs = [...container.querySelectorAll(".ratioInput")].map(inp => {
      const val = inp.value;
      return val === "" ? NaN : Number(val);
    });

    // If any label is "Market Cap" and its input is NaN, and derived.marketCap exists -> substitute
    selected.labels.forEach((label, i) => {
      if ((label.toLowerCase() === "market cap" || label.toLowerCase() === "market capitalization") && Number.isNaN(inputs[i])) {
        if (derived.marketCap !== null) {
          inputs[i] = derived.marketCap;
        }
      }
    });

    // Validation: presence
    if (inputs.some(v => Number.isNaN(v))) {
      result.textContent = "Please fill all required input fields (or provide derived Market Cap in the derived panel).";
      return;
    }

    // Validation: non-negative / positive checks
    if (Array.isArray(selected.nonNegative)) {
      const badFields = [];
      selected.labels.forEach((label, i) => {
        const nn = selected.nonNegative[i];
        const val = inputs[i];
        if (nn && val < 0) badFields.push(`${label} (cannot be negative)`);
      });
      // Additional strict positive checks for label names that must be > 0
      const strictPositives = ["Shares Outstanding", "Weighted Shares", "Revenue", "Total Assets", "Market Cap"];
      selected.labels.forEach((label, i) => {
        const val = inputs[i];
        if (strictPositives.includes(label) && val <= 0) badFields.push(`${label} (must be > 0)`);
      });
      if (badFields.length) {
        result.textContent = "Invalid input: " + badFields.join("; ");
        return;
      }
    }

    // Perform calculation
    let answer;
    try {
      answer = selected.calculate(inputs);
    } catch (e) {
      console.error(e);
      result.textContent = "Calculation failed: " + (e.message || "unknown error");
      return;
    }

    if (typeof answer !== "number" || !isFinite(answer)) {
      result.textContent = "Invalid input or division by zero.";
      return;
    }

    // Format result with percentage suffix if configured
    const suffix = selected.isPercentage ? " %" : "";
    result.textContent = `${selected.title} = ${answer.toFixed(2)}${suffix}`;

    // Save after successful calc
    saveCardState();
  });
});

// ---------- Reset button handler ----------
// Remove saved keys (those starting with fr_) and reload the page
const resetBtn = document.getElementById("resetBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    const ok = confirm("This will clear all saved values and reset the app. Continue?");
    if (!ok) return;

    // Remove localStorage keys that belong to our app (fr_ prefix)
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("fr_")) toRemove.push(k);
    }
    toRemove.forEach(k => localStorage.removeItem(k));

    // Option A: reload to reset UI quickly
    location.reload();
  });
}