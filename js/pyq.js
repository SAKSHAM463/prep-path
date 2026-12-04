/* ============================================================
   PrepPath — pyq.js
   PYQ Bank page logic:
     - Subject / year / semester / set dropdown filters
     - Free-text search across paper metadata and question text
     - Paper card rendering (DOM built from js/pyq-data.js)
     - Paper-style detail view with a semantic question table
       that preserves sub-questions, OR alternatives and any
       embedded data tables.

   Every element is created with document.createElement and
   filled with textContent — no innerHTML with data strings.
   ============================================================ */

"use strict";

/* ---------- Element references ---------- */
const filterSubject = document.getElementById("filter-subject");
const filterYear = document.getElementById("filter-year");
const filterSemester = document.getElementById("filter-semester");
const filterSet = document.getElementById("filter-set");
const filterSearch = document.getElementById("filter-search");
const filterForm = document.getElementById("filter-form");
const clearFiltersBtn = document.getElementById("clear-filters");
const paperList = document.getElementById("paper-list");
const resultCount = document.getElementById("result-count");
const pyqEmptyState = document.getElementById("pyq-empty-state");
const paperDetailSection = document.getElementById("paper-detail");
const paperDetailBody = document.getElementById("paper-detail-body");

/* Badge text shown for each sourceStatus value. */
const STATUS_BADGES = {
  "verified":           { label: "Transcribed and verified",  css: "badge badge-ok" },
  "needs-verification": { label: "Needs manual verification", css: "badge badge-warn" },
  "source-image-only":  { label: "Source image only",         css: "badge badge-muted" }
};

/* ---------- Filters ---------- */

/* Fill the subject dropdown with the five exact subject labels. */
function populateFilterSubjectOptions() {
  clearElement(filterSubject);
  const allOption = makeElement("option", null, "All subjects");
  allOption.value = "all";
  filterSubject.appendChild(allOption);
  SUBJECTS.forEach(function (subject) {
    const option = makeElement("option", null, subject.shortName);
    option.value = subject.id;
    filterSubject.appendChild(option);
  });
}

function readCurrentFilters() {
  return {
    subject: filterSubject.value,
    year: filterYear.value,
    semester: filterSemester.value,
    set: filterSet.value,
    search: filterSearch.value.trim().toLowerCase()
  };
}

/* FEATURE 1 & 2 — filtering and search.
   One paper passes only when it matches every active filter. */
function paperMatchesFilters(paper, filters) {
  if (filters.subject !== "all" && paper.subject !== filters.subject) {
    return false;
  }

  /* Year: "unverified" selects papers whose year is null. */
  if (filters.year === "unverified") {
    if (paper.year !== null) return false;
  } else if (filters.year !== "all" && String(paper.year) !== filters.year) {
    return false;
  }

  if (filters.semester === "unspecified") {
    if (paper.semester) return false;
  } else if (filters.semester !== "all" && paper.semester !== filters.semester) {
    return false;
  }

  if (filters.set === "unspecified") {
    if (paper.set) return false;
  } else if (filters.set !== "all" && paper.set !== filters.set) {
    return false;
  }

  /* Search across subject name, course title, course code,
     topic summary and every question/part text. */
  if (filters.search) {
    const texts = [
      paper.subjectName,
      paper.courseTitle,
      paper.courseCode,
      paper.topicsCovered
    ];
    paper.questions.forEach(function (question) {
      (question.parts || []).forEach(function (part) {
        texts.push(part.text);
      });
    });
    if (texts.join(" ").toLowerCase().indexOf(filters.search) === -1) {
      return false;
    }
  }

  return true;
}

function applyFilters() {
  const filters = readCurrentFilters();
  const filteredPapers = papers.filter(function (paper) {
    return paperMatchesFilters(paper, filters);
  });

  resultCount.textContent =
    "Showing " + filteredPapers.length + " of " + papers.length + " papers.";

  clearElement(paperList);
  filteredPapers.forEach(function (paper) {
    paperList.appendChild(renderPaperCard(paper));
  });

  /* Show the empty state when nothing matches (e.g. DLD has no paper). */
  pyqEmptyState.hidden = filteredPapers.length !== 0;

  /* Close any open detail view — it may belong to a paper that is
     no longer visible under the new filters. */
  paperDetailSection.hidden = true;
}

function clearAllFilters() {
  filterSubject.value = "all";
  filterYear.value = "all";
  filterSemester.value = "all";
  filterSet.value = "all";
  filterSearch.value = "";
  applyFilters();
}

/* ---------- Paper cards ---------- */
function renderPaperCard(paper) {
  const subject = getSubjectById(paper.subject);
  const card = makeElement("article", "card paper-card");

  const cardTop = makeElement("div", "card-top");
  cardTop.appendChild(
    makeElement("span", "subject-chip " + (subject ? subject.pastelClass : ""), paper.subject)
  );
  const badge = STATUS_BADGES[paper.sourceStatus] || STATUS_BADGES["needs-verification"];
  cardTop.appendChild(makeElement("span", badge.css, badge.label));
  card.appendChild(cardTop);

  card.appendChild(makeElement("h3", "paper-title", paper.courseTitle));
  card.appendChild(makeElement("p", "paper-subject muted", paper.subjectName));

  const meta = makeElement("div", "paper-meta");
  if (paper.courseCode) {
    meta.appendChild(makeElement("p", "meta-line",
      "Course code: " + paper.courseCode + (paper.courseCodeNote ? " — " + paper.courseCodeNote : "")));
  }
  if (paper.semester) {
    meta.appendChild(makeElement("p", "meta-line", paper.semester));
  }
  meta.appendChild(makeElement("p", "meta-line",
    paper.year ? "Year: " + paper.year : "Year: not verified"));
  if (paper.set) {
    meta.appendChild(makeElement("p", "meta-line", paper.set));
  }
  if (paper.duration) {
    meta.appendChild(makeElement("p", "meta-line", "Time: " + paper.duration));
  }
  if (paper.maximumMarks) {
    meta.appendChild(makeElement("p", "meta-line", "Max marks: " + paper.maximumMarks));
  }
  meta.appendChild(makeElement("p", "meta-line", "Source: " + paper.sourceFile));
  card.appendChild(meta);

  if (paper.topicsCovered) {
    card.appendChild(makeElement("p", "topics muted", paper.topicsCovered));
  }

  card.appendChild(makeElement("p", "sample-note",
    "Question rows shown are clearly-labelled samples pending verified transcription."));

  const viewButton = makeElement("button", "btn btn-secondary", "View paper");
  viewButton.type = "button";
  viewButton.addEventListener("click", function () {
    openPaperDetail(paper.id);
  });
  card.appendChild(viewButton);

  return card;
}

/* ---------- Paper detail view ---------- */
function openPaperDetail(paperId) {
  const paper = getPaperById(paperId);
  if (!paper) return;
  renderPaperDetail(paper);
  paperDetailSection.hidden = false;
  paperDetailSection.focus(); // move keyboard focus into the detail view
  paperDetailSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderPaperDetail(paper) {
  clearElement(paperDetailBody);
  const subject = getSubjectById(paper.subject);

  /* Heading + close button */
  const head = makeElement("div", "detail-head");
  const headText = makeElement("div");
  headText.appendChild(makeElement("p", "detail-subject", subject ? subject.name : paper.subjectName));
  headText.appendChild(makeElement("h3", "detail-title", paper.courseTitle));
  head.appendChild(headText);
  const closeButton = makeElement("button", "btn btn-neutral btn-small", "Close detail view");
  closeButton.type = "button";
  closeButton.addEventListener("click", function () {
    paperDetailSection.hidden = true;
  });
  head.appendChild(closeButton);
  paperDetailBody.appendChild(head);

  /* Paper metadata panel — only values read from the source mapping,
     with "not verified" shown where nothing was legible. */
  const meta = makeElement("div", "detail-meta");
  const metaRows = [
    ["Course code", paper.courseCode
      ? paper.courseCode + (paper.courseCodeNote ? " (" + paper.courseCodeNote + ")" : "")
      : "Not legible in the scan"],
    ["Semester", paper.semester || "Not specified"],
    ["Year", paper.year ? String(paper.year) : "Not verified — not clearly visible in the scan"],
    ["Set", paper.set || "Not specified"],
    ["Time allowed", paper.duration || "Not legible"],
    ["Maximum marks", paper.maximumMarks ? String(paper.maximumMarks) : "Not legible"],
    ["Source file", paper.sourceFile],
    ["Transcription status", STATUS_BADGES[paper.sourceStatus].label]
  ];
  metaRows.forEach(function (row) {
    const paragraph = makeElement("p", "meta-row");
    paragraph.appendChild(makeElement("strong", null, row[0] + ": "));
    paragraph.appendChild(document.createTextNode(row[1]));
    meta.appendChild(paragraph);
  });
  if (paper.courseTitleNote) {
    meta.appendChild(makeElement("p", "meta-row muted small", "Note: " + paper.courseTitleNote));
  }
  paperDetailBody.appendChild(meta);

  /* Sample-content notice — stays in place until verified
     transcriptions replace the sample rows in js/pyq-data.js. */
  const notice = makeElement("div", "notice notice-yellow");
  notice.appendChild(makeElement("strong", null, "Sample content notice: "));
  notice.appendChild(document.createTextNode(
    "the question rows below are clearly-labelled sample entries included to demonstrate the paper layout " +
    "(sub-questions, marks columns, OR alternatives). They are NOT transcriptions from the source scan. " +
    "Replace them in js/pyq-data.js with manually verified transcriptions."
  ));
  paperDetailBody.appendChild(notice);

  /* Instruction line — rendered only when one is actually
     transcribed from the paper (never invented). */
  if (paper.instructionLine) {
    paperDetailBody.appendChild(makeElement("p", "instruction-line", paper.instructionLine));
  }

  paperDetailBody.appendChild(buildQuestionTable(paper));
}

/* Build the paper-style question table.
   Columns: S.No. | Question | Marks | BL | CO.
   Sub-question labels become "1(a)", "1(b)" etc.
   Questions sharing an alternativeGroup are separated by an
   "OR — attempt either Question X or Question Y" divider. */
function buildQuestionTable(paper) {
  const wrapper = makeElement("div", "table-scroll");
  const table = document.createElement("table");
  table.className = "qtable paper-table";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["S.No.", "Question", "Marks", "BL", "CO"].forEach(function (heading) {
    const th = makeElement("th", null, heading);
    th.setAttribute("scope", "col");
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  /* Collect the question numbers that share each OR group. */
  const groupNumbers = {};
  paper.questions.forEach(function (question) {
    if (question.alternativeGroup) {
      if (!groupNumbers[question.alternativeGroup]) {
        groupNumbers[question.alternativeGroup] = [];
      }
      groupNumbers[question.alternativeGroup].push(question.number);
    }
  });

  let previousGroup = null;
  paper.questions.forEach(function (question) {
    /* Insert an OR divider before the second question of a group. */
    if (question.alternativeGroup && question.alternativeGroup === previousGroup) {
      const numbers = groupNumbers[question.alternativeGroup];
      const dividerRow = document.createElement("tr");
      dividerRow.className = "or-row";
      const dividerCell = document.createElement("td");
      dividerCell.colSpan = 5;
      dividerCell.appendChild(makeElement("div", "or-divider",
        "OR — attempt either Question " + numbers.join(" or Question ")));
      dividerRow.appendChild(dividerCell);
      tbody.appendChild(dividerRow);
    }
    previousGroup = question.alternativeGroup;

    /* One table row per sub-question part. */
    const parts = question.parts || [];
    parts.forEach(function (part) {
      const row = document.createElement("tr");

      const serialText = part.label
        ? question.number + "(" + part.label + ")"
        : question.number;
      row.appendChild(makeElement("td", "sno", serialText));

      const questionCell = document.createElement("td");
      questionCell.appendChild(makeElement("p", "q-text", part.text));
      const tableData = part.table || question.table;
      if (tableData) {
        questionCell.appendChild(buildDataTable(tableData));
      }
      row.appendChild(questionCell);

      row.appendChild(makeElement("td", "marks", String(part.marks)));
      /* BL / CO are shown only if present in the data — never invented. */
      row.appendChild(makeElement("td", "blco", part.bl || "—"));
      row.appendChild(makeElement("td", "blco", part.co || "—"));
      tbody.appendChild(row);
    });
  });

  table.appendChild(tbody);
  wrapper.appendChild(table);
  return wrapper;
}

/* Render an embedded data table (e.g. a frequency distribution)
   that belongs to a question. */
function buildDataTable(data) {
  const table = document.createElement("table");
  table.className = "data-table";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  (data.headers || []).forEach(function (header) {
    const th = makeElement("th", null, String(header));
    th.setAttribute("scope", "col");
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  (data.rows || []).forEach(function (rowValues) {
    const row = document.createElement("tr");
    rowValues.forEach(function (cellValue, index) {
      const cell = makeElement(index === 0 ? "th" : "td", null, String(cellValue));
      if (index === 0) cell.setAttribute("scope", "row");
      row.appendChild(cell);
    });
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  return table;
}

/* ---------- Page initialisation ---------- */
function initPyqPage() {
  populateFilterSubjectOptions();

  /* Support pyq.html?subject=CP links from the Subjects page. */
  const preselect = getQueryParam("subject");
  if (preselect && SUBJECTS.some(function (subject) {
    return subject.id === preselect;
  })) {
    filterSubject.value = preselect;
  }

  /* Keep the form semantics but stop the browser page reload. */
  filterForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  /* FEATURE 1 — filters re-render the list without reloading. */
  [filterSubject, filterYear, filterSemester, filterSet].forEach(function (control) {
    control.addEventListener("change", applyFilters);
  });

  /* FEATURE 2 — live search narrows the list as the student types. */
  filterSearch.addEventListener("input", applyFilters);

  clearFiltersBtn.addEventListener("click", clearAllFilters);

  applyFilters();
}

initPyqPage();
