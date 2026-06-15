let playerHealth = 100;
let enemyHealth = 125;

const questions = [

{
question:"Which tag contains visible content?",
correct:"body",
options:["body","head","title"]
},

{
question:"Which tag contains metadata?",
correct:"head",
options:["body","head","html"]
},

{
question:"Which tag sets the page title?",
correct:"title",
options:["title","body","head"]
},

{
question:"Which tag wraps the entire HTML document?",
correct:"html",
options:["head","html","body"]
},

{
question:"Which tag comes after head?",
correct:"body",
options:["body","title","html"]
}

];

let currentQuestion = 0;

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
    "&lt;" + questions[currentQuestion].options[0] + "&gt;";

    btn2.innerHTML =
    "&lt;" + questions[currentQuestion].options[1] + "&gt;";

    btn3.innerHTML =
    "&lt;" + questions[currentQuestion].options[2] + "&gt;";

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
        "⚔️ Correct! Monster takes damage.";

        document.getElementById("enemyCard")
        .classList.add("shake");

        setTimeout(()=>{
            document.getElementById("enemyCard")
            .classList.remove("shake");
        },400);

    }else{

        playerHealth -= 25;

        document.getElementById("log").innerHTML =
        "👹 Wrong! Monster attacks you.";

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

        alert("🏆 Victory! You defeated the Structure Monster!");

        window.location.href = "result1.html";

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

    playerHp.style.width =
    playerHealth + "%";

    enemyHp.style.width =
    enemyHealth + "%";

    playerText.innerHTML =
    playerHealth + " HP";

    enemyText.innerHTML =
    enemyHealth + " HP";
}

loadQuestion();
updateBars();

function correct(){
    alert("Correct! The Kingdom Foundation is Strong!");
    window.location.href="result1.html";
}