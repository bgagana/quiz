const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: "Paris"
  },
  {
    question: "Which language is used for web development?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML"
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: "William Shakespeare"
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const restartBtn = document.getElementById('restart-btn');

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add('hide');
  nextBtn.innerText = 'Next Question';
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestionIndex];
  questionEl.innerText = q.question;
  optionsEl.innerHTML = '';
  nextBtn.style.display = 'none'; // Hide Next button until an option is selected

  q.options.forEach(option => {
    const button = document.createElement('button');
    button.innerText = option;
    button.addEventListener('click', selectOption);
    optionsEl.appendChild(button);
  });
}

function selectOption(e) {
  const selected = e.target.innerText;
  const correct = questions[currentQuestionIndex].answer;

  // Disable all buttons after selecting
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);

  if (selected === correct) {
    score++;
    e.target.classList.add('correct');
  } else {
    e.target.classList.add('wrong');
    // Highlight correct answer
    Array.from(optionsEl.children).forEach(btn => {
      if (btn.innerText === correct) btn.classList.add('correct');
    });
  }

  nextBtn.style.display = 'block'; // Show Next button
}

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.innerText = '';
  optionsEl.innerHTML = '';
  resultContainer.classList.remove('hide');
  scoreEl.innerText = score;
  totalEl.innerText = questions.length;
  nextBtn.innerText = 'Play Again';
}

restartBtn.addEventListener('click', startQuiz);

// Start the quiz on page load
startQuiz();
