/* ============================================================
   PrepPath — pyq-data.js
   Subject list + paper metadata + question rows for the PYQ Bank.

   ================= DATA INTEGRITY RULES =====================
   - Transcribe only what is readable in the source scan.
   - Keep the ORIGINAL wording; never silently fix, complete or
     paraphrase question text.
   - Anything uncertain is flagged with a "*Note" field below
     (NEEDS_VERIFICATION) — values are never guessed.
   - No BL/CO values, exam years, instruction lines or marks are
     invented. Missing values are null / "—" and rendered as
     "not verified" or "—".
   - sourceStatus is "needs-verification" for every paper below:
     each must be re-checked against its original image before it
     may be relabelled "verified".
   - The `questions` arrays currently hold clearly-labelled SAMPLE
     rows that only demonstrate the paper-table layout (sub-parts,
     marks columns, OR alternatives, embedded data tables). They
     are NOT transcriptions and are flagged as such in the UI.
     Replace them with verified transcriptions from the scans.

   NOTE: 7022.jpg ("Universal Human Values & Professional Ethics")
   is deliberately NOT catalogued here — it is not one of the five
   requested subjects and must not be filed under Business Systems.
   ============================================================ */

"use strict";

/* The five exact subject labels requested for the project. */
const SUBJECTS = [
  {
    id: "DLD",
    shortName: "DLD",
    name: "Digital Logic Design",
    pastelClass: "subject-dld",
    paperAvailability: "not-yet-uploaded"
  },
  {
    id: "CP",
    shortName: "CP",
    name: "Computer Programming",
    pastelClass: "subject-cp",
    paperAvailability: "source-available"
  },
  {
    id: "WEB",
    shortName: "Web Tech",
    name: "Web Technology",
    pastelClass: "subject-web",
    paperAvailability: "not-yet-uploaded"
  },
  {
    id: "MATH",
    shortName: "MATH",
    name: "Mathematics",
    pastelClass: "subject-math",
    paperAvailability: "source-available"
  },
  {
    id: "BS",
    shortName: "BS",
    name: "Business Systems",
    pastelClass: "subject-bs",
    paperAvailability: "source-available"
  }
];

function getSubjectById(id) {
  return SUBJECTS.find(function (subject) {
    return subject.id === id;
  }) || null;
}

function getPaperById(id) {
  return papers.find(function (paper) {
    return paper.id === id;
  }) || null;
}

/* ------------------------------------------------------------
   Paper records.
   Metadata below comes from the supplied source-mapping notes;
   every record still needs manual checking against its scan,
   which is why sourceStatus is "needs-verification".
   year: null means "no exam year clearly visible" — the UI shows
   "Year not verified" rather than guessing a year.
   ------------------------------------------------------------ */
const papers = [
  /* ----------------------------------------------------------
     Source: 7025.jpg — candidate source for Business Systems.
     Course title appears as "Introduction to CSBS"; the original
     wording is retained and flagged for manual verification.
     ---------------------------------------------------------- */
  {
    id: "BS-SEM1-SET-B",
    subject: "BS",
    subjectName: "Business Systems",
    courseTitle: "Introduction to CSBS",
    courseTitleNote: "Candidate course title read from the scan — keep the original wording and verify against 7025.jpg.",
    courseCode: "3025101",
    courseCodeNote: "Read from a low-quality scan — verify against 7025.jpg.",
    semester: "Semester I",
    year: null,
    set: "Set B",
    duration: "1.5 Hours",
    maximumMarks: 25,
    sourceFile: "7025.jpg",
    sourceStatus: "needs-verification",
    topicsCovered: "Business organisation, marketing, customer behaviour, technology, digital marketing and entrepreneurship (summary read from the scan).",
    instructionLine: null, // no instruction line has been transcribed yet
    questions: [
      /* SAMPLE rows — replace with verified transcriptions. */
      {
        number: "1",
        alternativeGroup: null,
        parts: [
          {
            label: "a",
            text: "Define business organisation and explain its main characteristics.",
            marks: 2.5,
            bl: "—",
            co: "—"
          },
          {
            label: "b",
            text: "Explain the factors that influence consumer behaviour.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "2",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Describe the role of technology in modern business operations.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "3",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Explain the concept of digital marketing and list its advantages.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "4",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Explain the qualities of a successful entrepreneur.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "5",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Explain the different types of business ownership with examples.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      }
    ]
  },

  /* ----------------------------------------------------------
     Source: 7024.jpg — candidate source for Computer Programming.
     Question wording and OR alternatives must be verified from
     the original scan before transcription.
     ---------------------------------------------------------- */
  {
    id: "CP-SEM1-SET-A",
    subject: "CP",
    subjectName: "Computer Programming",
    courseTitle: "Computer Programming",
    courseTitleNote: null,
    courseCode: "3025102",
    courseCodeNote: "Read from a low-quality scan — verify against 7024.jpg.",
    semester: "Semester I",
    year: null,
    set: "Set A",
    duration: "1.5 Hours",
    maximumMarks: 25,
    sourceFile: "7024.jpg",
    sourceStatus: "needs-verification",
    topicsCovered: "C++ string functions, pointers, file modes, member functions, digit reversal, structures, functions and text-file reading (summary read from the scan).",
    instructionLine: null,
    questions: [
      /* SAMPLE rows — replace with verified transcriptions. */
      {
        number: "1",
        alternativeGroup: null,
        parts: [
          {
            label: "a",
            text: "Explain any three string handling functions in C++ with suitable examples.",
            marks: 2.5,
            bl: "—",
            co: "—"
          },
          {
            label: "b",
            text: "Write a short note on the use of pointers in C++.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "2",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Differentiate between the file modes ios::in, ios::out and ios::app.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "3",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Define a structure in C++. Write a program to store and display a student's details using structures.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "4",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Write a program in C++ to reverse the digits of a given integer.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      }
    ]
  },

  /* ----------------------------------------------------------
     Source: 7023.jpg — candidate source for MATH.
     The course-code line is visually difficult: two readings are
     possible, so both are recorded and flagged NEEDS_VERIFICATION.
     ---------------------------------------------------------- */
  {
    id: "MATH-MC-SEM1-SET-B",
    subject: "MATH",
    subjectName: "Mathematics",
    courseTitle: "Matrices and Calculus",
    courseTitleNote: null,
    courseCode: "30251105 / 34251105",
    courseCodeNote: "The course-code line is visually difficult — two readings possible; verify against 7023.jpg.",
    semester: "Semester I",
    year: null,
    set: "Set B",
    duration: "1.5 Hours",
    maximumMarks: 25,
    sourceFile: "7023.jpg",
    sourceStatus: "needs-verification",
    topicsCovered: "Derivatives, total differential, Maclaurin series, extrema and partial derivatives (summary read from the scan).",
    instructionLine: null,
    questions: [
      /* SAMPLE rows — replace with verified transcriptions. */
      {
        number: "1",
        alternativeGroup: null,
        parts: [
          {
            label: "a",
            text: "If y = x³ sin x, find dy/dx.",
            marks: 2.5,
            bl: "—",
            co: "—"
          },
          {
            label: "b",
            text: "Find the total differential of u = x²y + y²z.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "2",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Expand f(x) = eˣ about x = 0 up to three terms using the Maclaurin series.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "3",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Find the extrema of the function f(x, y) = x² + y² − 4x + 2y.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "4",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Find the first-order partial derivatives of u = x² + 2xy + y².",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      }
    ]
  },

  /* ----------------------------------------------------------
     Source: 7021.jpg — candidate source for MATH.
     The exact course code and semester/year details need
     verification against the original scan.
     ---------------------------------------------------------- */
  {
    id: "MATH-PRP-SEM1-SET-A",
    subject: "MATH",
    subjectName: "Mathematics",
    courseTitle: "Probability and Random Process",
    courseTitleNote: null,
    courseCode: "30251204 / 34251204",
    courseCodeNote: "Two readings possible — verify the exact course code and semester/year details against 7021.jpg.",
    semester: "Semester I",
    year: null,
    set: "Set A",
    duration: "1.5 Hours",
    maximumMarks: 25,
    sourceFile: "7021.jpg",
    sourceStatus: "needs-verification",
    topicsCovered: "Mean, mode and median, variance and standard deviation, probability, regression, skewness, exponential curve fitting and rank correlation (summary read from the scan).",
    instructionLine: null,
    questions: [
      /* SAMPLE rows — replace with verified transcriptions.
         Question 1 carries an embedded frequency table to
         demonstrate how tabular data inside a question is
         rendered (see buildDataTable in js/pyq.js). */
      {
        number: "1",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Define mean, median and mode. Calculate the mean of the frequency distribution given in Table 1.",
            marks: 2.5,
            bl: "—",
            co: "—",
            table: {
              headers: ["Marks obtained (x)", "3", "5", "7", "9", "11"],
              rows: [
                ["Number of students (f)", "4", "6", "5", "3", "2"]
              ]
            }
          }
        ]
      },
      {
        number: "2",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Using the data in Table 1 (Question 1), calculate the variance and standard deviation.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "3",
        alternativeGroup: null,
        parts: [
          {
            label: "",
            text: "Two coins are tossed simultaneously. Find the probability of getting at least one head.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "4",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "Explain Spearman's rank correlation coefficient and write its formula.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      },
      {
        number: "5",
        alternativeGroup: "OR-1",
        parts: [
          {
            label: "",
            text: "A bag contains 4 red and 6 black balls. Two balls are drawn one after the other without replacement. Find the probability that both balls are red.",
            marks: 2.5,
            bl: "—",
            co: "—"
          }
        ]
      }
    ]
  }
];
