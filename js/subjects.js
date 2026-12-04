/* ============================================================
   PrepPath — subjects.js
   Subjects page logic (FEATURE 7 — XML fetch and DOM rendering):

   1. Fetch xml/subjects.xml (via the shared helper in main.js)
   2. Parse it with DOMParser
   3. Render one pastel subject card per <subject> entry,
      using textContent for every XML value (never innerHTML)
   4. On any fetch/parse failure, show a readable message and
      fall back to the built-in subject list in js/pyq-data.js
      so the page is never blank.

   Note: fetch() requires a local HTTP server (e.g. VS Code Live
   Server). Opening the HTML file directly via file:// will fail
   here on purpose — the fallback handles that gracefully.
   ============================================================ */

"use strict";

/* Label shown for each paperAvailability value in the XML. */
const AVAILABILITY_BADGES = {
  "source-available":  { label: "Paper source available", css: "badge badge-ok" },
  "not-yet-uploaded":  { label: "No paper uploaded yet",  css: "badge badge-muted" }
};

/* Read one child element of a <subject> node safely. */
function readXMLValue(node, tagName, fallback) {
  const element = node.getElementsByTagName(tagName)[0];
  return element ? element.textContent : fallback;
}

/* Build a subject card from one <subject> element of the XML. */
function buildSubjectCard(id, shortName, fullName, description, availability) {
  const subject = getSubjectById(id);
  const badge = AVAILABILITY_BADGES[availability] ||
    { label: "Availability not recorded", css: "badge badge-muted" };

  const card = makeElement("article", "card subject-card " + (subject ? subject.pastelClass : ""));

  const cardTop = makeElement("div", "card-top");
  cardTop.appendChild(makeElement("span", "subject-chip", shortName));
  cardTop.appendChild(makeElement("span", badge.css, badge.label));
  card.appendChild(cardTop);

  card.appendChild(makeElement("h3", null, fullName));
  card.appendChild(makeElement("p", null, description));

  /* Interconnected links with query parameters — pyq.js and
     practice.js read these with URLSearchParams. */
  const links = makeElement("div", "card-top");
  const pyqLink = makeElement("a", "btn btn-secondary btn-small", "View PYQs");
  pyqLink.href = "pyq.html?subject=" + encodeURIComponent(id);
  const practiceLink = makeElement("a", "btn btn-neutral btn-small", "Practise");
  practiceLink.href = "practice.html?subject=" + encodeURIComponent(id);
  links.appendChild(pyqLink);
  links.appendChild(practiceLink);
  card.appendChild(links);

  return card;
}

/* FEATURE 7 — fetch the XML and render the cards from it. */
async function initSubjectsPage() {
  const statusLine = document.getElementById("xml-status");
  const grid = document.getElementById("subject-grid");

  try {
    const xmlDoc = await fetchSubjectXML();
    const subjectNodes = Array.prototype.slice.call(
      xmlDoc.getElementsByTagName("subject")
    );
    if (subjectNodes.length === 0) {
      throw new Error("No <subject> elements found in the file");
    }

    statusLine.textContent =
      "Loaded " + subjectNodes.length + " subjects from xml/subjects.xml (fetched and parsed with DOMParser).";
    statusLine.className = "xml-status ok";

    clearElement(grid);
    subjectNodes.forEach(function (node) {
      const id = node.getAttribute("id");
      grid.appendChild(buildSubjectCard(
        id,
        readXMLValue(node, "shortName", id || "—"),
        readXMLValue(node, "name", "Unnamed subject"),
        readXMLValue(node, "description", ""),
        readXMLValue(node, "paperAvailability", "")
      ));
    });
  } catch (error) {
    /* Error fallback — never leave the page blank. */
    statusLine.textContent =
      "Could not load xml/subjects.xml (" + error.message + "). " +
      "Showing the built-in subject list instead. " +
      "Tip: fetch() needs a local HTTP server (e.g. VS Code Live Server) — it does not run from file:// pages.";
    statusLine.className = "xml-status error";

    clearElement(grid);
    SUBJECTS.forEach(function (subject) {
      grid.appendChild(buildSubjectCard(
        subject.id,
        subject.shortName,
        subject.name,
        {
          DLD: "Logic gates, Boolean algebra and digital circuit fundamentals.",
          CP: "Programming concepts and problem solving with C++.",
          WEB: "HTML, CSS, JavaScript and XML.",
          MATH: "Calculus, matrices, probability and statistics.",
          BS: "Business organisations, marketing and entrepreneurship."
        }[subject.id] || "",
        subject.paperAvailability
      ));
    });
  }
}

initSubjectsPage();
