const state = require("./state");

function validateAnswer(userInput) {
  const currentQuestion = state.questions[state.currentIndex];
  const answerIndex = parseInt(userInput);

  if (answerIndex === currentQuestion.a) {
    state.score++;
    return {
      isCorrect: true,
      message: "✅ Correct! Well done.",
    };
  } else {
    const correctText = currentQuestion.options[currentQuestion.a];
    return {
      isCorrect: false,
      message: `❌ Incorrect. The correct answer was: ${correctText}`,
    };
  }
}

function getProgress() {
  const total = state.questions.length;
  return state.questions
    .map((_, i) => (i <= state.currentIndex ? "●" : "○"))
    .join(" ");
}

module.exports = { validateAnswer, getProgress };
