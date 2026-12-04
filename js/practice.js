/* ============================================================
   PrepPath — practice.js
   Practice & Mock Test page logic.

   Practice mode:
     - Subject + topic selectors (FEATURE 1-style filtering)
     - One question at a time with four radio options
     - FEATURE 3 — answer validation with correct/incorrect
       feedback and a short explanation
     - FEATURE 6 — form validation: submitting with no option
       selected shows an inline error instead of proceeding
     - Repeat scoring of the same question is blocked
     - Progress is saved to localStorage (preppathProgress)

   Mock test mode:
     - FEATURE 4 — score calculation: 5 questions, 1 mark each,
       0 for skipped/incorrect, accuracy percentage
     - Incomplete tests are rejected with an inline message
     - An inline confirmation panel precedes final submission
       (no browser popups needed)
     - Double submission is prevented; exactly one history entry
       is saved per test (preppathMockHistory)

   There is deliberately no countdown timer in this version.
   ============================================================ */

"use strict";

/* ---------- Element references ---------- */
const tabPracticeBtn = document.getElementById("tab-practice");
const tabMockBtn = document.getElementById("tab-mock");
const practiceSection = document.getElementById("practice-section");
const mockSection = document.getElementById("mock-section");

const practiceSubjectSelect = document.getElementById("practice-subject");
const practiceTopicSelect = document.getElementById("practice-topic");
const practiceProgressLine = document.getElementById("practice-progress");
const practiceArea = document.getElementById("practice-area");
const practiceEndPanel = document.getElementById("practice-end");
const practiceEndSummary = document.getElementById("practice-end-summary");
const practiceRestartBtn = document.getElementById("practice-restart");

const mockSubjectSelect = document.getElementById("mock-subject");
const mockStartBtn = document.getElementById("start-mock");
const mockForm = document.getElementById("mock-form");
const mockQuestionsContainer = document.getElementById("mock-questions");
const mockSubmitBtn = document.getElementById("submit-mock");
const mockFeedback = document.getElementById("mock-feedback");
const mockConfirmPanel = document.getElementById("mock-confirm");
const mockConfirmText = document.getElementById("mock-confirm-text");
const mockConfirmYes = document.getElementById("mock-confirm-yes");
const mockConfirmNo = document.getElementById("mock-confirm-no");
const mockSummary = document.getElementById("mock-summary");

/* Mock-test configuration — the score formula reads these
   constants instead of being hard-coded in several places. */
const MOCK_QUESTION_COUNT = 5;
const MARKS_PER_MOCK_QUESTION = 1;
const MAX_HISTORY_ENTRIES = 50;

/* ---------- State ---------- */
const practiceState = {
  subjectId: null,
  topic: "all",
  queue: [],
  index: 0,
  scoredIds: new Set(), // question ids already scored in this run
  sessionCorrect: 0,
  sessionIncorrect: 0
};

const mockState = {
  subjectId: null,
  questions: [],
  submitted: false
};

/* ---------- Shared helpers ---------- */
function populateSubjectSelect(select) {
  clearElement(select);
  SUBJECTS.forEach(function (subject) {
    const option = makeElement("option", null, subject.shortName);
    option.value = subject.id;
    select.appendChild(option);
  });
}

function populateTopicSelect(subjectId) {
  clearElement(practiceTopicSelect);
  const allOption = makeElement("option", null, "All topics");
  allOption.value = "all";
  practiceTopicSelect.appendChild(allOption);

  const topics = [];
  practiceQuestions.forEach(function (question) {
    if (question.subject === subjectId && topics.indexOf(question.topic) === -1) {
      topics.push(question.topic);
    }
  });
  topics.forEach(function (topic) {
    const option = makeElement("option", null, topic);
    option.value = topic;
    practiceTopicSelect.appendChild(option);
  });
}

/* Update the lifetime practice totals in localStorage.
   FEATURE 5 — this data is what the Results page reads. */
function updateStoredPracticeProgress(wasCorrect) {
  const progress = loadJSON(STORAGE_KEYS.progress, {
    attempted: 0,
    correct: 0,
    incorrect: 0
  });
  progress.attempted = (Number(progress.attempted) || 0) + 1;
  if (wasCorrect) {
    progress.correct = (Number(progress.correct) || 0) + 1;
  } else {
    progress.incorrect = (Number(progress.incorrect) || 0) + 1;
  }
  progress.lastUpdated = new Date().toISOString();
  saveJSON(STORAGE_KEYS.progress, progress);
}

function setFeedback(element, type, message) {
  element.className = "feedback" + (type ? " " + type : "");
  element.textContent = message;
}

/* ---------- Tabs ---------- */
function switchTab(selectedTab) {
  const practiceActive = selectedTab === "practice";
  tabPracticeBtn.classList.toggle("active", practiceActive);
  tabMockBtn.classList.toggle("active", !practiceActive);
  practiceSection.hidden = !practiceActive;
  mockSection.hidden = practiceActive;
}

/* ============================================================
   PRACTICE MODE
   ============================================================ */

function startPractice() {
  practiceState.subjectId = practiceSubjectSelect.value;
  practiceState.topic = practiceTopicSelect.value;
  practiceState.queue = practiceQuestions.filter(function (question) {
    return question.subject === practiceState.subjectId &&
      (practiceState.topic === "all" || question.topic === practiceState.topic);
  });
  practiceState.index = 0;
  practiceState.scoredIds = new Set(); // fresh scoring for this run
  renderPracticeQuestion();
}

function updatePracticeProgressLine() {
  const total = practiceState.queue.length;
  const current = Math.min(practiceState.index + 1, total);
  practiceProgressLine.textContent =
    "Question " + current + " of " + total +
    " · This session — Correct: " + practiceState.sessionCorrect +
    " · Incorrect: " + practiceState.sessionIncorrect;
}

function renderPracticeQuestion() {
  clearElement(practiceArea);
  hide(practiceEndPanel);

  /* End of the queue — show a short summary panel. */
  if (practiceState.index >= practiceState.queue.length) {
    renderPracticeEnd();
    return;
  }

  const question = practiceState.queue[practiceState.index];
  const subject = getSubjectById(question.subject);

  const card = makeElement("article", "card question-card");

  const head = makeElement("div", "question-head");
  head.appendChild(makeElement("span", "subject-chip " + (subject ? subject.pastelClass : ""), subject ? subject.shortName : question.subject));
  head.appendChild(makeElement("span", "topic-chip", question.topic));
  /* Demo labelling is mandatory for these authored examples. */
  head.appendChild(makeElement("span", "badge badge-muted", "Practice example · demo"));
  card.appendChild(head);

  card.appendChild(makeElement("h3", "question-text", question.question));

  /* Radio options grouped in a fieldset/legend. */
  const fieldset = document.createElement("fieldset");
  fieldset.className = "options-fieldset";
  fieldset.appendChild(makeElement("legend", null, "Choose one option"));
  question.options.forEach(function (optionText, optionIndex) {
    const label = makeElement("label", "option");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "practice-option";
    input.value = String(optionIndex);
    label.appendChild(input);
    label.appendChild(makeElement("span", null, optionText));
    fieldset.appendChild(label);
  });
  card.appendChild(fieldset);

  const actions = makeElement("div", "question-actions");
  const submitButton = makeElement("button", "btn btn-primary", "Submit Answer");
  submitButton.type = "button";
  const nextButton = makeElement("button", "btn btn-secondary", "Next Question");
  nextButton.type = "button";
  nextButton.disabled = true;
  actions.appendChild(submitButton);
  actions.appendChild(nextButton);
  card.appendChild(actions);

  const feedback = makeElement("div", "feedback");
  feedback.setAttribute("aria-live", "polite");
  card.appendChild(feedback);

  submitButton.addEventListener("click", function () {
    submitPracticeAnswer(question, fieldset, submitButton, nextButton, feedback);
  });
  nextButton.addEventListener("click", function () {
    practiceState.index += 1;
    renderPracticeQuestion();
  });

  practiceArea.appendChild(card);
  updatePracticeProgressLine();
}

/* FEATURE 3 & FEATURE 6 — validate the selection, then show
   correct/incorrect feedback and a short explanation. */
function submitPracticeAnswer(question, fieldset, submitButton, nextButton, feedback) {
  const selected = fieldset.querySelector("input:checked");

  /* FORM VALIDATION — reject an empty selection with a message. */
  if (!selected) {
    setFeedback(feedback, "err", "Please choose an option before submitting.");
    return;
  }

  /* Prevent scoring the same question twice. */
  if (practiceState.scoredIds.has(question.id)) {
    setFeedback(feedback, "err", "This question has already been scored — choose Next Question to continue.");
    return;
  }

  const isCorrect = Number(selected.value) === question.correctAnswer;
  practiceState.scoredIds.add(question.id);
  if (isCorrect) {
    practiceState.sessionCorrect += 1;
  } else {
    practiceState.sessionIncorrect += 1;
  }
  updateStoredPracticeProgress(isCorrect);

  if (isCorrect) {
    setFeedback(feedback, "ok", "Correct! " + question.explanation);
  } else {
    setFeedback(feedback, "err",
      "Not quite. The correct answer is: " + question.options[question.correctAnswer] + ". " + question.explanation);
  }

  /* Lock the question so the answer cannot be changed or rescored. */
  fieldset.disabled = true;
  submitButton.disabled = true;
  nextButton.disabled = false;
  updatePracticeProgressLine();
}

function renderPracticeEnd() {
  practiceEndSummary.textContent =
    "You have reached the end of this question set. This session: " +
    practiceState.sessionCorrect + " correct, " +
    practiceState.sessionIncorrect + " incorrect. " +
    "Your totals are saved in this browser — see the Results page.";
  show(practiceEndPanel);
}

/* ============================================================
   MOCK TEST MODE
   ============================================================ */

function startMock() {
  mockState.subjectId = mockSubjectSelect.value;
  const pool = practiceQuestions.filter(function (question) {
    return question.subject === mockState.subjectId;
  });

  if (pool.length === 0) {
    setFeedback(mockFeedback, "err", "No questions are available for this subject yet.");
    return;
  }

  mockState.questions = pool.slice(0, MOCK_QUESTION_COUNT);
  mockState.submitted = false;

  clearElement(mockQuestionsContainer);
  clearElement(mockSummary);
  hide(mockSummary);
  setFeedback(mockFeedback, "", "");
  hide(mockConfirmPanel);

  mockState.questions.forEach(function (question, index) {
    mockQuestionsContainer.appendChild(buildMockQuestionFieldset(question, index));
  });

  mockSubmitBtn.hidden = false;
  mockSubmitBtn.disabled = false;
  setFeedback(mockFeedback, "ok",
    "Test started — " + mockState.questions.length + " questions, " +
    MARKS_PER_MOCK_QUESTION + " mark per correct answer, no negative marking. " +
    "Answer all questions, then press Submit test.");
}

function buildMockQuestionFieldset(question, index) {
  const fieldset = makeElement("fieldset", "mock-question options-fieldset");
  fieldset.appendChild(makeElement("legend", null,
    "Question " + (index + 1) + " · " + MARKS_PER_MOCK_QUESTION + " mark" +
    (MARKS_PER_MOCK_QUESTION === 1 ? "" : "s")));
  fieldset.appendChild(makeElement("p", "mock-q-text", question.question));

  question.options.forEach(function (optionText, optionIndex) {
    const label = makeElement("label", "option");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "mock-q-" + index;
    input.value = String(optionIndex);
    label.appendChild(input);
    label.appendChild(makeElement("span", null, optionText));
    fieldset.appendChild(label);
  });
  return fieldset;
}

/* FEATURE 4 — submission, validation and score calculation.
   The confirm step is an inline panel (no browser popups). */
function submitMock(event) {
  event.preventDefault(); // no page reload on submit

  if (mockState.submitted) {
    return; // double submission guard
  }

  /* Collect answers; unanswered questions are recorded as null. */
  const answers = mockState.questions.map(function (question, index) {
    const checked = mockQuestionsContainer.querySelector(
      'input[name="mock-q-' + index + '"]:checked'
    );
    return checked ? Number(checked.value) : null;
  });

  const unanswered = [];
  answers.forEach(function (answer, index) {
    if (answer === null) unanswered.push("Q" + (index + 1));
  });

  /* FORM VALIDATION — an incomplete test is rejected consistently. */
  if (unanswered.length > 0) {
    setFeedback(mockFeedback, "err",
      "Please answer all questions before submitting. Unanswered: " + unanswered.join(", ") + ".");
    hide(mockConfirmPanel);
    return;
  }

  mockConfirmText.textContent =
    "You have answered all " + mockState.questions.length +
    " questions. Submit the test now? Your score will be saved to this browser's local history.";
  show(mockConfirmPanel);
}

function finaliseMockSubmission() {
  if (mockState.submitted) return;

  const answers = mockState.questions.map(function (question, index) {
    const checked = mockQuestionsContainer.querySelector(
      'input[name="mock-q-' + index + '"]:checked'
    );
    return checked ? Number(checked.value) : null;
  });

  let correct = 0;
  answers.forEach(function (answer, index) {
    if (answer === mockState.questions[index].correctAnswer) correct += 1;
  });
  const attempted = answers.filter(function (answer) {
    return answer !== null;
  }).length;
  const incorrect = attempted - correct;

  /* The two formulas the Results page relies on. */
  const accuracy = attempted === 0
    ? 0
    : Math.round((correct / attempted) * 100);
  const score = correct * MARKS_PER_MOCK_QUESTION;
  const maximumScore = mockState.questions.length * MARKS_PER_MOCK_QUESTION;

  const entry = {
    id: "attempt-" + Date.now(),
    subject: getSubjectById(mockState.subjectId).shortName,
    date: new Date().toISOString(),
    totalQuestions: mockState.questions.length,
    attempted: attempted,
    correct: correct,
    incorrect: incorrect,
    score: score,
    maximumScore: maximumScore,
    accuracy: accuracy
  };

  /* Save exactly one history entry (newest first). */
  const history = loadJSON(STORAGE_KEYS.history, []);
  history.unshift(entry);
  saveJSON(STORAGE_KEYS.history, history.slice(0, MAX_HISTORY_ENTRIES));

  mockState.submitted = true;
  mockSubmitBtn.disabled = true;
  hide(mockConfirmPanel);
  mockQuestionsContainer.querySelectorAll("fieldset").forEach(function (fieldset) {
    fieldset.disabled = true; // lock the answers after submission
  });

  renderMockSummary(entry);
}

function renderMockSummary(entry) {
  clearElement(mockSummary);

  const card = makeElement("div", "card question-card");
  card.appendChild(makeElement("h3", null, "Test submitted — result summary"));
  card.appendChild(makeElement("p", "latest-score",
    entry.score + " / " + entry.maximumScore + " marks"));

  const info = makeElement("div", "latest-info");
  info.appendChild(makeElement("p", null, "Subject: " + entry.subject));
  info.appendChild(makeElement("p", null,
    "Attempted: " + entry.attempted + " of " + entry.totalQuestions));
  info.appendChild(makeElement("p", null,
    "Correct: " + entry.correct + " · Incorrect: " + entry.incorrect));
  info.appendChild(makeElement("p", null, "Accuracy: " + entry.accuracy + "%"));
  card.appendChild(info);

  card.appendChild(makeElement("p", "muted small",
    "Saved to local history in this browser (localStorage). Full details are on the Results page."));

  const resultsLink = makeElement("a", "btn btn-secondary", "View results");
  resultsLink.href = "results.html";
  card.appendChild(resultsLink);

  mockSummary.appendChild(card);
  show(mockSummary);
  setFeedback(mockFeedback, "ok", "Score calculated and saved. You can start a new test at any time.");
}

/* ---------- Page initialisation ---------- */
function initPracticePage() {
  populateSubjectSelect(practiceSubjectSelect);
  populateSubjectSelect(mockSubjectSelect);

  /* Support practice.html?subject=MATH links from the Subjects page. */
  const preselect = getQueryParam("subject");
  if (preselect && SUBJECTS.some(function (subject) {
    return subject.id === preselect;
  })) {
    practiceSubjectSelect.value = preselect;
    mockSubjectSelect.value = preselect;
  }

  populateTopicSelect(practiceSubjectSelect.value);

  tabPracticeBtn.addEventListener("click", function () { switchTab("practice"); });
  tabMockBtn.addEventListener("click", function () { switchTab("mock"); });

  practiceSubjectSelect.addEventListener("change", function () {
    populateTopicSelect(practiceSubjectSelect.value);
    startPractice();
  });
  practiceTopicSelect.addEventListener("change", startPractice);
  practiceRestartBtn.addEventListener("click", startPractice);

  mockStartBtn.addEventListener("click", startMock);
  mockForm.addEventListener("submit", submitMock);
  mockConfirmYes.addEventListener("click", finaliseMockSubmission);
  mockConfirmNo.addEventListener("click", function () {
    hide(mockConfirmPanel);
  });

  startPractice();
}

initPracticePage();
