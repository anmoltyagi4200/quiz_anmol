
// Questions stored in an array of objects

const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used for styling a website?",
        options: [
            "HTML",
            "CSS",
            "Java",
            "C++"
        ],
        answer: 1
    },

    {
        question: "Which language is used to make a website interactive?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },

    {
        question: "Which tag is used to create a paragraph in HTML?",
        options: [
            "<h1>",
            "<p>",
            "<br>",
            "<div>"
        ],
        answer: 1
    },

    {
        question: "Which property changes the background color in CSS?",
        options: [
            "font-size",
            "text-align",
            "background-color",
            "margin"
        ],
        answer: 2
    }

];


// Variables

let currentQuestion = 0;

let score = 0;

let selectedAnswers = [];


// Getting HTML elements

const questionNumber = document.getElementById("question-number");

const questionText = document.getElementById("question");

const optionsBox = document.getElementById("options");

const scoreText = document.getElementById("score");

const feedback = document.getElementById("feedback");

const prevButton = document.getElementById("prev-btn");

const nextButton = document.getElementById("next-btn");

const resultBox = document.getElementById("result");

const finalScore = document.getElementById("final-score");

const restartButton = document.getElementById("restart-btn");


// Function to display questions

function showQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    questionText.textContent = current.question;

    optionsBox.innerHTML = "";

    feedback.textContent = "";

    // Create answer buttons

    current.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.textContent = option;

        button.className = "option";

        // Check if answer was already selected

        if (selectedAnswers[currentQuestion] !== undefined) {

            button.disabled = true;

            if (index === current.answer) {
                button.classList.add("correct");
            }

            else if (index === selectedAnswers[currentQuestion]) {
                button.classList.add("wrong");
            }

        }

        // Add click event

        button.addEventListener("click", function() {

            checkAnswer(index);

        });

        optionsBox.appendChild(button);

    });


    // Update score

    calculateScore();

    scoreText.textContent = "Score: " + score;

    // Previous button

    prevButton.disabled = currentQuestion === 0;

    // Next button text

    if (currentQuestion === questions.length - 1) {

        nextButton.textContent = "Finish Quiz";

    }

    else {

        nextButton.textContent = "Next";

    }

    // Show feedback for previously answered question

    if (selectedAnswers[currentQuestion] !== undefined) {

        if (selectedAnswers[currentQuestion] === current.answer) {

            feedback.textContent = "Correct Answer!";

            feedback.style.color = "green";

        }

        else {

            feedback.textContent = "Incorrect Answer!";

            feedback.style.color = "red";

        }

    }

}


// Function to check answer

function checkAnswer(selectedIndex) {

    selectedAnswers[currentQuestion] = selectedIndex;

    showQuestion();

}


// Function to calculate score

function calculateScore() {

    score = 0;

    questions.forEach(function(question, index) {

        if (selectedAnswers[index] === question.answer) {

            score++;

        }

    });

}


// Next button event

nextButton.addEventListener("click", function() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    }

    else {

        showResult();

    }

});


// Previous button event

prevButton.addEventListener("click", function() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

});


// Function to display final result

function showResult() {

    calculateScore();

    questionNumber.classList.add("hidden");

    questionText.classList.add("hidden");

    optionsBox.classList.add("hidden");

    feedback.classList.add("hidden");

    prevButton.classList.add("hidden");

    nextButton.classList.add("hidden");

    resultBox.classList.remove("hidden");

    finalScore.textContent =
        "Your Score is " + score + " out of " + questions.length;

    scoreText.textContent = "Final Score: " + score;

}


// Restart button event

restartButton.addEventListener("click", function() {

    currentQuestion = 0;

    score = 0;

    selectedAnswers = [];

    questionNumber.classList.remove("hidden");

    questionText.classList.remove("hidden");

    optionsBox.classList.remove("hidden");

    feedback.classList.remove("hidden");

    prevButton.classList.remove("hidden");

    nextButton.classList.remove("hidden");

    resultBox.classList.add("hidden");

    showQuestion();

});


// Start the quiz

showQuestion();
