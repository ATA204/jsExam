

class Questions {
    constructor(QuestionId, Question, Answer1, Answer2, Answer3, Correct) {
        this.Questionid = QuestionId;
        this.Question = Question;
        this.Answer1 = Answer1;
        this.Answer2 = Answer2;
        this.Answer3 = Answer3;
        this.Correct = Correct;
    }
}
let myQuestions = [
    ["q1", "what is HTML?", "hyber text markup language", "hyber text markdown language", "hyber text mookup language", "hyber text markup language"],
    ["q2", "what is CSS?", "cascading style sheets", "cascading style sheep", "cascading style sheet", "cascading style sheets"],
    ["q3", "what is JS?", "java script", "java sheep", "java sheet", "java script"]
]

function displayQuestions() {
    let ourQues = ''
    for (let i = 0; i < myQuestions.length; i++) {
        let q = new Questions(myQuestions[i][0], myQuestions[i][1], myQuestions[i][2], myQuestions[i][3], myQuestions[i][4], myQuestions[i][5])
        console.log(q);

        ourQues += `
            <div class="Question">
            <h2>${q.Questionid}: ${q.Question}</h2>
            <input type="radio" name="${q.Questionid}" value="${q.Answer1}">${q.Answer1}
            <input type="radio" name="${q.Questionid}" value="${q.Answer2}">${q.Answer2}
            <input type="radio" name="${q.Questionid}" value="${q.Answer3}">${q.Answer3}
            </div>
`

    }
    document.querySelector('#Questions').innerHTML = ourQues
}
displayQuestions()

function checkScore() {
    let score = 0;
    for (let i = 0; i < myQuestions.length; i++) {
        let q = new Questions(myQuestions[i][0], myQuestions[i][1], myQuestions[i][2], myQuestions[i][3], myQuestions[i][4], myQuestions[i][5]);
        let selected = document.querySelector(`input[name='${q.Questionid}']:checked`);
        let userAnswer = selected ? selected.value : null;
        if (userAnswer == q.Correct) {
            score++;
        }
    }
    document.querySelector('#Exam').classList.add('d-none');
    document.querySelector('#Score').classList.remove('d-none');
    document.querySelector('#Score').innerHTML = `Your Score is ${score} / ${myQuestions.length}`;
    document.getElementById('timer').classList.add('d-none');
    document.querySelector('#time').innerHTML='Time Over';
}

document.querySelector('#examForm').addEventListener('submit', function (e) {
    e.preventDefault();
    checkScore();

})

document.getElementById('timer').innerHTML =
    5 + ":" + 0;
startTimer();


function startTimer() {
    var presentTime = document.getElementById('timer').innerHTML;
    var timeArray = presentTime.split(/[:]+/);
    var m = parseInt(timeArray[0], 10);
    var s = parseInt(timeArray[1], 10);

    if (m === 0 && s === 0) {
        // Time's up! Auto-submit the exam
        checkScore();
        return;
    }

    if (s === 0) {
        if (m > 0) {
            m--;
            s = 59;
        }
    }
    else {
        s--;
    }

    document.getElementById('timer').innerHTML = m + ":" + checkSecond(s);
    setTimeout(startTimer, 1000);
}

function checkSecond(sec) {
    if (sec < 10 && sec >= 0) { sec = "0" + sec; }
    return sec;
}