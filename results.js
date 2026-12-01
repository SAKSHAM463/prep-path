/* ============================================================
   PrepPath — results.js
   Results page logic:

   - FEATURE 5 — reads the locally stored practice progress and
     mock-test history (localStorage keys from main.js) and
     re-renders them after every refresh.
   - Shows aggregate totals (attempted / correct / incorrect /
     accuracy), the latest mock-test score and a table of recent
     attempts. Nothing is hard-coded: with no attempts, the page
     shows helpful empty states instead of fake numbers.
   - "Clear local history" uses an inline confirmation and removes
     ONLY PrepPath's own two localStorage keys.

   All stored data is browser-local — there is no server.
   ============================================================ */

"use strict";

/* ---------- Element references ---------- */
const statAttempted = document.getElementById("stat-attempted");
const statCorrect = document.getElementById("stat-correct");
const statIncorrect = document.getElementById("stat-incorrect");
const statAccuracy = document.getElementById("stat-accuracy");
const latestMockCard = document.getElementById("latest-mock-card");
const attemptsEmptyState = document.getElementById("attempts-empty");
const attemptsTableWrap = document.getElementById("attempts-table-wrap");
const attemptsBody = document.getElementById("attempts-body");
const resultsStatus = document.getElementById("results-status");
const clearHistoryBtn = document.getElementById("clear-history");
const clearConfirmPanel = document.getElementById("clear-confirm");
const clearConfirmYes = document.getElementById("clear-confirm-yes");
const clearConfirmNo = document.getElementById("clear-confirm-no");

/* Format an ISO timestamp as readable local date/time. */
function formatDateTime(isoString) {
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleString();
}

/* Defensive number helper — corrupted storage must not crash the page. */
function toNumber(value) {
  const number = Number(value);
  return isNaN(number) ? 0 : number;
}

/* ---------- Aggregate practice totals ---------- */
function renderPracticeSummary() {
  const progress = loadJSON(STORAGE_KEYS.progress, {
    attempted: 0,
    correct: 0,
    incorrect: 0
  });
  const attempted = toNumber(progress.attempted);
  const correct = toNumber(progress.correct);
  const incorrect = toNumber(progress.incorrect);
  const accuracy = attempted === 0
    ? 0
    : Math.round((correct / attempted) * 100);

  statAttempted.textContent = String(attempted);
  statCorrect.textContent = String(correct);
  statIncorrect.textContent = String(incorrect);
  statAccuracy.textContent = accuracy + "%";
}

/* ---------- Latest mock test ---------- */
function renderLatestMock(history) {
  clearElement(latestMockCard);

  if (history.length === 0) {
    latestMockCard.appendChild(makeElement("p", "muted",
      "No mock-test attempts are saved in this browser yet. Complete a test on the Practice page and your latest score will appear here."));
    return;
  }

  const entry = history[0]; // history is stored newest-first
  const row = makeElement("div", "latest-row");
  row.appendChild(makeElement("p", "latest-score",
    toNumber(entry.score) + " / " + toNumber(entry.maximumScore) + " marks"));

  const info = makeElement("div", "latest-info");
  info.appendChild(makeElement("p", null, "Subject: " + (entry.subject || "—")));
  info.appendChild(makeElement("p", null, "Completed: " + formatDateTime(entry.date)));
  info.appendChild(makeElement("p", null, "Accuracy: " + toNumber(entry.accuracy) + "%"));
  row.appendChild(info);
  latestMockCard.appendChild(row);
}

/* ---------- Recent attempts table ---------- */
function renderAttemptsTable(history) {
  clearElement(attemptsBody);

  if (history.length === 0) {
    attemptsEmptyState.hidden = false;
    attemptsTableWrap.hidden = true;
    return;
  }

  attemptsEmptyState.hidden = true;
  attemptsTableWrap.hidden = false;

  history.slice(0, 10).forEach(function (entry) {
    const row = document.createElement("tr");
    const cells = [
      entry.subject || "—",
      formatDateTime(entry.date),
      toNumber(entry.score) + " / " + toNumber(entry.maximumScore),
      toNumber(entry.correct) + " / " + toNumber(entry.attempted),
      toNumber(entry.accuracy) + "%"
    ];
    cells.forEach(function (cellText) {
      row.appendChild(makeElement("td", null, String(cellText)));
    });
    attemptsBody.appendChild(row);
  });
}

/* ---------- Clear local history (inline confirmation) ---------- */
function setupClearHistory() {
  clearHistoryBtn.addEventListener("click", function () {
    hide(clearHistoryBtn);
    show(clearConfirmPanel);
    resultsStatus.textContent = "";
  });

  clearConfirmNo.addEventListener("click", function () {
    hide(clearConfirmPanel);
    show(clearHistoryBtn);
  });

  clearConfirmYes.addEventListener("click", function () {
    /* Remove ONLY PrepPath's own keys — nothing else in the browser. */
    localStorage.removeItem(STORAGE_KEYS.progress);
    localStorage.removeItem(STORAGE_KEYS.history);
    hide(clearConfirmPanel);
    show(clearHistoryBtn);
    resultsStatus.textContent =
      "Local history cleared. This removed only the preppathProgress and preppathMockHistory keys stored in this browser — new attempts start from zero.";
    renderResults();
  });
}

/* ---------- Full render ---------- */
function renderResults() {
  renderPracticeSummary();

  const history = loadJSON(STORAGE_KEYS.history, []);
  const entries = Array.isArray(history) ? history : [];
  renderLatestMock(entries);
  renderAttemptsTable(entries);
}

setupClearHistory();
renderResults();
