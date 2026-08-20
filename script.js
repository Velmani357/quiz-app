const questions = [
    {
        question: "What is the capital of India?",
        options: ["Chennai", "Mumbai", "New Delhi", "Kolkata"],
        answer: "New Delhi"
    },
    {
        question: "Which language is used to create web pages?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Unit",
            "Control Processing Unit"
        ],
        answer: "Central Processing Unit"
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {

    document.getElementById("question").innerText =
        questions[currentQuestion].question;

    let options = document.getElementById("options");

    options.innerHTML = "";

    questions[currentQuestion].options.forEach(function(option) {

        let button = document.createElement("button");

        button.innerText = option;

        button.onclick = function() {

            if (option === questions[currentQuestion].answer) {
                score++;
            }

            document.querySelectorAll("#options button").forEach(function(btn) {
                btn.disabled = true;
            });
        };

        options.appendChild(button);
    });
}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        document.getElementById("question").innerText = "Quiz Completed!";

        document.getElementById("options").innerHTML = "";

        document.getElementById("nextBtn").style.display = "none";

        document.getElementById("result").innerText =
            "Your Score: " + score + " / " + questions.length;
    }
}

loadQuestion();