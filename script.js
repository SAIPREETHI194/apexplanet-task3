/* ---------- IMAGE CAROUSEL ---------- */
const images = [
  "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1016/800/400",
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1024/800/400"
];

let currentIndex = 0;
const carouselImg = document.getElementById("carouselImg");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");

function buildDots() {
  dotsContainer.innerHTML = "";
  images.forEach(function (_, index) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.addEventListener("click", function () {
      currentIndex = index;
      showImage();
    });
    dotsContainer.appendChild(dot);
  });
}

function showImage() {
  carouselImg.src = images[currentIndex];
  const dots = document.querySelectorAll(".dot");
  dots.forEach(function (dot, index) {
    dot.classList.toggle("active", index === currentIndex);
  });
}

prevBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
});

nextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
});

buildDots();
showImage();

/* ---------- INTERACTIVE QUIZ ---------- */
const questions = [
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Data Object Model",
      "Document Object Model",
      "Digital Order Mode",
      "Document Order Method"
    ],
    answer: 1
  },
  {
    question: "Which symbol is used for strict equality in JavaScript?",
    options: ["=", "==", "===", "=>"],
    answer: 2
  },
  {
    question: "Which function is used to select an element by its id?",
    options: [
      "document.getElementById()",
      "document.querySelectorAll()",
      "document.getElementsByTag()",
      "document.findId()"
    ],
    answer: 0
  }
];

let questionIndex = 0;
let score = 0;
let answered = false;

const questionCount = document.getElementById("questionCount");
const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  answered = false;
  feedback.textContent = "";
  nextQuestionBtn.disabled = true;

  const current = questions[questionIndex];
  questionCount.textContent = "Question " + (questionIndex + 1) + " of " + questions.length;
  questionText.textContent = current.question;
  optionsBox.innerHTML = "";

  current.options.forEach(function (optionText, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.addEventListener("click", function () {
      selectAnswer(index);
    });
    optionsBox.appendChild(btn);
  });

  nextQuestionBtn.textContent =
    questionIndex === questions.length - 1 ? "Finish" : "Next";
}

function selectAnswer(selectedIndex) {
  if (answered) {
    return;
  }
  answered = true;

  const correctIndex = questions[questionIndex].answer;
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(function (btn, index) {
    btn.disabled = true;
    if (index === correctIndex) {
      btn.classList.add("correct");
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
    feedback.textContent = "Correct!";
    feedback.style.color = "#1e8e3e";
  } else {
    buttons[selectedIndex].classList.add("wrong");
    feedback.textContent = "Wrong answer.";
    feedback.style.color = "#d93025";
  }

  nextQuestionBtn.disabled = false;
}

nextQuestionBtn.addEventListener("click", function () {
  questionIndex++;
  if (questionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreText.textContent = "Your score: " + score + " / " + questions.length;
}

restartBtn.addEventListener("click", function () {
  questionIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();

/* ---------- FETCH DATA FROM API ---------- */
const jokeBtn = document.getElementById("jokeBtn");
const jokeSetup = document.getElementById("jokeSetup");
const jokePunchline = document.getElementById("jokePunchline");

async function getJoke() {
  jokeSetup.textContent = "Loading...";
  jokePunchline.textContent = "";

  try {
    const response = await fetch(
      "https://official-joke-api.appspot.com/random_joke"
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    jokeSetup.textContent = data.setup;
    jokePunchline.textContent = data.punchline;
  } catch (error) {
    jokeSetup.textContent = "Could not load a joke. Check your internet and try again.";
    jokePunchline.textContent = "";
  }
}

jokeBtn.addEventListener("click", getJoke);
getJoke();