function startTimer() {
    let totalTime = 60; // 60 seconds
    const display = document.getElementById("timer");

    const interval = setInterval(() => {
        totalTime -= 1; // update every 1 second
        if (totalTime <= 0) {
            clearInterval(interval);
            displayQuestions(); // restart timer for next question

        } else {
            let minutes = "00";
            let seconds = Math.floor((totalTime));
            display.textContent = `${minutes}.${seconds.toString().padStart(2, "0")}`;
        }
    }, 1000);

}

var score = 0;

var questions = [{ question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyperlinking Text Marking Language"], answer: 0 },
{ question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style Sheets"], answer: 0 },
{ question: "What does JS stand for?", options: ["JavaScript", "JavaSource", "JustScript", "JScript"], answer: 0 },
{ question: "Which company developed JavaScript?", options: ["Netscape", "Microsoft", "Sun Microsystems", "Oracle"], answer: 0 },
{ question: "Which HTML tag is used to define an internal style sheet?", options: ["<style>", "<script>", "<css>", "<stylesheet>"], answer: 0 }];


var questionNumber = 0;

function displayQuestions() {
    document.getElementById("question").textContent = questions[0].question;

    document.getElementById("option1").nextSibling.textContent = questions[0].options[0];
    document.getElementById("option2").nextSibling.textContent = questions[0].options[1];
    document.getElementById("option3").nextSibling.textContent = questions[0].options[2];
    document.getElementById("option4").nextSibling.textContent = questions[0].options[3];

    document.getElementById("quizNumber").textContent = ("Questions " + (questionNumber + 1) + "/" + questions.length);

    startTimer();
}

function nextQuestion() {
    let selectedAnswer = document.querySelector('input[name="option"]:checked');

    if (!selectedAnswer) {
        alert("Please select an answer before proceeding to the next question.");
        return;

    } else{
        
        if (selectedAnswer.value === "option" + (questions[questionNumber].answer + 1)) {
            score += 10;
        }

        selectedAnswer.checked = false;
        questionNumber++;
        if (questionNumber < questions.length) {
            document.getElementById("question").textContent = questions[questionNumber].question;

            document.getElementById("option1").nextSibling.textContent = questions[questionNumber].options[0];
            document.getElementById("option2").nextSibling.textContent = questions[questionNumber].options[1];
            document.getElementById("option3").nextSibling.textContent = questions[questionNumber].options[2];
            document.getElementById("option4").nextSibling.textContent = questions[questionNumber].options[3];

            document.getElementById("quizNumber").textContent = ("Questions " + (questionNumber + 1) + "/" + questions.length);

            startTimer();
        }else if (questionNumber >= questions.length) {
            alert("Quiz Over! Your score is: " + score);

            window.location.href = "index.html";
        }
    }
}

function startQuiz() {
    var name = document.getElementById("playerName").value;
    window.location.href = "quiz.html";
    localStorage.setItem("playerName", name);
}
document.addEventListener("DOMContentLoaded", function() {
    displayQuestions();
    document.getElementById("userName").textContent = localStorage.getItem("playerName");
});








