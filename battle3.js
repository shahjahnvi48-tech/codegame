let playerHealth = 100;
let enemyHealth = 125;

let currentQuestion = 0;

const questions = [

{
question:"Which tag creates a hyperlink?",
correct:"a",
options:["a","img","p"]
},

{
question:"Which tag displays an image?",
correct:"img",
options:["h1","img","body"]
},

{
question:"Which attribute specifies the image location?",
correct:"src",
options:["href","src","alt"]
},

{
question:"Which attribute is used in links?",
correct:"href",
options:["src","href","class"]
},

{
question:"Which tag needs a closing tag?",
correct:"a",
options:["img","a","br"]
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
"⚔️ Correct! Portal Guardian takes damage!";

document.getElementById("enemyCard")
.classList.add("shake");

setTimeout(()=>{
document.getElementById("enemyCard")
.classList.remove("shake");
},400);

}
else{

playerHealth -= 25;

document.getElementById("log").innerHTML =
"👹 Wrong! Portal Guardian attacks!";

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

alert("🏆 Victory! Portal Guardian Defeated!");

window.location.href = "result3.html";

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