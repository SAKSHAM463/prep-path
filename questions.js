/* ============================================================
   PrepPath — questions.js
   The practice / mock-test question bank.

   IMPORTANT — sourceType: "demo"
   Every question below is a newly authored practice example
   written for PrepPath. None of them are transcribed from the
   supplied paper scans, so none of them may ever be presented
   as previous-year questions. The UI labels them
   "Practice example · demo" at all times.

   5 questions per subject × 5 subjects = 25 questions total
   (the project spec asks for roughly 3–5 per subject).
   The mock test takes the first 5 questions of a subject.
   ============================================================ */

"use strict";

const practiceQuestions = [
  /* ---------------- DLD — Digital Logic Design (demo) ---------------- */
  {
    id: "DLD-PRACTICE-001",
    subject: "DLD",
    topic: "Number Systems",
    question: "What is the decimal equivalent of the binary number 1011?",
    options: ["11", "13", "9", "15"],
    correctAnswer: 0,
    explanation: "1011 in binary = 8 + 0 + 2 + 1 = 11 in decimal.",
    sourceType: "demo"
  },
  {
    id: "DLD-PRACTICE-002",
    subject: "DLD",
    topic: "Logic Gates",
    question: "Which of the following gates is called a universal gate?",
    options: ["AND", "OR", "NAND", "XOR"],
    correctAnswer: 2,
    explanation: "NAND (and NOR) gates can be combined to implement any Boolean function, so they are called universal gates.",
    sourceType: "demo"
  },
  {
    id: "DLD-PRACTICE-003",
    subject: "DLD",
    topic: "Boolean Algebra",
    question: "Simplify the Boolean expression A + A·B.",
    options: ["A", "B", "A + B", "A·B"],
    correctAnswer: 0,
    explanation: "By the absorption law, A + A·B = A.",
    sourceType: "demo"
  },
  {
    id: "DLD-PRACTICE-004",
    subject: "DLD",
    topic: "Sequential Circuits",
    question: "How many flip-flops are needed to store one byte of data?",
    options: ["1", "4", "8", "16"],
    correctAnswer: 2,
    explanation: "One flip-flop stores one bit, and one byte has 8 bits, so 8 flip-flops are needed.",
    sourceType: "demo"
  },
  {
    id: "DLD-PRACTICE-005",
    subject: "DLD",
    topic: "Number Systems",
    question: "What is the binary equivalent of the decimal number 10?",
    options: ["1010", "1100", "1001", "1111"],
    correctAnswer: 0,
    explanation: "10 = 8 + 2, which is 1010 in binary.",
    sourceType: "demo"
  },

  /* ---------------- CP — Computer Programming (demo) ---------------- */
  {
    id: "CP-PRACTICE-001",
    subject: "CP",
    topic: "Strings",
    question: "Which header file must be included in C++ to use string functions such as strlen()?",
    options: ["iostream", "cstring", "cmath", "cstdlib"],
    correctAnswer: 1,
    explanation: "strlen() and the other C-style string functions are declared in <cstring> (also written as string.h).",
    sourceType: "demo"
  },
  {
    id: "CP-PRACTICE-002",
    subject: "CP",
    topic: "Pointers",
    question: "Which operator is used to access a structure member through a pointer in C++?",
    options: [". (dot)", "-> (arrow)", "* (asterisk)", "& (ampersand)"],
    correctAnswer: 1,
    explanation: "The arrow operator (->) accesses a member of a structure or object through its pointer.",
    sourceType: "demo"
  },
  {
    id: "CP-PRACTICE-003",
    subject: "CP",
    topic: "Operators",
    question: "What does cout << 5 / 2 print when both operands are integers?",
    options: ["2.5", "2", "3", "Compiler error"],
    correctAnswer: 1,
    explanation: "Integer division truncates the result, so 5 / 2 evaluates to 2.",
    sourceType: "demo"
  },
  {
    id: "CP-PRACTICE-004",
    subject: "CP",
    topic: "File Handling",
    question: "Which file mode opens a file for writing while keeping existing content and adding new data at the end?",
    options: ["ios::in", "ios::out", "ios::app", "ios::trunc"],
    correctAnswer: 2,
    explanation: "ios::app opens the file in append mode: all writes go to the end and existing content is preserved.",
    sourceType: "demo"
  },
  {
    id: "CP-PRACTICE-005",
    subject: "CP",
    topic: "Member Functions",
    question: "Which operator is used to define a member function outside its class in C++?",
    options: [":: (scope resolution)", ". (dot)", "-> (arrow)", ": (colon)"],
    correctAnswer: 0,
    explanation: "The scope resolution operator (::) links the function definition to its class, e.g. void Student::show().",
    sourceType: "demo"
  },

  /* ---------------- WEB — Web Technology (demo) ---------------- */
  {
    id: "WEB-PRACTICE-001",
    subject: "WEB",
    topic: "HTML Basics",
    question: "Which HTML element defines the most important heading on a page?",
    options: ["<h6>", "<head>", "<h1>", "<title>"],
    correctAnswer: 2,
    explanation: "<h1> is the highest-level heading; <h6> is the lowest, and <head> and <title> are metadata elements.",
    sourceType: "demo"
  },
  {
    id: "WEB-PRACTICE-002",
    subject: "WEB",
    topic: "CSS Basics",
    question: "Which CSS property changes the text colour of an element?",
    options: ["background-color", "color", "font-style", "text-align"],
    correctAnswer: 1,
    explanation: "The color property sets the foreground (text) colour; background-color paints behind the text.",
    sourceType: "demo"
  },
  {
    id: "WEB-PRACTICE-003",
    subject: "WEB",
    topic: "DOM Manipulation",
    question: "Which JavaScript method selects an element by its id attribute?",
    options: ["document.querySelectorAll()", "document.getElementById()", "document.getElementsByClassName()", "document.write()"],
    correctAnswer: 1,
    explanation: "document.getElementById(\"...\") returns the single element whose id matches the given string.",
    sourceType: "demo"
  },
  {
    id: "WEB-PRACTICE-004",
    subject: "WEB",
    topic: "XML",
    question: "Which technology uses user-defined tags to store and transport structured data?",
    options: ["HTML", "CSS", "XML", "HTTP"],
    correctAnswer: 2,
    explanation: "XML is a self-describing, tag-based data format in which the author defines the tags.",
    sourceType: "demo"
  },
  {
    id: "WEB-PRACTICE-005",
    subject: "WEB",
    topic: "HTML Forms",
    question: "Which HTML element creates a multi-line text input?",
    options: ['<input type="text">', "<textarea>", "<select>", "<label>"],
    correctAnswer: 1,
    explanation: "<textarea> allows several lines of text; <input type=\"text\"> accepts a single line only.",
    sourceType: "demo"
  },

  /* ---------------- MATH — Mathematics (demo) ---------------- */
  {
    id: "MATH-PRACTICE-001",
    subject: "MATH",
    topic: "Calculus",
    question: "What is the derivative of xⁿ with respect to x?",
    options: ["n·xⁿ⁻¹", "xⁿ", "n·xⁿ", "xⁿ⁺¹"],
    correctAnswer: 0,
    explanation: "By the power rule, d/dx(xⁿ) = n·xⁿ⁻¹.",
    sourceType: "demo"
  },
  {
    id: "MATH-PRACTICE-002",
    subject: "MATH",
    topic: "Probability",
    question: "If events A and B are independent, then P(A ∩ B) equals:",
    options: ["P(A) + P(B)", "P(A) × P(B)", "P(A) − P(B)", "P(A) ÷ P(B)"],
    correctAnswer: 1,
    explanation: "For independent events, the probability that both occur is the product of their probabilities.",
    sourceType: "demo"
  },
  {
    id: "MATH-PRACTICE-003",
    subject: "MATH",
    topic: "Series",
    question: "A Maclaurin series expands a function about which point?",
    options: ["x = 1", "x = 0", "x = −1", "x = e"],
    correctAnswer: 1,
    explanation: "A Maclaurin series is a Taylor series centred at x = 0.",
    sourceType: "demo"
  },
  {
    id: "MATH-PRACTICE-004",
    subject: "MATH",
    topic: "Statistics",
    question: "What is the mode of the data set {2, 3, 3, 5, 7}?",
    options: ["2", "3", "5", "7"],
    correctAnswer: 1,
    explanation: "The mode is the most frequent value; 3 appears twice while the others appear once.",
    sourceType: "demo"
  },
  {
    id: "MATH-PRACTICE-005",
    subject: "MATH",
    topic: "Calculus",
    question: "Which of the following equals ∫ 1/x dx?",
    options: ["ln|x| + C", "x + C", "−1/x² + C", "eˣ + C"],
    correctAnswer: 0,
    explanation: "The integral of 1/x is the natural logarithm of |x|, plus a constant of integration.",
    sourceType: "demo"
  },

  /* ---------------- BS — Business Systems (demo) ---------------- */
  {
    id: "BS-PRACTICE-001",
    subject: "BS",
    topic: "Digital Marketing",
    question: "Which of the following is a digital marketing channel?",
    options: ["Search engine marketing", "Handwritten notice boards", "Telegrams", "Fax broadcasts"],
    correctAnswer: 0,
    explanation: "Search engine marketing promotes products through search engines — a digital channel.",
    sourceType: "demo"
  },
  {
    id: "BS-PRACTICE-002",
    subject: "BS",
    topic: "Business Ownership",
    question: "A sole proprietorship is owned and managed by:",
    options: ["Two or more partners", "A single person", "A board of directors", "The government"],
    correctAnswer: 1,
    explanation: "A sole proprietorship is a business owned, financed and managed by one individual.",
    sourceType: "demo"
  },
  {
    id: "BS-PRACTICE-003",
    subject: "BS",
    topic: "Consumer Behaviour",
    question: "Consumer behaviour mainly studies:",
    options: [
      "How consumers select, buy, use and dispose of goods",
      "How banks decide interest rates",
      "How shares are traded on stock exchanges",
      "How factories are designed"
    ],
    correctAnswer: 0,
    explanation: "Consumer behaviour studies the process individuals follow when choosing and using products and services.",
    sourceType: "demo"
  },
  {
    id: "BS-PRACTICE-004",
    subject: "BS",
    topic: "Entrepreneurship",
    question: "An entrepreneur is best described as a person who:",
    options: [
      "Organises a business venture and takes its risks",
      "Works only as a salaried employee",
      "Audits company accounts",
      "Avoids all business risk"
    ],
    correctAnswer: 0,
    explanation: "An entrepreneur organises and runs a business venture while bearing its risks in the hope of profit.",
    sourceType: "demo"
  },
  {
    id: "BS-PRACTICE-005",
    subject: "BS",
    topic: "Marketing",
    question: "The traditional marketing mix is often summarised as the:",
    options: [
      "4 Ps: Product, Price, Place, Promotion",
      "3 Rs: Read, Write, Recite",
      "5 Ws: Who, What, When, Where, Why",
      "2 Cs: Cost and Credit"
    ],
    correctAnswer: 0,
    explanation: "The classic marketing mix consists of the four Ps: Product, Price, Place and Promotion.",
    sourceType: "demo"
  }
];
