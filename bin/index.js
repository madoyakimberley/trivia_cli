const readline = require("readline");
const state = require("../src/lib/state");
const { validateAnswer, getProgress } = require("../src/lib/gameLogic");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function startQuiz() {
  console.clear();
  console.log(" Welcome to the JS Trivia Game!");
  console.log("You have 15 seconds per question. Good luck!\n");
  askQuestion();
}

function askQuestion() {
  if (state.currentIndex >= state.questions.length) {
    return endGame();
  }

  const questionObj = state.questions[state.currentIndex];

  console.log(`\nProgress: ${getProgress()}`);
  console.log(`Question: ${questionObj.q}`);
  questionObj.options.forEach((opt, i) => console.log(`${i}: ${opt}`));

  state.timeLeft = 15;
  startTimer();

  rl.question("\nYour selection: ", (input) => {
    stopTimer();

    const result = validateAnswer(input);
    console.log(result.message);

    state.currentIndex++;

    setTimeout(askQuestion, 1500);
  });
}

function startTimer() {
  state.timer = setInterval(() => {
    state.timeLeft--;
    if (state.timeLeft <= 0) {
      stopTimer();
      console.log("\n TIME'S UP!");
      state.currentIndex++;
      askQuestion();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timer) clearInterval(state.timer);
}

function endGame() {
  console.log("\n" + "=".repeat(25));
  console.log(" QUIZ COMPLETE!");
  console.log(`Final Results: ${state.score} out of ${state.questions.length}`);
  console.log("=".repeat(25));
  rl.close();
}

startQuiz();
