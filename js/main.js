/* ============================================================
   PrepPath — main.js
   Shared behaviour used by EVERY page:
     1. Active navigation highlighting
     2. Mobile menu toggle
     3. XML loading helper (fetch + DOMParser)
     4. Safe localStorage helpers (JSON read/write)
     5. Small DOM / URL utilities

   All scripts are loaded with the "defer" attribute, so the DOM
   is ready when this file runs.
   ============================================================ */

"use strict";

/* The only two localStorage entries PrepPath ever writes.
   These are browser storage — not an account or a remote database. */
const STORAGE_KEYS = {
  progress: "preppathProgress",  // practice totals: { attempted, correct, incorrect, lastUpdated }
  history: "preppathMockHistory" // array of mock-test attempts, newest first
};

/* ------------------------------------------------------------
   1. Highlight the current page in the navigation.
   Each <body> carries data-page="..." and each nav link carries
   a matching data-page attribute.
   ------------------------------------------------------------ */
function setActiveNavLink() {
  const currentPage = document.body.dataset.page;
  document.querySelectorAll(".nav-link").forEach(function (link) {
    const isCurrent = link.dataset.page === currentPage;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

/* ------------------------------------------------------------
   2. Mobile menu toggle — a simple class flip plus aria-expanded.
   ------------------------------------------------------------ */
function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("nav-open");
    toggle.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* ------------------------------------------------------------
   3. XML loading helper.
   Fetches xml/subjects.xml, checks response.ok, parses it with
   DOMParser and rejects with a readable message on any failure.
   Callers show a fallback UI inside a try/catch.
   ------------------------------------------------------------ */
async function fetchSubjectXML() {
  const response = await fetch("xml/subjects.xml");
  if (!response.ok) {
    throw new Error("HTTP " + response.status + " while reading xml/subjects.xml");
  }
  const xmlText = await response.text();
  const xmlDoc = new DOMParser().parseFromString(xmlText, "application/xml");
  const parseError = xmlDoc.querySelector("parsererror");
  if (parseError) {
    throw new Error("subjects.xml is not well-formed XML");
  }
  return xmlDoc;
}

/* ------------------------------------------------------------
   4. Safe localStorage helpers.
   loadJSON never throws: corrupted or missing data falls back to
   the supplied default, so the page keeps working.
   ------------------------------------------------------------ */
function loadJSON(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallbackValue;
    return JSON.parse(raw);
  } catch (error) {
    // Corrupted JSON or storage unavailable — use the fallback.
    return fallbackValue;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    // Storage full or blocked (e.g. private mode) — the site still works.
    return false;
  }
}

/* ------------------------------------------------------------
   5. Small utilities.
   ------------------------------------------------------------ */

/* Read one URL query parameter, e.g. ?subject=CP on pyq.html */
function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* Create an element with an optional class and text content.
   Using textContent (never innerHTML with data) keeps rendering safe. */
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

/* Remove all children of an element before re-rendering it. */
function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

function hide(element) { element.hidden = true; }
function show(element) { element.hidden = false; }

/* Run the shared setup once the DOM is fully parsed. */
document.addEventListener("DOMContentLoaded", function () {
  setActiveNavLink();
  setupMobileNav();
});
