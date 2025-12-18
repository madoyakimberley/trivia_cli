const state = {
  currentIndex: 0,
  score: 0,
  timeLeft: 15,
  timer: null,

  questions: [
    {
      q: "Which symbol is used for comments in JS?",
      options: ["//", "/*", "#"],
      a: 0,
    },
    {
      q: "What does DOM stand for?",
      options: [
        "Document Object Model",
        "Data Object Model",
        "Document Oriented Model",
      ],
      a: 0,
    },
    {
      q: "Which method joins array elements into a string?",
      options: ["pop()", "shift()", "join()"],
      a: 2,
    },
    { q: "Is JavaScript case-sensitive?", options: ["Yes", "No"], a: 0 },
    {
      q: "Which company developed JavaScript?",
      options: ["Microsoft", "Netscape", "Google"],
      a: 1,
    },
    {
      q: "Which symbol represents an array in JavaScript?",
      options: ["[]", "{}", "()"],
      a: 0,
    },
  ],
};

module.exports = state;
