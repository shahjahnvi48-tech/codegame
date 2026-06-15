let playerHealth = 100;
let enemyHealth = 125;

let currentQuestion = 0;

const questions = [

{
question:"Which tag creates the largest heading?",
correct:"h1",
options:["h1","h3","h6"]
},

{
question:"Which tag creates the smallest heading?",
correct:"h6",
options:["h1","h4","h6"]
},

{
question:"How many heading tags exist in HTML?",
correct:"6",
options:["3","6","8"]
},

{
question:"Which tag is used for normal text?",
correct:"p",
options:["p","h2","h5"]
},

{
question:"Which heading is larger?",
correct:"h2",
options:["h2","h4","h6"]
}

];

const playerHp = document.getElementById("playerHp");
const enemyHp = document.getElementById("enemyHp");

const playerText = document.getElementById("playerText");
const enemyText = document.getElementById("enemyText");

const question = document.getElementById("question");

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");

function loadQuestion(){

    question.innerHTML =
    questions[currentQuestion].question;

    btn1.innerHTML =
    questions[currentQuestion].options[0];

    btn2.innerHTML =
    questions[currentQuestion].options[1];

    btn3.innerHTML =
    questions[currentQuestion].options[2];

    btn1.onclick = () =>
    answerQuestion(questions[currentQuestion].options[0]);

    btn2.onclick = () =>
    answerQuestion(questions[currentQuestion].options[1]);

    btn3.onclick = () =>
    answerQuestion(questions[currentQuestion].options[2]);
}

function answerQuestion(answer){

    if(answer === questions[currentQuestion].correct){

        enemyHealth -= 25;

        document.getElementById("log").innerHTML =
        "⚔️ Correct! Heading Monster takes damage!";

        document.getElementById("enemyCard")
        .classList.add("shake");

        setTimeout(()=>{
            document.getElementById("enemyCard")
            .classList.remove("shake");
        },400);

    }else{

        playerHealth -= 25;

        document.getElementById("log").innerHTML =
        "👹 Wrong! Heading Monster attacks!";

        document.getElementById("playerCard")
        .classList.add("shake");

        setTimeout(()=>{
            document.getElementById("playerCard")
            .classList.remove("shake");
        },400);
    }

    updateBars();

    currentQuestion++;

    if(enemyHealth <= 0){

        alert("🏆 Victory! Heading Monster Defeated!");

        window.location.href = "result2.html";

        return;
    }

    if(playerHealth <= 0){

        alert("💀 Game Over!");

        location.reload();

        return;
    }

    if(currentQuestion < questions.length){
        loadQuestion();
    }
}

function updateBars(){

    playerHp.style.width = playerHealth + "%";
    enemyHp.style.width = enemyHealth + "%";

    playerText.innerHTML = playerHealth + " HP";
    enemyText.innerHTML = enemyHealth + " HP";
}

loadQuestion();
updateBars();