let user = localStorage.getItem("sakhiUser")

if(!user){

window.location="user.html"

}

function setLanguage(lang){

localStorage.setItem("language",lang)

document.getElementById("languageSelect").style.display="none"
document.getElementById("home").style.display="block"

let user = JSON.parse(localStorage.getItem("sakhiUser"))

if(lang=="en"){

document.getElementById("welcome").innerText="Welcome "+user.name

document.getElementById("module1").innerText="📱 Digital Payments"
document.getElementById("module2").innerText="💳 Understanding UPI"
document.getElementById("module3").innerText="🔳 QR Code Payments"

document.getElementById("quizBtn").innerText="Quiz"
document.getElementById("progressBtn").innerText="Progress"
document.getElementById("assistantBtn").innerText="Ask Sakhi"

}

else{

document.getElementById("welcome").innerText="స్వాగతం "+user.name

document.getElementById("module1").innerText="📱 డిజిటల్ చెల్లింపులు"
document.getElementById("module2").innerText="💳 UPI అర్థం చేసుకోవడం"
document.getElementById("module3").innerText="🔳 QR కోడ్ చెల్లింపులు"

document.getElementById("quizBtn").innerText="క్విజ్"
document.getElementById("progressBtn").innerText="ప్రోగ్రెస్"
document.getElementById("assistantBtn").innerText="సఖిని అడగండి"

}

}

function openLesson(id){

localStorage.setItem("lesson",id)
window.location="lesson.html"

}

function goQuiz(){
window.location="quiz.html"
}

function goProgress(){
window.location="progress.html"
}

function goAssistant(){
window.location="assistant.html"
}