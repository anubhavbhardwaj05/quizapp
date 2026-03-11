
let startgame=document.getElementById("start_game");
let quizeScreen=document.querySelector(".quiz_screen");
let question=document.querySelector(".question");
let option1=document.getElementById("option1");
let option2=document.getElementById("option2");
let option3=document.getElementById("option3");
let option4=document.getElementById("option4");
let startScreen=document.querySelector(".start_screen");
let scoreValue=document.getElementById("score_value");
let currentQuestion=0;
let score=0;


startgame.addEventListener('click',function(){
    startScreen.style.display="none";
    quizeScreen.style.display="block";

    loadQuestion();

});

let quiz = [
    {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
        answer: 0,
    },
    {
        question: "What is 2+2?",
        options: ["1", "2", "3", "4"],
        answer: 3,
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Text Markdown Language", "Hyper Text Machine Language"],
        answer: 0
    },
    {
        question: "CSS stands for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        answer: 2
    },
    {
        question: "Which of these is a JavaScript framework?",
        options: ["Django", "React", "Laravel", "Flask"],
        answer: 1
    },
    {
        question: "What is the 'brain' of a computer?",
        options: ["RAM", "Motherboard", "Hard Drive", "CPU"],
        answer: 3
    },
    {
        question: "What does RAM stand for?",
        options: ["Random Access Memory", "Read Access Memory", "Run Access Memory", "Real Access Memory"],
        answer: 0
    },
    {
        question: "Which company created the Windows operating system?",
        options: ["Apple", "Google", "Microsoft", "IBM"],
        answer: 2
    },
    {
        question: "In web development, what is used to style pages?",
        options: ["HTML", "CSS", "Python", "C++"],
        answer: 1
    },
    {
        question: "Which of the following is NOT a programming language?",
        options: ["Java", "Python", "HTML", "C++"],
        answer: 2
    }
];


function loadQuestion(){
    let q=quiz[currentQuestion];

    question.innerText=q.question;

    option1.innerText=q.options[0];
    option2.innerText=q.options[1];
    option3.innerText=q.options[2];
    option4.innerText=q.options[3];
}

option1.onclick=function(){
    checkAnswer(0);
};

option2.onclick=function(){
    checkAnswer(1);
};
option3.onclick=function(){
    checkAnswer(2);
};
option4.onclick=function(){
    checkAnswer(3);
}


function checkAnswer(option){
    if(option==quiz[currentQuestion].answer){
        score++;

        scoreValue.innerText=score;
    }else{
        // alert("wrong answer");
    }
    currentQuestion++;
    if(currentQuestion<quiz.length){
        loadQuestion();
    }else{
        document.querySelector(".quiz_screen").innerHTML=
        `<div style="text-align: center; padding: 20px;">
        <h2 style="font-size: 32px; font-weight: 800; margin-bottom: 15px; color: #4a4e69; text-shadow: 2px 2px 4px rgba(255,255,255,0.5);">Quiz Completed! ✨</h2>
        <h3 style="font-size: 22px; font-weight: 600; margin-bottom: 35px; color: #22223b;">Your Final Score: <span style="font-weight: 800; color: #764ba2; font-size: 28px;">${score}</span> <span style="color: #4a4e69;">/ ${quiz.length}</span></h3>
        <button onclick="location.reload()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 16px 45px; font-size: 18px; font-weight: 600; border-radius: 50px; cursor: pointer; box-shadow: 0 10px 20px rgba(118, 75, 162, 0.3);">Play Again 🚀</button>
    </div>`;
    }
}