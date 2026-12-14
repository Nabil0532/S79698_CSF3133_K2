const questions = [
    {
        question: "Which HTML tag is used to define the largest heading?",
        options: ["<head>", "<h6>", "<h1>", "<header>"],
        answer: "<h1>"
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: "font-size"
    },
    {
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: ["getElementById()", "querySelectorAll()", "getElementsByClass()", "selectById()"],
        answer: "getElementById()"
    },
    {
        question: "Which semantic HTML tag is typically used to represent the bottom section of a page?",
        options: ["<bottom>", "<section>", "<aside>", "<footer>"],
        answer: "<footer>"
    },
    {
        question: "Which keyword is used to declare a block-scoped variable that can be reassigned in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: "let"
    }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 15;
let answerSubmitted = false;

const quizSection = document.getElementById("quiz-section");
const questionNumberEl = document.getElementById("question-number");
const timeLeftEl = document.getElementById("time-left");
const questionTextEl = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const feedbackSection = document.getElementById("feedback-section");
const feedbackText = document.getElementById("feedback-text");
const scoreDisplay = document.getElementById("score-display");
const restartBtn = document.getElementById("restart-btn");

function shuffleQuestions() {
    shuffledQuestions = [...questions];
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timeLeftEl.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (!answerSubmitted) {
                answerSubmitted = true;
                disableOptions();
                submitBtn.disabled = true;
                nextBtn.disabled = false;
                feedbackSection.className = "feedback-incorrect";
                feedbackText.textContent = `Time's up! The correct answer is: ${shuffledQuestions[currentQuestionIndex].answer}`;
            }
        }
    }, 1000);
}

function displayQuestion() {
    answerSubmitted = false;
    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionTextEl.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quiz-option";
        radio.value = option;
        radio.id = `option-${index}`;

        const span = document.createElement("span");
        span.textContent = option;

        label.appendChild(radio);
        label.appendChild(span);
        optionsContainer.appendChild(label);
    });

    feedbackSection.className = "hidden";
    feedbackText.textContent = "";
    submitBtn.disabled = false;
    nextBtn.disabled = true;
}

function disableOptions() {
    const inputs = optionsContainer.querySelectorAll("input[type='radio']");
    inputs.forEach(input => {
        input.disabled = true;
    });
}

function checkAnswer() {
    const selectedOption = document.querySelector("input[name='quiz-option']:checked");

    if (!selectedOption) {
        feedbackSection.className = "feedback-incorrect";
        feedbackText.textContent = "Please select an answer before submitting.";
        return;
    }

    clearInterval(timerInterval);
    answerSubmitted = true;
    disableOptions();
    submitBtn.disabled = true;
    nextBtn.disabled = false;

    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;

    if (selectedOption.value === correctAnswer) {
        score++;
        feedbackSection.className = "feedback-correct";
        feedbackText.textContent = "Correct!";
    } else {
        feedbackSection.className = "feedback-incorrect";
        feedbackText.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
    }
}

function nextQuestion() {
    clearInterval(timerInterval);
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        quizSection.classList.add("hidden");
        feedbackSection.className = "hidden";
        scoreDisplay.textContent = `Quiz Finished! Your Final Score: ${score} / ${shuffledQuestions.length}`;
        restartBtn.classList.remove("hidden");
    }
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizSection.classList.remove("hidden");
    restartBtn.classList.add("hidden");
    scoreDisplay.textContent = "Complete the quiz to view your final score.";
    shuffleQuestions();
    displayQuestion();
    startTimer();
}

submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

startQuiz();