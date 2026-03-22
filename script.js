const questions = [
    {
        q: "2 + 2 = ?",
        a: ["1", "2", "3", "4"],
        correct: 3
    },
    {
        q: "Capital of India?",
        a: ["Delhi", "UP", "Bihar", "Goa"],
        correct: 0
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText =
        questions[index].q;

    let buttons = document.querySelectorAll("#answers button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].innerText =
            questions[index].a[i];
    }
}

function checkAnswer(i) {
    if (i === questions[index].correct) {
        score++;
    }
}

function nextQuestion() {
    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("score").innerText =
            "Score: " + score;
    }
}

loadQuestion();