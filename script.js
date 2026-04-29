const questionEl = document.getElementById('question');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');
const answerForm = document.getElementById('answerForm');
const answerInput = document.getElementById('answerInput');

const operations = ['+', '-', '*'];

let score = 0;
let currentQuestion = null;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildQuestion() {
  const a = randomInt(1, 12);
  const b = randomInt(1, 12);
  const op = operations[randomInt(0, operations.length - 1)];

  let answer;
  if (op === '+') answer = a + b;
  if (op === '-') answer = a - b;
  if (op === '*') answer = a * b;

  return {
    text: `${a} ${op} ${b} = ?`,
    answer,
  };
}

function showQuestion() {
  currentQuestion = buildQuestion();
  questionEl.textContent = currentQuestion.text;
}

function setFeedback(message, type) {
  feedbackEl.textContent = message;
  feedbackEl.classList.remove('correct', 'incorrect');
  if (type) {
    feedbackEl.classList.add(type);
  }
}

function updateScore() {
  scoreEl.textContent = `Score: ${score}`;
}

answerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const guess = Number(answerInput.value);

  if (!Number.isFinite(guess)) {
    setFeedback('Please enter a valid number.', 'incorrect');
    return;
  }

  if (guess === currentQuestion.answer) {
    score += 1;
    setFeedback('Correct! Great job.', 'correct');
  } else {
    setFeedback(`Not quite. The answer was ${currentQuestion.answer}.`, 'incorrect');
  }

  updateScore();
  answerInput.value = '';
  answerInput.focus();
  showQuestion();
});

updateScore();
showQuestion();
answerInput.focus();
